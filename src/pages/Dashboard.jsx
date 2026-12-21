
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Dashboard.css';

function Dashboard() {
    const navigate = useNavigate();

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    // Get user-specific data
    const userKey = currentUser?.id || currentUser?.email;

    const applications = JSON.parse(
        localStorage.getItem(`applications_${userKey}`) || '[]'
    );

    const savedJobs = JSON.parse(
        localStorage.getItem(`savedJobs_${userKey}`) || '[]'
    );

    // Calculate dashboard statistics
    const totalApplications = applications.length;

    const underReview = applications.filter(
        (app) => app.status === 'Under Review'
    ).length;

    const interviews = applications.filter(
        (app) =>
            app.status === 'Interview' ||
            app.status === 'Interview Scheduled'
    ).length;

    const totalSavedJobs = savedJobs.length;

    // Get recent applications
    const recentApplications = [...applications]
        .reverse()
        .slice(0, 3);

    // Logout functionality
    const handleLogout = () => {
        localStorage.removeItem('currentUser');
        navigate('/login');
    };

    return (
        <div className="dashboard-layout">

            {/* Sidebar */}
            <aside className="sidebar">

                <div className="sidebar-brand">
                    <i className="fa-solid fa-briefcase"></i>
                    <span>JobTrack</span>
                </div>

                <nav className="sidebar-nav">

                    <Link to="/dashboard" className="active">
                        <i className="fa-solid fa-house"></i>
                        Dashboard
                    </Link>

                    <Link to="/find-jobs">
                        <i className="fa-solid fa-magnifying-glass"></i>
                        Find Jobs
                    </Link>

                    <Link to="/applications">
                        <i className="fa-solid fa-file-lines"></i>
                        My Applications
                    </Link>

                    <Link to="/saved-jobs">
                        <i className="fa-solid fa-bookmark"></i>
                        Saved Jobs
                    </Link>

                    <Link to="/profile">
                        <i className="fa-solid fa-user"></i>
                        My Profile
                    </Link>

                </nav>

                <button
                    className="sidebar-logout"
                    onClick={handleLogout}
                >
                    <i className="fa-solid fa-right-from-bracket"></i>
                    Logout
                </button>

            </aside>

            {/* Main Dashboard */}
            <main className="dashboard-main">

                <header className="dashboard-header">

                    <div>
                        <h1>Dashboard</h1>
                        <p>Track your job search journey in one place.</p>
                    </div>

                    <div className="user-info">
                        <i className="fa-solid fa-circle-user"></i>
                        <span>{currentUser?.name || 'User'}</span>
                    </div>

                </header>

                {/* Welcome Section */}
                <section className="welcome-section">
                    <h2>
                        Welcome back, {currentUser?.name || 'User'}!
                    </h2>

                    <p>
                        Here's an overview of your job search activity.
                        Keep moving towards your career goals!
                    </p>
                </section>

                {/* Statistics */}
                <section className="stats-grid">

                    <div className="stat-card">
                        <div className="stat-icon blue">
                            <i className="fa-solid fa-briefcase"></i>
                        </div>
                        <p>Total Applications</p>
                        <h2>{totalApplications}</h2>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">
                            <i className="fa-solid fa-clock"></i>
                        </div>
                        <p>Under Review</p>
                        <h2>{underReview}</h2>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">
                            <i className="fa-solid fa-calendar-check"></i>
                        </div>
                        <p>Interviews</p>
                        <h2>{interviews}</h2>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon purple">
                            <i className="fa-solid fa-bookmark"></i>
                        </div>
                        <p>Saved Jobs</p>
                        <h2>{totalSavedJobs}</h2>
                    </div>

                </section>

                {/* Recent Applications */}
                <section className="applications-section">

                    <div className="section-heading">
                        <h2>Recent Applications</h2>

                        <Link to="/applications">
                            View All
                        </Link>
                    </div>

                    {recentApplications.length > 0 ? (

                        <div className="recent-applications-list">

                            {recentApplications.map((app, index) => (

                                <div
                                    className="recent-application-card"
                                    key={app.id || index}
                                >

                                    <div>
                                        <h3>{app.title}</h3>
                                        <p>{app.company}</p>
                                        <p>{app.location}</p>
                                    </div>

                                    <div>
                                        <span className="application-status">
                                            {app.status || 'Applied'}
                                        </span>

                                        <p>
                                            {app.appliedAt || 'Date unavailable'}
                                        </p>
                                    </div>

                                </div>

                            ))}

                        </div>

                    ) : (

                        <div className="empty-state">
                            <i className="fa-solid fa-folder-open"></i>

                            <h3>No applications yet</h3>

                            <p>
                                Your job applications will appear here
                                once you start applying.
                            </p>
                        </div>

                    )}

                </section>

            </main>
        </div>
    );
}

export default Dashboard;
