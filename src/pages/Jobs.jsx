import { useState } from "react";
import JobCard from "../components/JobCard";
import jobs from "../data/jobs";

function Jobs() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Frontend", "Backend", "Full Stack", "Design"];

  const filteredJobs = jobs.filter((job) => {
    const searchTerm = search.toLowerCase().trim();

    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm) ||
      job.company.toLowerCase().includes(searchTerm) ||
      job.location.toLowerCase().includes(searchTerm);

    const matchesCategory = category === "All" || job.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="jobs-page">
      <h1>Find Your Next Job</h1>
      <p>Explore opportunities and find the right job for you.</p>

      <input
        className="jobs-search"
        type="text"
        placeholder="Search by job title, company or location..."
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
          />
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <p>No jobs found. Try another search or category.</p>
      )}
    </div>
  );
}

export default Jobs;
