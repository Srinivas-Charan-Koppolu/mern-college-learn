
const mongoose = require('mongoose');

// Schema for storing faculty information
const facultySchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, 'Faculty name is required'],
        trim: true
    },

    employeeId: {
        type: String,
        required: [true, 'Employee ID is required'],
        unique: true,
        trim: true
    },

    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true
    },

    phone: {
        type: String,
        trim: true
    },

    department: {
        type: String,
        required: [true, 'Department is required'],
        trim: true
    },

    designation: {
        type: String,
        trim: true
    },

    qualification: {
        type: String,
        trim: true
    },

    subjects: {
        type: [String],
        default: []
    },

    experience: {
        type: Number,
        min: 0,
        default: 0
    },

    address: {
        type: String,
        trim: true
    },

    status: {
        type: String,
        enum: ['Active', 'Inactive'],
        default: 'Active'
    }

}, {
    timestamps: true
});

// Create and export Faculty model
module.exports = mongoose.model('Faculty', facultySchema);
