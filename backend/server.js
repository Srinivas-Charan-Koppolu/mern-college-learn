
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');

const studentRoutes = require('./routes/studentRoutes');
const facultyRoutes = require('./routes/facultyRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'College Management API is running'
    });
});

// API routes
app.use('/api/students', studentRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found'
    });
});

// Central error handling
app.use(errorMiddleware);

// Start server after database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Unable to start server');
        process.exit(1);
    }
};

startServer();
