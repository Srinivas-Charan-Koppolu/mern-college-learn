
const express = require('express');
const router = express.Router();

const {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    assignMentor,
    removeMentor
} = require('../controllers/studentController');

// IMPORTANT: Specific routes must come before /:id

// Create student
router.post('/', createStudent);

// Get all students with search and filters
router.get('/', getAllStudents);

// Assign faculty mentor
router.put('/:id/mentor', assignMentor);

// Remove faculty mentor
router.delete('/:id/mentor', removeMentor);

// Get individual student
router.get('/:id', getStudentById);

// Update student
router.put('/:id', updateStudent);

// Delete student
router.delete('/:id', deleteStudent);

module.exports = router;
