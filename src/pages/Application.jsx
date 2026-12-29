import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getJobById } from "../services/jobService";
import { submitApplication } from "../services/applicationService";
import "./Application.css";

function Application() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    coverLetter: "",
  });

  const [phoneError, setPhoneError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJobById(id);
        setJob(data);
      } catch (err) {
        setError(err.message || "Unable to load job details.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const validatePhone = (phone) => {
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 7 && digits.length <= 15;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "phone" && phoneError) {
      setPhoneError(
        validatePhone(value) ? "" : "Please enter a valid phone number."
      );
    }

    if (submitError) {
      setSubmitError("");
    }
  };

  const handlePhoneBlur = () => {
    if (formData.phone && !validatePhone(formData.phone)) {
      setPhoneError("Please enter a valid phone number.");
    } else {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!validatePhone(formData.phone)) {
      setPhoneError("Please enter a valid phone number.");
      return;
    }

    try {
      setSubmitting(true);

      await submitApplication({
        ...formData,
        jobId: job._id,
      });

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err.message || "Unable to submit your application. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="application-page">
        <h2>Loading job details...</h2>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="application-page">
        <h2>Unable to Load Job</h2>
        <p>{error || "Job not found."}</p>
        <Link to="/jobs">Browse Jobs</Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="application-success">
        <div className="success-icon">✓</div>
        <h1>Application Submitted!</h1>
        <p>
          Your application for <strong>{job.title}</strong> at{" "}
          <strong>{job.company}</strong> has been saved successfully.
        </p>
        <Link to="/jobs" className="success-back-btn">
          Browse More Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="application-page">
      <Link to={`/jobs/${id}`} className="application-back-link">
        ← Back to Job Details
      </Link>

      <div className="application-heading">
        <span className="application-label">JOB APPLICATION</span>
        <h1>Apply for {job.title}</h1>
        <p>
          {job.company} · {job.location}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            minLength={2}
            maxLength={60}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="example@email.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handlePhoneBlur}
            maxLength={20}
            aria-invalid={Boolean(phoneError)}
            aria-describedby={phoneError ? "phone-error" : undefined}
            required
          />

          {phoneError && (
            <span id="phone-error" className="field-error">
              {phoneError}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="coverLetter">Cover Letter</label>
          <textarea
            id="coverLetter"
            name="coverLetter"
            placeholder="Tell the employer why you are suitable for this position..."
            value={formData.coverLetter}
            onChange={handleChange}
            rows={6}
            minLength={30}
            maxLength={2000}
            required
          />
          <small className="cover-letter-counter">
            {formData.coverLetter.length}/2000 characters (Minimum 30)
          </small>
        </div>

        {submitError && (
          <p className="field-error" role="alert">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          className="application-submit-btn"
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit Application →"}
        </button>
      </form>
    </div>
  );
}

export default Application;
