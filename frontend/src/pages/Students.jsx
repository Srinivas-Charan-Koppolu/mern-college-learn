
import { useEffect, useState } from 'react';

import {
    studentAPI,
    facultyAPI
} from '../services/api';

import StudentForm from '../components/StudentForm';
import DataTable from '../components/DataTable';

function Students() {

    const [students, setStudents] = useState([]);
    const [faculty, setFaculty] = useState([]);

    const [editingStudent, setEditingStudent] = useState(null);
    const [search, setSearch] = useState('');
    const [department, setDepartment] = useState('');
    const [year, setYear] = useState('');

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const loadStudents = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await studentAPI.getAll({
                search,
                department,
                year,
                page,
                limit: 10
            });

            setStudents(response.data.data);
            setTotalPages(response.data.totalPages || 1);
        } catch (error) {
            setError(error.response?.data?.message || 'Unable to load students');
        } finally {
            setLoading(false);
        }
    };

    const loadFaculty = async () => {
        try {
            const response = await facultyAPI.getAll({
                limit: 100,
                status: 'Active'
            });

            setFaculty(response.data.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        loadFaculty();
    }, []);

    useEffect(() => {
        loadStudents();
    }, [search, department, year, page]);

    const handleSubmit = async (data) => {
        try {
            if (editingStudent) {
                await studentAPI.update(editingStudent._id, data);
                alert('Student updated successfully');
            } else {
                await studentAPI.create(data);
                alert('Student added successfully');
            }

            setEditingStudent(null);
            await loadStudents();
        } catch (error) {
            alert(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this student?')) {
            return;
        }

        try {
            await studentAPI.delete(id);
            await loadStudents();
        } catch (error) {
            alert(error.response?.data?.message || 'Delete failed');
        }
    };

    const assignMentor = async (student) => {
        const facultyId = window.prompt(
            'Enter Faculty ID to assign as mentor:'
        );

        if (!facultyId) return;

        try {
            await studentAPI.assignMentor(student._id, facultyId);
            await loadStudents();
            alert('Mentor assigned successfully');
        } catch (error) {
            alert(error.response?.data?.message || 'Mentor assignment failed');
        }
    };

    const columns = [
        { key: 'name', label: 'Name' },
        { key: 'rollNumber', label: 'Roll Number' },
        { key: 'email', label: 'Email' },
        { key: 'department', label: 'Department' },
        { key: 'year', label: 'Year' },
        {
            key: 'mentor',
            label: 'Mentor',
            render: item => item.mentor?.name || 'Not assigned'
        },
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
        },
        {
            key: 'mentorAction',
            label: 'Mentor Action',
            render: item => (
                <div>
                    <button
                        className="btn btn-sm btn-info"
                        onClick={() => assignMentor(item)}
                    >
                        Assign
                    </button>

                    {item.mentor && (
                        <button
                            className="btn btn-sm btn-outline-danger ms-1"
                            onClick={async () => {
                                await studentAPI.removeMentor(item._id);
                                loadStudents();
                            }}
                        >
                            Remove
                        </button>
                    )}
                </div>
            )
        }
    ];

    return (
        <div className="container-fluid p-4">

            <h2 className="mb-4">Student Management</h2>

            <StudentForm
                onSubmit={handleSubmit}
                editingStudent={editingStudent}
                onCancel={() => setEditingStudent(null)}
            />

            <div className="card p-3 mt-4">

                <h4>Student Records</h4>

                <div className="row g-2 mb-3">

                    <div className="col-md-4">
                        <input
                            className="form-control"
                            placeholder="Search name, email or roll number"
                            value={search}
                            onChange={e => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                        />
                    </div>

                    <div className="col-md-3">
                        <select
                            className="form-select"
                            value={department}
                            onChange={e => {
                                setDepartment(e.target.value);
                                setPage(1);
                            }}
                        >
                            <option value="">All Departments</option>
                            {['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil', 'IT']
                                .map(item => (
                                    <option key={item}>{item}</option>
                                ))}
                        </select>
                    </div>

                    <div className="col-md-2">
                        <select
                            className="form-select"
                            value={year}
                            onChange={e => {
                                setYear(e.target.value);
                                setPage(1);
                            }}
                        >
                            <option value="">All Years</option>
                            {[1, 2, 3, 4].map(item => (
                                <option key={item} value={item}>
                                    Year {item}
                                </option>
                            ))}
                        </select>
                    </div>

                </div>

                {error && <div className="alert alert-danger">{error}</div>}

                {loading ? (
                    <p>Loading students...</p>
                ) : (
                    <DataTable
                        columns={columns}
                        data={students}
                        onEdit={setEditingStudent}
                        onDelete={handleDelete}
                    />
                )}

                <div className="d-flex gap-2 align-items-center mt-3">
                    <button
                        className="btn btn-outline-primary"
                        disabled={page <= 1}
                        onClick={() => setPage(p => p - 1)}
                    >
                        Previous
                    </button>

                    Page {page} of {totalPages}

                    <button
                        className="btn btn-outline-primary"
                        disabled={page >= totalPages}
                        onClick={() => setPage(p => p + 1)}
                    >
                        Next
                    </button>
                </div>

            </div>

        </div>
    );
}

export default Students;
