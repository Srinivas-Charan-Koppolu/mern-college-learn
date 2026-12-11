
import { useEffect, useState } from 'react';
import { dashboardAPI } from '../services/api';

function Dashboard() {

    const [stats, setStats] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadStats = async () => {
            try {
                const response = await dashboardAPI.getStats();
                setStats(response.data.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Unable to load dashboard'
                );
            }
        };

        loadStats();
    }, []);

    if (error) {
        return <div className="alert alert-danger m-4">{error}</div>;
    }

    if (!stats) {
        return <p className="p-4">Loading dashboard...</p>;
    }

    const cards = [
        {
            title: 'Total Students',
            value: stats.totalStudents,
            color: 'primary',
            icon: 'bi-people'
        },
        {
            title: 'Total Faculty',
            value: stats.totalFaculty,
            color: 'success',
            icon: 'bi-person-workspace'
        },
        {
            title: 'Active Students',
            value: stats.activeStudents,
            color: 'info',
            icon: 'bi-person-check'
        },
        {
            title: 'Active Faculty',
            value: stats.activeFaculty,
            color: 'warning',
            icon: 'bi-person-badge'
        }
    ];

    return (
        <div className="container-fluid p-4">

            <h2 className="mb-4">College Dashboard</h2>

            <div className="row g-3">

                {cards.map(card => (
                    <div className="col-md-3" key={card.title}>
                        <div className={`card dashboard-card border-start border-4 border-${card.color} shadow-sm`}>
                            <div className="card-body">
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <p className="text-muted mb-2">
                                            {card.title}
                                        </p>

                                        <h2>{card.value}</h2>
                                    </div>

                                    <i className={`bi ${card.icon} fs-1 text-${card.color}`}></i>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

            </div>

            <div className="row mt-4 g-3">

                <div className="col-md-6">
                    <div className="card p-3 shadow-sm">
                        <h5>Students by Department</h5>

                        {stats.studentsByDepartment.length === 0 ? (
                            <p>No student records available.</p>
                        ) : (
                            stats.studentsByDepartment.map(item => (
                                <div key={item._id} className="mb-3">
                                    <div className="d-flex justify-content-between">
                                        <span>{item._id}</span>
                                        <strong>{item.count}</strong>
                                    </div>

                                    <div className="progress">
                                        <div
                                            className="progress-bar"
                                            style={{
                                                width: `${
                                                    item.count /
                                                    stats.totalStudents * 100
                                                }%`
                                            }}
                                        />
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card p-3 shadow-sm">
                        <h5>Faculty by Department</h5>

                        {stats.facultyByDepartment.length === 0 ? (
                            <p>No faculty records available.</p>
                        ) : (
                            stats.facultyByDepartment.map(item => (
                                <div key={item._id} className="mb-3">
                                    <div className="d-flex justify-content-between">
                                        <span>{item._id}</span>
                                        <strong>{item.count}</strong>
                                    </div>

                                    <div className="progress">
                                        <div
                                            className="progress-bar bg-success"
                                            style={{
                                                width: `${
                                                    item.count /
                                                    stats.totalFaculty * 100
                                                }%`
                                            }}
                                        />
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>

            <div className="card p-3 mt-4 shadow-sm">
                <h5>Students by Academic Year</h5>

                <div className="row">
                    {stats.studentsByYear.map(item => (
                        <div className="col-md-3 mb-2" key={item._id}>
                            <div className="bg-light rounded p-3">
                                <h6>Year {item._id}</h6>
                                <h3>{item.count}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}

export default Dashboard;
