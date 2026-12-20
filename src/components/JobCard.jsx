import "./JobCard.css";

function JobCard({ title, company, location, salary, category }) {
  return (
    <div className="job-card">
      <span className="job-category">{category}</span>

      <h3>{title}</h3>

      <p className="job-company">{company}</p>

      <div className="job-details">
        <p>📍 {location}</p>
        <p>💰 {salary}</p>
      </div>

      <button className="apply-btn">Apply Now</button>
    </div>
  );
}

export default JobCard;
