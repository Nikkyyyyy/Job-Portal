import "./JobCard.css";

function JobCard({ title, company, location, salary }) {
  return (
    <div className="job-card">
      <h3>{title}</h3>

      <p>{company}</p>

      <p>{location}</p>

      <p>{salary}</p>

      <button>Apply Now</button>
    </div>
  );
}

export default JobCard;
