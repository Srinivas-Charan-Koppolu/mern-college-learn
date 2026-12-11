
const mongoose = require('mongoose');

// Schema for storing student information
const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, 'Student name is required'],
        trim: true
    },

    rollNumber: {
        type: String,
        required: [true, 'Roll number is required'],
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

    year: {
        type: Number,
        required: [true, 'Academic year is required'],
        min: 1,
        max: 6
    },

    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other']
    },

    address: {
        type: String,
        trim: true
    },

    status: {
        type: String,
        enum: ['Active', 'Inactive'],
        default: 'Active'
    },

    // Reference to a faculty member acting as mentor
    mentor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Faculty',
        default: null
    }

}, {
    timestamps: true
});

// Create and export Student model
module.exports = mongoose.model('Student', studentSchema);
