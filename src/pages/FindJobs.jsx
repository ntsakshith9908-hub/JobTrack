
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/FindJobs.css';

const jobData = [
    {
        id: 1,
        title: 'Junior Python Developer',
        company: 'Capgemini',
        location: 'Hyderabad',
        type: 'Full-time',
        salary: '3.5 - 4 LPA',
        experience: 'Fresher',
        skills: 'Python, SQL, Flask, SDLC'
    },
    {
        id: 2,
        title: 'FullStack Developer',
        company: 'Deloitte',
        location: 'Bangalore',
        type: 'Full-time',
        salary: '4 - 6 LPA',
        experience: '0 - 1 Year',
        skills: 'HTML, CSS, JavaScript, React, Python, Flask/Django, MySQL'
    },
    {
        id: 3,
        title: 'Data Analyst',
        company: 'Swiggy',
        location: 'Mumbai',
        type: 'Full-time',
        salary: '5 - 7 LPA',
        experience: 'Fresher',
        skills: 'Python, SQL, Excel, PowerBI'
    },
    {
        id: 4,
        title: 'Software Engineer',
        company: 'Cisco',
        location: 'Bengaluru',
        type: 'Full-time',
        salary: '4 - 6 LPA',
        experience: '0 - 1 Year',
        skills: 'Python, SQL, Networking'
    },
    {
        id: 5,
        title: 'Web Developer Intern',
        company: 'Accenture',
        location: 'Chennai',
        type: 'Internship',
        salary: '15,000 / month',
        experience: 'Fresher',
        skills: 'HTML, CSS, JavaScript, ReactJS'
    },
    {
        id: 6,
        title: 'Graduate Engineer Trainee (GET)',
        company: 'HCL Tech',
        location: 'Pune',
        type: 'Full-time',
        salary: '4 - 5 LPA',
        experience: 'Fresher',
        skills: 'Python, SQL, Problem Solving'
    },
    {
        id: 7,
        title: 'Specialist Programmer (SP)',
        company: 'Infosys',
        location: 'Mysuru',
        type: 'Full-time',
        salary: '9 - 21 LPA',
        experience: 'Fresher',
        skills: 'Python/Java, DSA, Problem Solving, Dynamic Programming, DBMS'
    },
    {
        id: 8,
        title: 'Software Development Engineer (SDE1)',
        company: 'Amazon',
        location: 'Indore',
        type: 'Full-time',
        salary: '20 - 24 LPA',
        experience: 'Fresher',
        skills: 'Python, SQL, Problem Solving'
    },
    {
        id: 9,
        title: 'Software Developer 1',
        company: 'Oracle',
        location: 'Gurgaon',
        type: 'Full-time',
        salary: '8 - 18 LPA',
        experience: '0 - 2 Years',
        skills: 'Python, SQL, Problem Solving'
    },
    {
        id: 10,
        title: 'Associate System Engineer',
        company: 'IBM',
        location: 'Kolkata',
        type: 'Full-time',
        salary: '3 - 4 LPA',
        experience: 'Fresher',
        skills: 'Python, MySQL, Computer Networks, Problem Solving, SDLC'
    }
];

function FindJobs() {
    const navigate = useNavigate();

    const [search, setSearch] = useState('');
    const [location, setLocation] = useState('All Locations');
    const [jobType, setJobType] = useState('All Types');

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    const handleLogout = () => {
        localStorage.removeItem('currentUser');
        navigate('/login');
    };

    // Save a job
    const handleSaveJob = (job) => {
        if (!currentUser) {
            alert('Please login to save jobs.');
            navigate('/login');
            return;
        }

        const storageKey =
            `savedJobs_${currentUser.id || currentUser.email}`;

        const savedJobs = JSON.parse(
            localStorage.getItem(storageKey) || '[]'
        );

        const alreadySaved = savedJobs.some(
            (savedJob) => savedJob.id === job.id
        );

        if (alreadySaved) {
            alert('This job is already saved!');
            return;
        }

        savedJobs.push(job);

        localStorage.setItem(
            storageKey,
            JSON.stringify(savedJobs)
        );

        alert('Job saved successfully!');
    };

    // Search and filter jobs
    const filteredJobs = jobData.filter((job) => {
        const searchText = search.toLowerCase().trim();

        const matchesSearch =
            job.title.toLowerCase().includes(searchText) ||
            job.company.toLowerCase().includes(searchText) ||
            job.location.toLowerCase().includes(searchText) ||
            job.skills.toLowerCase().includes(searchText);

        const matchesLocation =
            location === 'All Locations' ||
            job.location === location;

        const matchesType =
            jobType === 'All Types' ||
            job.type === jobType;

        return matchesSearch && matchesLocation && matchesType;
    });

    // Clear all filters
    const clearFilters = () => {
        setSearch('');
        setLocation('All Locations');
        setJobType('All Types');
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

                    <Link to="/dashboard">
                        <i className="fa-solid fa-house"></i>
                        Dashboard
                    </Link>

                    <Link to="/find-jobs" className="active">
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

            {/* Main Content */}
            <main className="dashboard-main find-jobs-main">

                {/* Header */}
                <header className="dashboard-header">

                    <div>
                        <h1>Find Jobs</h1>
                        <p>
                            Discover opportunities that match your skills.
                        </p>
                    </div>

                    <div className="user-info">
                        <i className="fa-solid fa-circle-user"></i>
                        <span>{currentUser?.name || 'User'}</span>
                    </div>

                </header>

                {/* Search and Filters */}
                <section className="job-search-banner">

                    <h2>Find your next opportunity</h2>

                    <p>
                        Search and explore jobs that match your career goals.
                    </p>

                    <div className="job-search-controls">

                        {/* Search Input */}
                        <div className="job-search-input">

                            <i className="fa-solid fa-magnifying-glass"></i>

                            <input
                                type="text"
                                placeholder="Job title, company or skills"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                        </div>

                        {/* Location Filter */}
                        <div className="job-filter">

                            <i className="fa-solid fa-location-dot"></i>

                            <select
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                            >
                                <option>All Locations</option>
                                <option>Hyderabad</option>
                                <option>Bangalore</option>
                                <option>Bengaluru</option>
                                <option>Mumbai</option>
                                <option>Pune</option>
                                <option>Chennai</option>
                                <option>Mysuru</option>
                                <option>Indore</option>
                                <option>Gurgaon</option>
                                <option>Kolkata</option>
                            </select>

                        </div>

                        {/* Job Type Filter */}
                        <div className="job-filter">

                            <i className="fa-solid fa-briefcase"></i>

                            <select
                                value={jobType}
                                onChange={(e) => setJobType(e.target.value)}
                            >
                                <option>All Types</option>
                                <option>Full-time</option>
                                <option>Internship</option>
                            </select>

                        </div>

                    </div>

                </section>

                {/* Job Results */}
                <section className="job-results-section">

                    <div className="job-results-heading">

                        <div>
                            <h2>Available Jobs</h2>
                            <p>
                                {filteredJobs.length} opportunities found
                            </p>
                        </div>

                        <button
                            className="clear-filter-btn"
                            onClick={clearFilters}
                        >
                            <i className="fa-solid fa-rotate-left"></i>
                            Clear Filters
                        </button>

                    </div>

                    {/* Job Cards */}
                    <div className="jobs-grid">

                        {filteredJobs.length > 0 ? (

                            filteredJobs.map((job) => (

                                <article className="job-card" key={job.id}>

                                    <div className="job-card-top">

                                        <div className="company-icon">
                                            <i className="fa-solid fa-building"></i>
                                        </div>

                                        <span className="job-type-label">
                                            {job.type}
                                        </span>

                                    </div>

                                    <h3>{job.title}</h3>

                                    <p className="company-name">
                                        {job.company}
                                    </p>

                                    <div className="job-details">

                                        <span>
                                            <i className="fa-solid fa-location-dot"></i>
                                            {job.location}
                                        </span>

                                        <span>
                                            <i className="fa-solid fa-money-bill-wave"></i>
                                            {job.salary}
                                        </span>

                                        <span>
                                            <i className="fa-solid fa-user-clock"></i>
                                            {job.experience}
                                        </span>

                                    </div>

                                    <div className="job-skills">

                                        {job.skills.split(', ').map((skill) => (
                                            <span key={skill}>
                                                {skill}
                                            </span>
                                        ))}

                                    </div>

                                    {/* Save and Apply Buttons */}
                                    <div className="job-card-actions">

                                        <button
                                            className="job-save-btn"
                                            onClick={() => handleSaveJob(job)}
                                        >
                                            <i className="fa-solid fa-bookmark"></i>
                                            Save Job
                                        </button>

                                        <button
                                            className="job-view-btn"
                                            onClick={() => navigate('/apply', { state: { job } })}
                                        >
                                            Apply Now
                                            <i className="fa-solid fa-arrow-right"></i>
                                        </button>

                                    </div>

                                </article>

                            ))

                        ) : (

                            <div className="no-jobs">

                                <i className="fa-solid fa-folder-open"></i>

                                <h3>No jobs found</h3>

                                <p>
                                    Try changing your search or filters.
                                </p>

                                <button onClick={clearFilters}>
                                    Clear Filters
                                </button>

                            </div>

                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default FindJobs;
