import { useState } from "react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";
import jobs from "../data/jobs";
import "./SavedJobs.css";

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const storedJobs = JSON.parse(localStorage.getItem("savedJobs") || "[]");
      return Array.isArray(storedJobs) ? storedJobs : [];
    } catch {
      return [];
    }
  });

  const savedJobList = jobs.filter((job) => savedJobs.includes(job.id));

  const removeSavedJob = (id) => {
    const updatedJobs = savedJobs.filter((jobId) => jobId !== id);

    setSavedJobs(updatedJobs);
    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
  };

  return (
    <div className="saved-jobs-page">
      <h1>Saved Jobs</h1>
      <p>Your bookmarked job opportunities are all in one place.</p>

      <div className="saved-jobs-count">{savedJobList.length} Saved Jobs</div>

      {savedJobList.length > 0 ? (
        <div className="jobs-container">
          {savedJobList.map((job) => (
            <JobCard
              key={job.id}
              id={job.id}
              title={job.title}
              company={job.company}
              location={job.location}
              salary={job.salary}
              category={job.category}
              isSaved={true}
              onToggleSave={removeSavedJob}
            />
          ))}
        </div>
      ) : (
        <div className="no-saved-jobs">
          <h2>No Saved Jobs Yet</h2>
          <p>Visit Find Jobs and bookmark jobs you are interested in.</p>

          <Link to="/jobs" className="browse-jobs-button">
            Browse Jobs
          </Link>
        </div>
      )}
    </div>
  );
}

export default SavedJobs;
