import { useState } from "react";
import JobCard from "../components/JobCard";
import jobs from "../data/jobs";

function Jobs() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [savedJobs, setSavedJobs] = useState(() => {
    const storedJobs = localStorage.getItem("savedJobs");
    return storedJobs ? JSON.parse(storedJobs) : [];
  });

  const toggleSaveJob = (id) => {
    const updatedJobs = savedJobs.includes(id)
      ? savedJobs.filter((jobId) => jobId !== id)
      : [...savedJobs, id];

    setSavedJobs(updatedJobs);
    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
  };

  const categories = ["All", "Frontend", "Backend", "Full Stack", "Design"];

  const filteredJobs = jobs.filter((job) => {
    const searchTerm = search.toLowerCase().trim();

    const searchableContent = [
      job.title,
      job.company,
      job.location,
      job.description,
      ...(job.skills || []),
      ...(job.responsibilities || []),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableContent.includes(searchTerm);
    const matchesCategory = category === "All" || job.category === category;

    return matchesSearch && matchesCategory;
  });

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
  };

  return (
    <div className="jobs-page">
      <h1>Find Your Next Job</h1>
      <p>Explore opportunities and find the right job for you.</p>

      <input
        className="jobs-search"
        type="text"
        placeholder="Search jobs, companies, skills or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="category-filters">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={category === item ? "active-category" : ""}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="jobs-results-header">
        <p>
          Showing <strong>{filteredJobs.length}</strong> of{" "}
          <strong>{jobs.length}</strong> jobs
        </p>

        {(search || category !== "All") && (
          <button className="clear-filters" onClick={clearFilters}>
            Clear Filters ✕
          </button>
        )}
      </div>

      {filteredJobs.length > 0 ? (
        <div className="jobs-container">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              id={job.id}
              title={job.title}
              company={job.company}
              location={job.location}
              salary={job.salary}
              category={job.category}
              isSaved={savedJobs.includes(job.id)}
              onToggleSave={toggleSaveJob}
            />
          ))}
        </div>
      ) : (
        <div className="no-jobs-found">
          <h2>No Jobs Found</h2>
          <p>
            We couldn't find any jobs matching your search. Try different
            keywords or clear your filters.
          </p>
          <button onClick={clearFilters}>Clear Filters</button>
        </div>
      )}
    </div>
  );
}

export default Jobs;
