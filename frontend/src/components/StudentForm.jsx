
import { useEffect, useState } from 'react';

const initialState = {
    name: '',
    rollNumber: '',
    email: '',
    phone: '',
    department: '',
    year: '1',
    gender: '',
    address: '',
    status: 'Active'
};

function StudentForm({ onSubmit, editingStudent, onCancel }) {

    const [form, setForm] = useState(initialState);

    useEffect(() => {
        if (editingStudent) {
            setForm({
                ...initialState,
                ...editingStudent,
                year: String(editingStudent.year)
            });
        } else {
            setForm(initialState);
        }
    }, [editingStudent]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await onSubmit({
            ...form,
            year: Number(form.year)
        });

        if (!editingStudent) {
            setForm(initialState);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="card p-4 shadow-sm">

            <h4>
                {editingStudent ? 'Update Student' : 'Add New Student'}
            </h4>

            <div className="row g-3">

                <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input
                        className="form-control"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Roll Number</label>
                    <input
                        className="form-control"
                        name="rollNumber"
                        value={form.rollNumber}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input
                        className="form-control"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input
                        className="form-control"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Department</label>
                    <select
                        className="form-select"
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Department</option>
                        <option value="CSE">CSE</option>
                        <option value="ECE">ECE</option>
                        <option value="EEE">EEE</option>
                        <option value="Mechanical">Mechanical</option>
                        <option value="Civil">Civil</option>
                        <option value="IT">IT</option>
                    </select>
                </div>

                <div className="col-md-6">
                    <label className="form-label">Year</label>
                    <select
                        className="form-select"
                        name="year"
                        value={form.year}
                        onChange={handleChange}
                        required
                    >
                        {[1, 2, 3, 4].map(year => (
                            <option key={year} value={year}>
                                Year {year}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="col-md-6">
                    <label className="form-label">Gender</label>
                    <select
                        className="form-select"
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="col-md-6">
                    <label className="form-label">Status</label>
                    <select
                        className="form-select"
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                    >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>

                <div className="col-12">
                    <label className="form-label">Address</label>
                    <textarea
                        className="form-control"
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                    />
                </div>

            </div>

            <div className="mt-3 d-flex gap-2">
                <button className="btn btn-primary" type="submit">
                    {editingStudent ? 'Update Student' : 'Add Student'}
                </button>

                {editingStudent && (
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default StudentForm;
