import "./JobCard.css";
import { Link } from "react-router-dom";

function JobCard({
  id,
  title,
  company,
  location,
  salary,
  category,
  isSaved,
  onToggleSave,
}) {
  return (
    <div className="job-card">
      <span className="job-category">{category}</span>

      <button
        type="button"
        className={`save-job-btn ${isSaved ? "saved" : ""}`}
        onClick={() => onToggleSave(id)}
        aria-label={isSaved ? "Remove saved job" : "Save job"}
        title={isSaved ? "Remove saved job" : "Save job"}
      >
        {isSaved ? "♥" : "♡"}
      </button>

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
