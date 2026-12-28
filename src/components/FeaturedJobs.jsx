import { useEffect, useState } from "react";
import JobCard from "./JobCard";
import { getJobs } from "../services/jobService";
import "./FeaturedJobs.css";

function FeaturedJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const storedJobs = JSON.parse(localStorage.getItem("savedJobs") || "[]");

      return Array.isArray(storedJobs) ? storedJobs : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const fetchFeaturedJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJobs();

        // Display only the latest three jobs.
        setJobs(data.slice(-3).reverse());
      } catch (err) {
        setError(err.message || "Unable to load featured jobs.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedJobs();
  }, []);

  const toggleSaveJob = (id) => {
    const updatedJobs = savedJobs.includes(id)
      ? savedJobs.filter((jobId) => jobId !== id)
      : [...savedJobs, id];

    setSavedJobs(updatedJobs);
    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
  };

  return (
    <section className="featured-jobs">
      <h2>Featured Jobs</h2>
      <p className="section-description">
        Explore the latest job opportunities.
      </p>

      {loading ? (
        <p>Loading featured jobs...</p>
      ) : error ? (
        <p>{error}</p>
      ) : jobs.length > 0 ? (
        <div className="jobs-container">
          {jobs.map((job) => (
            <JobCard
              key={job._id}
              id={job._id}
              title={job.title}
              company={job.company}
              location={job.location}
              salary={job.salary}
              category={job.category}
              isSaved={savedJobs.includes(job._id)}
              onToggleSave={toggleSaveJob}
            />
          ))}
        </div>
      ) : (
        <p>No jobs available right now.</p>
      )}
    </section>
  );
}

export default FeaturedJobs;
