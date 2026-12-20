import { useState } from "react";
import { useParams } from "react-router-dom";
import jobs from "../data/jobs";
import "./Application.css";

function Application() {
  const { id } = useParams();
  const job = jobs.find((job) => job.id === Number(id));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    coverLetter: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (!job) {
    return <h2>Job not found!</h2>;
  }

  if (submitted) {
    return (
      <div className="application-success">
        <h1>Application Submitted!</h1>
        <p>Your application for {job.title} has been received.</p>
      </div>
    );
  }

  return (
    <div className="application-page">
      <h1>Apply for {job.title}</h1>
      <p>{job.company}</p>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Cover Letter</label>
        <textarea
          name="coverLetter"
          value={formData.coverLetter}
          onChange={handleChange}
          rows="5"
          required
        />

        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}

export default Application;
