
require('dotenv').config();

const mongoose = require('mongoose');

const Student = require('./models/Student');
const Faculty = require('./models/Faculty');

// Sample faculty data
const facultyData = [
    {
        name: 'Dr. Ravi Kumar',
        employeeId: 'FAC101',
        email: 'ravi@college.com',
        phone: '9876543210',
        department: 'Computer Science',
        designation: 'Professor',
        qualification: 'Ph.D',
        subjects: ['Java', 'Python', 'DBMS'],
        experience: 12,
        address: 'Hyderabad',
        status: 'Active'
    },
    {
        name: 'Anita Sharma',
        employeeId: 'FAC102',
        email: 'anita@college.com',
        phone: '9876543211',
        department: 'Information Technology',
        designation: 'Associate Professor',
        qualification: 'M.Tech',
        subjects: ['Web Development', 'React'],
        experience: 8,
        address: 'Secunderabad',
        status: 'Active'
    },
    {
        name: 'Suresh Reddy',
        employeeId: 'FAC103',
        email: 'suresh@college.com',
        phone: '9876543212',
        department: 'Electronics',
        designation: 'Assistant Professor',
        qualification: 'M.Tech',
        subjects: ['Digital Electronics', 'VLSI'],
        experience: 5,
        address: 'Warangal',
        status: 'Active'
    },
    {
        name: 'Priya Verma',
        employeeId: 'FAC104',
        email: 'priya@college.com',
        phone: '9876543213',
        department: 'Computer Science',
        designation: 'Assistant Professor',
        qualification: 'M.Tech',
        subjects: ['Data Structures', 'Algorithms'],
        experience: 4,
        address: 'Hyderabad',
        status: 'Active'
    },
    {
        name: 'Kiran Rao',
        employeeId: 'FAC105',
        email: 'kiran@college.com',
        phone: '9876543214',
        department: 'Mechanical',
        designation: 'Professor',
        qualification: 'Ph.D',
        subjects: ['Thermodynamics', 'Engineering Mechanics'],
        experience: 15,
        address: 'Vijayawada',
        status: 'Active'
    }
];

// Sample student data
const studentData = [
    {
        name: 'Arjun Kumar',
        rollNumber: 'STU001',
        email: 'arjun@gmail.com',
        phone: '9000000001',
        department: 'Computer Science',
        year: 3,
        gender: 'Male',
        address: 'Hyderabad',
        status: 'Active'
    },
    {
        name: 'Sneha Reddy',
        rollNumber: 'STU002',
        email: 'sneha@gmail.com',
        phone: '9000000002',
        department: 'Information Technology',
        year: 2,
        gender: 'Female',
        address: 'Warangal',
        status: 'Active'
    },
    {
        name: 'Rahul Sharma',
        rollNumber: 'STU003',
        email: 'rahul@gmail.com',
        phone: '9000000003',
        department: 'Computer Science',
        year: 4,
        gender: 'Male',
        address: 'Hyderabad',
        status: 'Active'
    },
    {
        name: 'Divya Patel',
        rollNumber: 'STU004',
        email: 'divya@gmail.com',
        phone: '9000000004',
        department: 'Electronics',
        year: 1,
        gender: 'Female',
        address: 'Nizamabad',
        status: 'Active'
    },
    {
        name: 'Vikram Singh',
        rollNumber: 'STU005',
        email: 'vikram@gmail.com',
        phone: '9000000005',
        department: 'Mechanical',
        year: 3,
        gender: 'Male',
        address: 'Karimnagar',
        status: 'Active'
    },
    {
        name: 'Meghana Rao',
        rollNumber: 'STU006',
        email: 'meghana@gmail.com',
        phone: '9000000006',
        department: 'Computer Science',
        year: 2,
        gender: 'Female',
        address: 'Hyderabad',
        status: 'Active'
    },
    {
        name: 'Aditya Verma',
        rollNumber: 'STU007',
        email: 'aditya@gmail.com',
        phone: '9000000007',
        department: 'Information Technology',
        year: 4,
        gender: 'Male',
        address: 'Khammam',
        status: 'Active'
    },
    {
        name: 'Pooja Reddy',
        rollNumber: 'STU008',
        email: 'pooja@gmail.com',
        phone: '9000000008',
        department: 'Electronics',
        year: 2,
        gender: 'Female',
        address: 'Hyderabad',
        status: 'Active'
    },
    {
        name: 'Karthik Kumar',
        rollNumber: 'STU009',
        email: 'karthik@gmail.com',
        phone: '9000000009',
        department: 'Mechanical',
        year: 1,
        gender: 'Male',
        address: 'Nalgonda',
        status: 'Active'
    },
    {
        name: 'Neha Sharma',
        rollNumber: 'STU010',
        email: 'neha@gmail.com',
        phone: '9000000010',
        department: 'Computer Science',
        year: 3,
        gender: 'Female',
        address: 'Hyderabad',
        status: 'Active'
    }
];

// Seed database
const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB connected');

        // Remove old records before inserting fresh data
        await Student.deleteMany({});
        await Faculty.deleteMany({});

        // Insert faculty first
        const faculty = await Faculty.insertMany(facultyData);

        // Assign faculty mentors to students
        const studentsWithMentors = studentData.map((student, index) => ({
            ...student,
            mentor: faculty[index % faculty.length]._id
        }));

        // Insert students
        await Student.insertMany(studentsWithMentors);

        console.log('--------------------------------');
        console.log('Database seeded successfully!');
        console.log(`Faculty inserted: ${faculty.length}`);
        console.log(`Students inserted: ${studentData.length}`);
        console.log('--------------------------------');

    } catch (error) {
        console.error('Seeding failed:', error);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedDatabase();
