
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/SavedJobs.css';

function SavedJobs() {
    const navigate = useNavigate();

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    const storageKey =
        `savedJobs_${currentUser?.id || currentUser?.email}`;

    const [savedJobs, setSavedJobs] = useState(() => {
        return JSON.parse(localStorage.getItem(storageKey) || '[]');
    });

    const handleRemove = (id) => {
        const updatedJobs = savedJobs.filter(
            (job) => job.id !== id
        );

        setSavedJobs(updatedJobs);

        localStorage.setItem(
            storageKey,
            JSON.stringify(updatedJobs)
        );
    };

    const handleLogout = () => {
        localStorage.removeItem('currentUser');
        navigate('/login');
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

                    <Link to="/applications">
                        <i className="fa-solid fa-file-lines"></i> My Applications
                    </Link>

                    <Link to="/saved-jobs" className="active">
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
                        <h1>Saved Jobs</h1>
                        <p>Keep track of opportunities you are interested in.</p>
                    </div>

                    <div className="user-info">
                        <i className="fa-solid fa-circle-user"></i>
                        <span>{currentUser?.name || 'User'}</span>
                    </div>
                </header>

                <section className="applications-section">
                    <div className="section-heading">
                        <h2>My Saved Jobs ({savedJobs.length})</h2>
                        <Link to="/find-jobs">Find More Jobs</Link>
                    </div>

                    {savedJobs.length > 0 ? (
                        <div className="saved-jobs-list">
                            {savedJobs.map((job) => (
                                <div className="saved-job-card" key={job.id}>
                                    <div>
                                        <h3>{job.title}</h3>
                                        <p>{job.company}</p>
                                        <p>{job.location} | {job.salary}</p>
                                    </div>

                                    <button onClick={() => handleRemove(job.id)}>
                                        <i className="fa-solid fa-trash"></i> Remove
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <i className="fa-solid fa-bookmark"></i>
                            <h3>No saved jobs yet</h3>
                            <p>Save interesting jobs to find them here.</p>
                            <Link to="/find-jobs">Explore Jobs</Link>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default SavedJobs;
