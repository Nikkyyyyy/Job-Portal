import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import jobs from "../data/jobs";
import "./JobDetails.css";

function JobDetails() {
  const { id } = useParams();
  const job = jobs.find((job) => job.id === Number(id));

  const [isSaved, setIsSaved] = useState(() => {
    try {
      const storedJobs = JSON.parse(localStorage.getItem("savedJobs") || "[]");
      return Array.isArray(storedJobs) && storedJobs.includes(Number(id));
    } catch {
      return false;
    }
  });

  const toggleSaveJob = () => {
    try {
      const storedJobs = JSON.parse(localStorage.getItem("savedJobs") || "[]");
      const savedJobs = Array.isArray(storedJobs) ? storedJobs : [];

      const updatedJobs = isSaved
        ? savedJobs.filter((jobId) => jobId !== Number(id))
        : [...savedJobs, Number(id)];

      localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
      setIsSaved(!isSaved);
    } catch {
      alert("Unable to update saved jobs. Please try again.");
    }
  };

  if (!job) {
    return (
      <div className="job-details-page">
        <h2>Job not found!</h2>
        <Link to="/jobs" className="back-link">
          Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="job-details-page">
      <Link to="/jobs" className="back-link">
        ← Back to Jobs
      </Link>

      <div className="details-layout">
        <div className="details-main">
          <div className="details-header">
            <span className="job-category">{job.category}</span>
            <h1>{job.title}</h1>
            <h3>{job.company}</h3>

            <div className="job-meta">
              <span>📍 {job.location}</span>
              <span>💰 {job.salary}</span>
            </div>
          </div>

          <section className="details-section">
            <h2>About the Job</h2>
            <p>{job.description}</p>
          </section>

          <section className="details-section">
            <h2>Responsibilities</h2>
            {job.responsibilities?.length > 0 ? (
              <ul>
                {job.responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            ) : (
              <p>No responsibilities listed.</p>
            )}
          </section>

          <section className="details-section">
            <h2>Required Skills</h2>
            {job.skills?.length > 0 ? (
              <div className="skills-list">
                {job.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            ) : (
              <p>No skills listed.</p>
            )}
          </section>
        </div>

        <aside className="apply-sidebar">
          <h2>Interested in this job?</h2>
          <p>Take the next step in your career and apply today.</p>

          <button
            className={`details-save-btn ${isSaved ? "saved" : ""}`}
            onClick={toggleSaveJob}
          >
            {isSaved ? "♥ Remove Saved Job" : "♡ Save Job"}
          </button>

          <Link to={`/jobs/${id}/apply`} className="details-apply-btn">
            Apply Now
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default JobDetails;
