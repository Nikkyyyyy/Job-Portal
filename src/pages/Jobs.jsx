import { useEffect, useState } from "react";
import "./Jobs.css";
import JobCard from "../components/JobCard";
import { getJobs } from "../services/jobService";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("recent");

  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const storedJobs = JSON.parse(localStorage.getItem("savedJobs") || "[]");
      return Array.isArray(storedJobs) ? storedJobs : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJobs();
        setJobs(data);
      } catch (err) {
        setError(err.message || "Unable to load jobs.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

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

  const getSalaryNumber = (salary) => {
    const numbers = salary.replace(/,/g, "").match(/\d+/g);
    return numbers ? Number(numbers[numbers.length - 1]) : 0;
  };

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === "high") {
      return getSalaryNumber(b.salary) - getSalaryNumber(a.salary);
    }

    if (sortBy === "low") {
      return getSalaryNumber(a.salary) - getSalaryNumber(b.salary);
    }

    return jobs.indexOf(a) - jobs.indexOf(b);
  });

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSortBy("recent");
  };

  if (loading) {
    return (
      <div className="jobs-page">
        <h2>Loading jobs...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="jobs-page">
        <h2>Unable to Load Jobs</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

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
          Showing <strong>{sortedJobs.length}</strong> of{" "}
          <strong>{jobs.length}</strong> jobs
        </p>

        <select
          className="jobs-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="recent">Recently Added</option>
          <option value="high">Salary: High to Low</option>
          <option value="low">Salary: Low to High</option>
        </select>

        {(search || category !== "All" || sortBy !== "recent") && (
          <button className="clear-filters" onClick={clearFilters}>
            Clear Filters
          </button>
        )}
      </div>

      {sortedJobs.length > 0 ? (
        <div className="jobs-container">
          {sortedJobs.map((job) => (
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
