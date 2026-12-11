
const Student = require('../models/Student');
const Faculty = require('../models/Faculty');

// GET DASHBOARD STATISTICS
exports.getDashboardStats = async (req, res, next) => {
    try {
        const [
            totalStudents,
            totalFaculty,
            activeStudents,
            inactiveStudents,
            activeFaculty,
            inactiveFaculty,
            studentsByDepartment,
            facultyByDepartment,
            studentsByYear
        ] = await Promise.all([

            Student.countDocuments(),

            Faculty.countDocuments(),

            Student.countDocuments({ status: 'Active' }),

            Student.countDocuments({ status: 'Inactive' }),

            Faculty.countDocuments({ status: 'Active' }),

            Faculty.countDocuments({ status: 'Inactive' }),

            Student.aggregate([
                {
                    $group: {
                        _id: '$department',
                        count: { $sum: 1 }
                    }
                },
                { $sort: { count: -1 } }
            ]),

            Faculty.aggregate([
                {
                    $group: {
                        _id: '$department',
                        count: { $sum: 1 }
                    }
                },
                { $sort: { count: -1 } }
            ]),

            Student.aggregate([
                {
                    $group: {
                        _id: '$year',
                        count: { $sum: 1 }
                    }
                },
                { $sort: { _id: 1 } }
            ])
        ]);

        res.status(200).json({
            success: true,
            data: {
                totalStudents,
                totalFaculty,
                activeStudents,
                inactiveStudents,
                activeFaculty,
                inactiveFaculty,
                studentsByDepartment,
                facultyByDepartment,
                studentsByYear
            }
        });

    } catch (error) {
        next(error);
    }
};
