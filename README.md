# JobTrack – Job Portal and Application Tracker

## Project Overview

JobTrack is a frontend-based Job Portal and Application Tracking System developed using React.js. It allows users to explore job opportunities, save preferred jobs, submit applications and monitor their application progress through a user-friendly interface.

The application uses browser LocalStorage to maintain user and application information.

## Key Features

- **User Authentication:** User registration and login functionality.
- **Dashboard:** Displays application statistics and recent applications.
- **Find Jobs:** Browse and search available job listings.
- **Job Filters:** Filter jobs based on location and job type.
- **Saved Jobs:** Save preferred job opportunities and manage them.
- **Apply for Jobs:** Submit applications with personal details and resume upload.
- **My Applications:** View submitted applications and their statuses.
- **Withdraw Application:** Withdraw previously submitted applications.
- **My Profile:** View and update user profile information.

## Technology Stack

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- LocalStorage
- Font Awesome
- Vite

## Project Structure

```text
jobtrack/
├── public/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── FindJobs.jsx
│   │   ├── ApplyJob.jsx
│   │   ├── MyApplications.jsx
│   │   ├── SavedJobs.jsx
│   │   └── MyProfile.jsx
│   ├── styles/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── eslint.config.js
├── vite.config.js
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Steps to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/ntsakshith9908-hub/JobTrack.git
```

2. Navigate to the project directory:

```bash
cd JobTrack
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

### Build for Production

```bash
npm run build
```

## Environment Variables

No environment variables are required for the current frontend implementation.

## API and Database Notes

This project currently uses browser LocalStorage for client-side data storage. It does not have a connected backend API or external database. User information, saved jobs and application details are maintained in