# Job Portal

A full-stack Job Portal web application built with React, Node.js, Express, and MongoDB. Users can explore job opportunities, search and filter listings, save jobs, and submit applications. Administrators can securely manage applications through an admin dashboard.

## Features

### Job Seeker

- Browse available job opportunities.
- Search jobs by title and keywords.
- Filter jobs by category.
- Sort jobs by salary.
- View detailed job descriptions.
- Save and bookmark jobs.
- View saved jobs on a separate page.
- Submit job applications.
- Application form validation and error handling.

### Admin Dashboard

- Admin-key authentication.
- View submitted applications.
- Search applications by applicant, email, job title, or company.
- Filter applications by status.
- Backend pagination.
- Update application status.
- View application statistics.
- Export applications to CSV.
- Rate limiting for admin routes.

## Tech Stack

### Frontend

- React
- JavaScript
- Vite
- React Router DOM
- CSS
- Browser Local Storage

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API
- Express Rate Limit
- dotenv

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Nikkyyyyy/Job-Portal.git
```

### 2. Navigate to the project

```bash
cd Job-Portal
```

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Install backend dependencies

```bash
cd backend
npm install
```

### 5. Configure environment variables

Create a `.env` file inside the `backend` folder.

Add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
ADMIN_KEY=your_strong_random_admin_key
```

Replace the example values with your own credentials.

Never upload your `.env` file or expose your database connection string and admin key publicly.

### 6. Start the backend

From the `backend` directory:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 7. Start the frontend

Open a second terminal in the main project directory:

```bash
npm run dev
```

The frontend runs at the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## API Endpoints

### Jobs

| Method | Endpoint        | Description     |
| ------ | --------------- | --------------- |
| GET    | `/api/jobs`     | Get all jobs    |
| GET    | `/api/jobs/:id` | Get a job by ID |
| POST   | `/api/jobs`     | Create a job    |
| PUT    | `/api/jobs/:id` | Update a job    |
| DELETE | `/api/jobs/:id` | Delete a job    |

### Applications

| Method | Endpoint                       | Description                            |
| ------ | ------------------------------ | -------------------------------------- |
| POST   | `/api/applications`            | Submit an application                  |
| GET    | `/api/applications`            | Get applications (admin only)          |
| PATCH  | `/api/applications/:id/status` | Update application status (admin only) |

Admin routes require the `x-admin-key` request header.

## Project Structure

```text
Job-Portal/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

## Security

- Admin routes use admin-key authentication.
- Timing-safe comparison is used for admin-key verification.
- Admin routes have rate limiting.
- Application inputs are validated.
- CSV export protects against spreadsheet formula injection.
- Environment variables are used for sensitive configuration.

## Future Improvements

- User registration and authentication.
- Employer accounts and job posting.
- Job application tracking for applicants.
- Cloud deployment.
- Automated testing.

## Author

Nikky

GitHub: https://github.com/Nikkyyyyy
