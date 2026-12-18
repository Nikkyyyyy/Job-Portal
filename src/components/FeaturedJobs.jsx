import JobCard from "./JobCard";
import "./FeaturedJobs.css";

function FeaturedJobs() {
  return (
    <section className="featured-jobs">
      <h2>Featured Jobs</h2>
      <p className="section-description">
        Explore the latest job opportunities.
      </p>

      <div className="jobs-container">
        <JobCard
          title="Frontend Developer"
          company="Tech Solutions"
          location="Kathmandu, Nepal"
          salary="Rs. 30,000 - 50,000"
        />

        <JobCard
          title="Backend Developer"
          company="Code Nepal"
          location="Lalitpur, Nepal"
          salary="Rs. 40,000 - 60,000"
        />

        <JobCard
          title="MERN Stack Developer"
          company="Digital Hub"
          location="Pokhara, Nepal"
          salary="Rs. 35,000 - 55,000"
        />
      </div>
    </section>
  );
}

export default FeaturedJobs;
