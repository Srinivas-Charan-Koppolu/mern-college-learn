
import { useEffect, useState } from 'react';

import { facultyAPI } from '../services/api';

import FacultyForm from '../components/FacultyForm';
import DataTable from '../components/DataTable';

function Faculty() {

    const [faculty, setFaculty] = useState([]);
    const [editingFaculty, setEditingFaculty] = useState(null);

    const [search, setSearch] = useState('');
    const [department, setDepartment] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const loadFaculty = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await facultyAPI.getAll({
                search,
                department,
                limit: 100
            });

            setFaculty(response.data.data);
        } catch (error) {
            setError(error.response?.data?.message || 'Unable to load faculty');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadFaculty();
    }, [search, department]);

    const handleSubmit = async (data) => {
        try {
            if (editingFaculty) {
                await facultyAPI.update(editingFaculty._id, data);
                alert('Faculty updated successfully');
            } else {
                await facultyAPI.create(data);
                alert('Faculty added successfully');
            }

            setEditingFaculty(null);
            await loadFaculty();

        } catch (error) {
            alert(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this faculty member?')) return;

        try {
            await facultyAPI.delete(id);
            await loadFaculty();
        } catch (error) {
            alert(error.response?.data?.message || 'Delete failed');
        }
    };

    const columns = [
        { key: 'name', label: 'Name' },
        { key: 'employeeId', label: 'Employee ID' },
        { key: 'email', label: 'Email' },
        { key: 'department', label: 'Department' },
        { key: 'designation', label: 'Designation' },
        {
            key: 'subjects',
            label: 'Subjects',
            render: item => item.subjects?.join(', ') || '-'
        },
        { key: 'experience', label: 'Experience' },
        {
            key: 'status',
            label: 'Status',
            render: item => (
                <span className={`badge ${
                    item.status === 'Active' ? 'bg-success' : 'bg-secondary'
                }`}>
                    {item.status}
                </span>
            )
        }
    ];

    return (
        <div className="container-fluid p-4">

            <h2 className="mb-4">Faculty Management</h2>

            <FacultyForm
                onSubmit={handleSubmit}
                editingFaculty={editingFaculty}
                onCancel={() => setEditingFaculty(null)}
            />

            <div className="card p-3 mt-4">

                <h4>Faculty Records</h4>

                <div className="row g-2 mb-3">

                    <div className="col-md-5">
                        <input
                            className="form-control"
                            placeholder="Search faculty"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="col-md-3">
                        <select
                            className="form-select"
                            value={department}
                            onChange={e => setDepartment(e.target.value)}
                        >
                            <option value="">All Departments</option>
                            {['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil', 'IT']
                                .map(item => (
                                    <option key={item}>{item}</option>
                                ))}
                        </select>
                    </div>

                </div>

                {error && <div className="alert alert-danger">{error}</div>}

                {loading ? (
                    <p>Loading faculty...</p>
                ) : (
                    <DataTable
                        columns={columns}
                        data={faculty}
                        onEdit={setEditingFaculty}
                        onDelete={handleDelete}
                    />
                )}

            </div>

        </div>
    );
}

export default Faculty;
