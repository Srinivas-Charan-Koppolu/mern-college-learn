
const mongoose = require('mongoose');
const Student = require('../models/Student');
const Faculty = require('../models/Faculty');

// CREATE STUDENT
exports.createStudent = async (req, res, next) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Student created successfully',
            data: student
        });
    } catch (error) {
        next(error);
    }
};

// GET ALL STUDENTS WITH SEARCH, FILTER AND PAGINATION
exports.getAllStudents = async (req, res, next) => {
    try {
        const {
            search,
            department,
            year,
            status,
            page = 1,
            limit = 10,
            sort = 'createdAt',
            order = 'desc'
        } = req.query;

        const filter = {};

        // Search by name, email or roll number
        if (search) {
            const regex = new RegExp(
                search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
                'i'
            );

            filter.$or = [
                { name: regex },
                { email: regex },
                { rollNumber: regex }
            ];
        }

        if (department) filter.department = department;
        if (year) filter.year = Number(year);
        if (status) filter.status = status;

        const currentPage = Math.max(1, Number(page) || 1);
        const pageLimit = Math.min(100, Math.max(1, Number(limit) || 10));

        // Allow sorting only by known fields
        const allowedSort = ['name', 'rollNumber', 'year', 'createdAt'];
        const sortField = allowedSort.includes(sort) ? sort : 'createdAt';

        const sortOrder = order === 'asc' ? 1 : -1;

        const total = await Student.countDocuments(filter);

        const students = await Student.find(filter)
            .populate('mentor', 'name employeeId')
            .sort({ [sortField]: sortOrder })
            .skip((currentPage - 1) * pageLimit)
            .limit(pageLimit);

        res.status(200).json({
            success: true,
            total,
            page: currentPage,
            totalPages: Math.ceil(total / pageLimit),
            data: students
        });
    } catch (error) {
        next(error);
    }
};

// GET STUDENT BY ID
exports.getStudentById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID'
            });
        }

        const student = await Student.findById(req.params.id)
            .populate('mentor', 'name employeeId department');

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            data: student
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE STUDENT
exports.updateStudent = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID'
            });
        }

        const allowedFields = [
            'name', 'rollNumber', 'email', 'phone',
            'department', 'year', 'gender', 'address', 'status'
        ];

        // Only accept permitted fields
        const updates = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student updated successfully',
            data: student
        });
    } catch (error) {
        next(error);
    }
};

// DELETE STUDENT
exports.deleteStudent = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID'
            });
        }

        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

// ASSIGN FACULTY AS STUDENT MENTOR
exports.assignMentor = async (req, res, next) => {
    try {
        const { facultyId } = req.body;

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID'
            });
        }

        if (!facultyId || !mongoose.isValidObjectId(facultyId)) {
            return res.status(400).json({
                success: false,
                message: 'Valid faculty ID is required'
            });
        }

        const faculty = await Faculty.findOne({
            _id: facultyId,
            status: 'Active'
        });

        if (!faculty) {
            return res.status(404).json({
                success: false,
                message: 'Active faculty member not found'
            });
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { mentor: facultyId },
            { new: true }
        ).populate('mentor', 'name employeeId');

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Faculty mentor assigned successfully',
            data: student
        });
    } catch (error) {
        next(error);
    }
};

// REMOVE STUDENT MENTOR
exports.removeMentor = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { mentor: null },
            { new: true }
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Mentor removed successfully',
            data: student
        });
    } catch (error) {
        next(error);
    }
};
