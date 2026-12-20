import "./JobCard.css";
import { Link } from "react-router-dom";

function JobCard({ id, title, company, location, salary, category }) {
  return (
    <div className="job-card">
      <span className="job-category">{category}</span>

      <h3>{title}</h3>

      <p className="job-company">{company}</p>

      <div className="job-details">
        <p>📍 {location}</p>
        <p>💰 {salary}</p>
      </div>

      <Link to={`/jobs/${id}`} className="apply-btn">
        View Details
      </Link>
    </div>
  );
}

export default JobCard;
