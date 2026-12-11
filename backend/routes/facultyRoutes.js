
const express = require('express');
const router = express.Router();

const {
    createFaculty,
    getAllFaculty,
    getFacultyById,
    updateFaculty,
    deleteFaculty,
    getFacultyStudents
} = require('../controllers/facultyController');

// Create faculty
router.post('/', createFaculty);

// Get all faculty
router.get('/', getAllFaculty);

// Get students assigned to faculty
router.get('/:id/students', getFacultyStudents);

// Get faculty by ID
router.get('/:id', getFacultyById);

// Update faculty
router.put('/:id', updateFaculty);

// Delete faculty
router.delete('/:id', deleteFaculty);

module.exports = router;
