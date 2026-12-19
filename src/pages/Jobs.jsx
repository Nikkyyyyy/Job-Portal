import JobCard from "../components/JobCard";
import jobs from "../data/jobs";

function Jobs() {
  return (
    <div className="jobs-page">
      <h1>Find Your Next Job</h1>
      <p>Explore opportunities and find the right job for you.</p>

      <div className="jobs-container">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            title={job.title}
            company={job.company}
            location={job.location}
            salary={job.salary}
          />
        ))}
      </div>
    </div>
  );
}

export default Jobs;
