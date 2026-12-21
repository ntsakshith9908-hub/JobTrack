
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/MyApplications.css';

function MyApplications() {
    const navigate = useNavigate();

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    const userKey = currentUser?.id || currentUser?.email;

    const storageKey = `applications_${userKey}`;

    const [applications, setApplications] = useState(() =>
        JSON.parse(localStorage.getItem(storageKey) || '[]')
    );

    // Apply sample statuses once for project demonstration
    useEffect(() => {
        const demoKey = `demoStatusesApplied_${userKey}`;

        const demoAlreadyApplied = localStorage.getItem(demoKey);

        if (!demoAlreadyApplied && applications.length >= 2) {
            const updatedApplications = applications.map((job) => {
                if (job.company === 'Infosys') {
                    return { ...job, status: 'Interview Scheduled' };
                }

                if (job.company === 'Capgemini') {
                    return { ...job, status: 'Under Review' };
                }

                return job;
            });

            localStorage.setItem(
                storageKey,
                JSON.stringify(updatedApplications)
            );

            localStorage.setItem(demoKey, 'true');

            setApplications(updatedApplications);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('currentUser');
        navigate('/login');
    };

    // Withdraw an application
    const handleWithdraw = (jobId) => {
        const confirmWithdraw = window.confirm(
            'Are you sure you want to withdraw this application?'
        );

        if (!confirmWithdraw) {
            return;
        }

        const updatedApplications = applications.filter(
            (job) => job.id !== jobId
        );

        localStorage.setItem(
            storageKey,
            JSON.stringify(updatedApplications)
        );

        setApplications(updatedApplications);

        alert('Your application has been withdrawn successfully.');
    };

    return (
        <div className="dashboard-layout">
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <i className="fa-solid fa-briefcase"></i>
                    <span>JobTrack</span>
                </div>

                <nav className="sidebar-nav">
                    <Link to="/dashboard">
                        <i className="fa-solid fa-house"></i> Dashboard
                    </Link>

                    <Link to="/find-jobs">
                        <i className="fa-solid fa-magnifying-glass"></i> Find Jobs
                    </Link>

                    <Link to="/applications" className="active">
                        <i className="fa-solid fa-file-lines"></i> My Applications
                    </Link>

                    <Link to="/saved-jobs">
                        <i className="fa-solid fa-bookmark"></i> Saved Jobs
                    </Link>

                    <Link to="/profile">
                        <i className="fa-solid fa-user"></i> My Profile
                    </Link>
                </nav>

                <button className="sidebar-logout" onClick={handleLogout}>
                    <i className="fa-solid fa-right-from-bracket"></i> Logout
                </button>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h1>My Applications</h1>
                        <p>Track the progress of your job applications.</p>
                    </div>

                    <div className="user-info">
                        <i className="fa-solid fa-circle-user"></i>
                        <span>{currentUser?.name || 'User'}</span>
                    </div>
                </header>

                <section className="applications-section">
                    <div className="section-heading">
                        <h2>Applied Jobs ({applications.length})</h2>
                        <Link to="/find-jobs">Find More Jobs</Link>
                    </div>

                    {applications.length > 0 ? (
                        <div className="application-list">
                            {applications.map((job) => (
                                <div className="application-card" key={job.id}>
                                    <div className="application-card-details">
                                        <h3>{job.title}</h3>
                                        <p>{job.company}</p>
                                        <p>{job.location} | {job.salary}</p>

                                        <small>
                                            Applied: {job.appliedAt || 'Date unavailable'}
                                        </small>

                                        <div className="application-candidate-details">
                                            <h4>Applicant Details</h4>

                                            <p>
                                                <strong>Name:</strong> {job.applicantName || 'Not provided'}
                                            </p>

                                            <p>
                                                <strong>Email:</strong> {job.applicantEmail || 'Not provided'}
                                            </p>

                                            <p>
                                                <strong>Phone:</strong> {job.phone || 'Not provided'}
                                            </p>

                                            <p>
                                                <strong>Qualification:</strong> {job.qualification || 'Not provided'}
                                            </p>

                                            <p>
                                                <strong>Skills:</strong> {job.applicantSkills || 'Not provided'}
                                            </p>

                                            <p>
                                                <strong>Experience:</strong> {job.applicantExperience || 'Not provided'}
                                            </p>

                                            {job.resumeData && (
                                                <a
                                                    href={job.resumeData}
                                                    download={job.resumeName || 'Resume.pdf'}
                                                    className="resume-download-btn"
                                                >
                                                    <i className="fa-solid fa-download"></i>
                                                    Download Resume
                                                </a>
                                            )}
                                        </div>

                                        <button
                                            className="withdraw-btn"
                                            onClick={() => handleWithdraw(job.id)}
                                        >
                                            <i className="fa-solid fa-ban"></i>
                                            Withdraw Application
                                        </button>
                                    </div>

                                    <span className="application-status">
                                        {job.status || 'Applied'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <i className="fa-solid fa-folder-open"></i>
                            <h3>No applications yet</h3>
                            <p>Your applied jobs will appear here.</p>
                            <Link to="/find-jobs">Explore Jobs</Link>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default MyApplications;
