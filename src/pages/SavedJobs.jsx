import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";
import { getJobs } from "../services/jobService";
import "./SavedJobs.css";

function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const storedJobs = JSON.parse(localStorage.getItem("savedJobs") || "[]");
      return Array.isArray(storedJobs) ? storedJobs : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJobs();
        setJobs(data);

        // Remove outdated IDs from the old static job data.
        const validIds = data.map((job) => job._id);
        setSavedJobs((currentSavedJobs) => {
  const updatedSavedJobs = currentSavedJobs.filter((id) =>
    validIds.includes(id)
  );

  localStorage.setItem("savedJobs", JSON.stringify(updatedSavedJobs));

  return updatedSavedJobs;
});
      } catch (err) {
        setError(err.message || "Unable to load saved jobs.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const removeSavedJob = (id) => {
    const updatedJobs = savedJobs.filter((jobId) => jobId !== id);

    setSavedJobs(updatedJobs);
    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
  };

  const savedJobList = jobs.filter((job) => savedJobs.includes(job._id));

  if (loading) {
    return (
      <div className="saved-jobs-page">
        <h2>Loading saved jobs...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="saved-jobs-page">
        <h2>Unable to Load Saved Jobs</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="saved-jobs-page">
      <h1>Saved Jobs</h1>
      <p>Your bookmarked job opportunities are all in one place.</p>

      <div className="saved-jobs-count">{savedJobList.length} Saved Jobs</div>

      {savedJobList.length > 0 ? (
        <div className="jobs-container">
          {savedJobList.map((job) => (
            <JobCard
              key={job._id}
              id={job._id}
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
