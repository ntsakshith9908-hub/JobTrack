
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/ApplyJob.css';

function ApplyJob() {
    const location = useLocation();
    const navigate = useNavigate();

    const job = location.state?.job;

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    const [formData, setFormData] = useState({
        name: currentUser?.name || '',
        email: currentUser?.email || '',
        phone: '',
        qualification: '',
        skills: '',
        experience: 'Fresher'
    });

    const [resume, setResume] = useState(null);
    const [resumeName, setResumeName] = useState('');
    const [error, setError] = useState('');

    if (!job) {
        return (
            <div className="apply-page">
                <div className="apply-container">
                    <h2>Job details not found</h2>
                    <p>Please select a job from Find Jobs.</p>
                    <Link to="/find-jobs" className="apply-back-btn">
                        Back to Find Jobs
                    </Link>
                </div>
            </div>
        );
    }

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleResumeChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (file.type !== 'application/pdf') {
            setError('Please upload your resume in PDF format.');
            setResume(null);
            setResumeName('');
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError('Resume size must be less than 2 MB.');
            setResume(null);
            setResumeName('');
            return;
        }

        setError('');
        setResume(file);
        setResumeName(file.name);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!currentUser) {
            alert('Please login first.');
            navigate('/login');
            return;
        }

        if (!resume) {
            setError('Please upload your resume.');
            return;
        }

        const storageKey =
            `applications_${currentUser.id || currentUser.email}`;

        const applications = JSON.parse(
            localStorage.getItem(storageKey) || '[]'
        );

        const alreadyApplied = applications.some(
            (application) => application.id === job.id
        );

        if (alreadyApplied) {
            alert('You have already applied for this job.');
            navigate('/applications');
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            const newApplication = {
                ...job,
                applicantName: formData.name,
                applicantEmail: formData.email,
                phone: formData.phone,
                qualification: formData.qualification,
                applicantSkills: formData.skills,
                applicantExperience: formData.experience,
                resumeName: resumeName,
                resumeData: reader.result,
                appliedAt: new Date().toLocaleDateString(),
                status: 'Applied'
            };

            try {
                applications.push(newApplication);

                localStorage.setItem(
                    storageKey,
                    JSON.stringify(applications)
                );

                alert('Your application has been submitted successfully!');
                navigate('/applications');
            } catch (error) {
                setError(
                    'Unable to save your application. Try a smaller PDF.'
                );
            }
        };

        reader.onerror = () => {
            setError('Unable to read the resume. Please try again.');
        };

        reader.readAsDataURL(resume);
    };

    return (
        <div className="apply-page">

            <div className="apply-container">

                <Link to="/find-jobs" className="apply-back-link">
                    <i className="fa-solid fa-arrow-left"></i>
                    Back to Jobs
                </Link>

                <div className="apply-header">
                    <h1>Job Application</h1>
                    <p>Complete the form below to apply for this position.</p>
                </div>

                <div className="apply-job-info">
                    <div className="apply-company-icon">
                        <i className="fa-solid fa-building"></i>
                    </div>

                    <div>
                        <h2>{job.title}</h2>
                        <p>{job.company}</p>
                        <span>
                            <i className="fa-solid fa-location-dot"></i>
                            {' '}{job.location}
                        </span>
                        <span>
                            <i className="fa-solid fa-money-bill-wave"></i>
                            {' '}{job.salary}
                        </span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="apply-form">

                    <h2>Personal Information</h2>

                    <div className="apply-form-grid">

                        <div className="apply-form-group">
                            <label>Full Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                            />
                        </div>

                        <div className="apply-form-group">
                            <label>Email Address *</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className="apply-form-group">
                            <label>Phone Number *</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter 10-digit phone number"
                                pattern="[0-9]{10}"
                                maxLength="10"
                                required
                            />
                        </div>

                        <div className="apply-form-group">
                            <label>Highest Qualification *</label>
                            <input
                                type="text"
                                name="qualification"
                                value={formData.qualification}
                                onChange={handleChange}
                                placeholder="e.g. B.Tech Computer Science"
                                required
                            />
                        </div>

                    </div>

                    <h2>Professional Information</h2>

                    <div className="apply-form-group">
                        <label>Technical Skills *</label>
                        <textarea
                            name="skills"
                            value={formData.skills}
                            onChange={handleChange}
                            placeholder="Enter your skills: Python, SQL, HTML, CSS..."
                            rows="3"
                            required
                        />
                    </div>

                    <div className="apply-form-group">
                        <label>Work Experience *</label>
                        <select
                            name="experience"
                            value={formData.experience}
                            onChange={handleChange}
                            required
                        >
                            <option value="Fresher">Fresher</option>
                            <option value="Less than 1 year">Less than 1 year</option>
                            <option value="1-2 years">1-2 years</option>
                            <option value="2-3 years">2-3 years</option>
                            <option value="More than 3 years">More than 3 years</option>
                        </select>
                    </div>

                    <h2>Upload Resume</h2>

                    <div className="apply-resume-upload">
                        <i className="fa-solid fa-file-pdf"></i>

                        <label htmlFor="resume">
                            Choose your resume (PDF)
                        </label>

                        <input
                            type="file"
                            id="resume"
                            accept=".pdf,application/pdf"
                            onChange={handleResumeChange}
                            required
                        />

                        <p>PDF only. Maximum file size: 2 MB.</p>

                        {resumeName && (
                            <p className="resume-selected">
                                <i className="fa-solid fa-circle-check"></i>
                                {' '}{resumeName}
                            </p>
                        )}
                    </div>

                    {error && (
                        <p className="apply-error">{error}</p>
                    )}

                    <div className="apply-form-actions">

                        <Link to="/find-jobs" className="apply-cancel-btn">
                            Cancel
                        </Link>

                        <button type="submit" className="apply-submit-btn">
                            Submit Application
                            <i className="fa-solid fa-paper-plane"></i>
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default ApplyJob;
