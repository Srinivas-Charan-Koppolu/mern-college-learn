
import { useEffect, useState } from 'react';

const initialState = {
    name: '',
    employeeId: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    qualification: '',
    subjects: '',
    experience: 0,
    address: '',
    status: 'Active'
};

function FacultyForm({ onSubmit, editingFaculty, onCancel }) {

    const [form, setForm] = useState(initialState);

    useEffect(() => {
        if (editingFaculty) {
            setForm({
                ...initialState,
                ...editingFaculty,
                subjects: (editingFaculty.subjects || []).join(', ')
            });
        } else {
            setForm(initialState);
        }
    }, [editingFaculty]);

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
            experience: Number(form.experience),
            subjects: form.subjects
                .split(',')
                .map(subject => subject.trim())
                .filter(Boolean)
        });

        if (!editingFaculty) {
            setForm(initialState);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="card p-4 shadow-sm">

            <h4>
                {editingFaculty ? 'Update Faculty' : 'Add New Faculty'}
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
                    <label className="form-label">Employee ID</label>
                    <input
                        className="form-control"
                        name="employeeId"
                        value={form.employeeId}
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
                    <label className="form-label">Designation</label>
                    <input
                        className="form-control"
                        name="designation"
                        value={form.designation}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Qualification</label>
                    <input
                        className="form-control"
                        name="qualification"
                        value={form.qualification}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Experience (years)</label>
                    <input
                        className="form-control"
                        type="number"
                        min="0"
                        name="experience"
                        value={form.experience}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-12">
                    <label className="form-label">
                        Subjects (comma separated)
                    </label>
                    <input
                        className="form-control"
                        name="subjects"
                        placeholder="Java, DBMS, Python"
                        value={form.subjects}
                        onChange={handleChange}
                    />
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
                    {editingFaculty ? 'Update Faculty' : 'Add Faculty'}
                </button>

                {editingFaculty && (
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

export default FacultyForm;
