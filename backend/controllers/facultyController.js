
const mongoose = require('mongoose');
const Faculty = require('../models/Faculty');
const Student = require('../models/Student');

// CREATE FACULTY
exports.createFaculty = async (req, res, next) => {
    try {
        const faculty = await Faculty.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Faculty created successfully',
            data: faculty
        });
    } catch (error) {
        next(error);
    }
};

// GET ALL FACULTY
exports.getAllFaculty = async (req, res, next) => {
    try {
        const {
            search, department, status,
            page = 1, limit = 10
        } = req.query;

        const filter = {};

        if (search) {
            const regex = new RegExp(
                search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
                'i'
            );

            filter.$or = [
                { name: regex },
                { email: regex },
                { employeeId: regex }
            ];
        }

        if (department) filter.department = department;
        if (status) filter.status = status;

        const currentPage = Math.max(1, Number(page) || 1);
        const pageLimit = Math.min(100, Math.max(1, Number(limit) || 10));

        const total = await Faculty.countDocuments(filter);

        const faculty = await Faculty.find(filter)
            .sort({ createdAt: -1 })
            .skip((currentPage - 1) * pageLimit)
            .limit(pageLimit);

        res.status(200).json({
            success: true,
            total,
            page: currentPage,
            totalPages: Math.ceil(total / pageLimit),
            data: faculty
        });
    } catch (error) {
        next(error);
    }
};

// GET FACULTY BY ID
exports.getFacultyById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid faculty ID'
            });
        }

        const faculty = await Faculty.findById(req.params.id);

        if (!faculty) {
            return res.status(404).json({
                success: false,
                message: 'Faculty not found'
            });
        }

        res.status(200).json({
            success: true,
            data: faculty
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE FACULTY
exports.updateFaculty = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid faculty ID'
            });
        }

        const allowedFields = [
            'name', 'employeeId', 'email', 'phone',
            'department', 'designation', 'qualification',
            'subjects', 'experience', 'address', 'status'
        ];

        const updates = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const faculty = await Faculty.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!faculty) {
            return res.status(404).json({
                success: false,
                message: 'Faculty not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Faculty updated successfully',
            data: faculty
        });
    } catch (error) {
        next(error);
    }
};

// DELETE FACULTY
exports.deleteFaculty = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid faculty ID'
            });
        }

        const faculty = await Faculty.findById(req.params.id);

        if (!faculty) {
            return res.status(404).json({
                success: false,
                message: 'Faculty not found'
            });
        }

        // Remove this faculty member from students' mentor references
        await Student.updateMany(
            { mentor: faculty._id },
            { $set: { mentor: null } }
        );

        await faculty.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Faculty deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

// GET STUDENTS ASSIGNED TO A FACULTY MEMBER
exports.getFacultyStudents = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid faculty ID'
            });
        }

        const faculty = await Faculty.findById(req.params.id);

        if (!faculty) {
            return res.status(404).json({
                success: false,
                message: 'Faculty not found'
            });
        }

        const students = await Student.find({
            mentor: faculty._id
        });

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });
    } catch (error) {
        next(error);
    }
};
