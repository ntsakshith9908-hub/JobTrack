
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/MyProfile.css';

function MyProfile() {
    const navigate = useNavigate();

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    const storageKey =
        `profile_${currentUser?.id || currentUser?.email}`;

    const savedProfile = JSON.parse(
        localStorage.getItem(storageKey) || '{}'
    );

    const [isEditing, setIsEditing] = useState(false);

    const [profile, setProfile] = useState({
        name: savedProfile.name || currentUser?.name || '',
        email: savedProfile.email || currentUser?.email || '',
        phone: savedProfile.phone || '',
        location: savedProfile.location || '',
        qualification: savedProfile.qualification || '',
        university: savedProfile.university || '',
        graduationYear: savedProfile.graduationYear || '',
        skills: savedProfile.skills || '',
        experience: savedProfile.experience || 'Fresher'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setProfile({
            ...profile,
            [name]: value
        });
    };

    const handleSave = (e) => {
        e.preventDefault();

        localStorage.setItem(
            storageKey,
            JSON.stringify(profile)
        );

        // Update current user name and email
        const updatedUser = {
            ...currentUser,
            name: profile.name,
            email: profile.email
        };

        localStorage.setItem(
            'currentUser',
            JSON.stringify(updatedUser)
        );

        setIsEditing(false);
        alert('Profile updated successfully!');
    };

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

                    <Link to="/dashboard">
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

                    <Link to="/profile" className="active">
                        <i className="fa-solid fa-user"></i>
                        My Profile
                    </Link>

                </nav>

                <button className="sidebar-logout" onClick={handleLogout}>
                    <i className="fa-solid fa-right-from-bracket"></i>
                    Logout
                </button>

            </aside>

            {/* Main Content */}
            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h1>My Profile</h1>
                        <p>Manage your personal and professional information.</p>
                    </div>

                    <div className="user-info">
                        <i className="fa-solid fa-circle-user"></i>
                        <span>{profile.name || 'User'}</span>
                    </div>
                </header>

                {/* Profile Content */}
                <section className="profile-section">

                    <div className="profile-card">

                        <div className="profile-card-header">

                            <div className="profile-avatar">
                                <i className="fa-solid fa-user"></i>
                            </div>

                            <div>
                                <h2>{profile.name || 'Your Name'}</h2>
                                <p>{profile.email}</p>
                            </div>

                            {!isEditing && (
                                <button
                                    className="edit-profile-btn"
                                    onClick={() => setIsEditing(true)}
                                >
                                    <i className="fa-solid fa-pen"></i>
                                    Edit Profile
                                </button>
                            )}

                        </div>

                        <form onSubmit={handleSave}>

                            <h3>Personal Information</h3>

                            <div className="profile-form-grid">

                                <div className="profile-form-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={profile.name}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        required
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={profile.email}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        required
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={profile.phone}
                                        onChange={handleChange}
                                        placeholder="Enter phone number"
                                        disabled={!isEditing}
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={profile.location}
                                        onChange={handleChange}
                                        placeholder="Enter your location"
                                        disabled={!isEditing}
                                    />
                                </div>

                            </div>

                            <h3>Education Details</h3>

                            <div className="profile-form-grid">

                                <div className="profile-form-group">
                                    <label>Highest Qualification</label>
                                    <input
                                        type="text"
                                        name="qualification"
                                        value={profile.qualification}
                                        onChange={handleChange}
                                        placeholder="e.g. B.Tech"
                                        disabled={!isEditing}
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>University / College</label>
                                    <input
                                        type="text"
                                        name="university"
                                        value={profile.university}
                                        onChange={handleChange}
                                        placeholder="Enter college name"
                                        disabled={!isEditing}
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Graduation Year</label>
                                    <input
                                        type="number"
                                        name="graduationYear"
                                        value={profile.graduationYear}
                                        onChange={handleChange}
                                        placeholder="e.g. 2025"
                                        disabled={!isEditing}
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Experience</label>
                                    <select
                                        name="experience"
                                        value={profile.experience}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                    >
                                        <option>Fresher</option>
                                        <option>Less than 1 year</option>
                                        <option>1-2 years</option>
                                        <option>2-3 years</option>
                                        <option>More than 3 years</option>
                                    </select>
                                </div>

                            </div>

                            <h3>Technical Skills</h3>

                            <div className="profile-form-group">
                                <label>Your Skills</label>
                                <textarea
                                    name="skills"
                                    value={profile.skills}
                                    onChange={handleChange}
                                    placeholder="Python, SQL, HTML, CSS, JavaScript..."
                                    rows="4"
                                    disabled={!isEditing}
                                />
                            </div>

                            {isEditing && (
                                <div className="profile-form-actions">

                                    <button
                                        type="button"
                                        className="cancel-profile-btn"
                                        onClick={() => {
                                            setProfile({
                                                ...profile
                                            });
                                            setIsEditing(false);
                                        }}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="save-profile-btn"
                                    >
                                        <i className="fa-solid fa-check"></i>
                                        Save Changes
                                    </button>

                                </div>
                            )}

                        </form>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default MyProfile;
