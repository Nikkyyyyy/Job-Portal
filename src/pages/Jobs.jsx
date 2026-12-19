import { useState } from "react";
import JobCard from "../components/JobCard";
import jobs from "../data/jobs";

function Jobs() {
  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="jobs-page">
      <h1>Find Your Next Job</h1>
      <p>Explore opportunities and find the right job for you.</p>

      <input
        className="jobs-search"
        type="text"
        placeholder="Search jobs by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="jobs-container">
        {filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            title={job.title}
            company={job.company}
            location={job.location}
            salary={job.salary}
          />
        ))}
      </div>

      {filteredJobs.length === 0 && <p>No jobs found. Try another search.</p>}
    </div>
  );
}

export default Jobs;
