import "./HowItWorks.css";

function HowItWorks() {
  return (
    <section className="how-it-works">
      <h2>How It Works</h2>
      <p>Find your dream job in three simple steps.</p>

      <div className="steps-container">
        <div className="step-card">
          <h3>01</h3>
          <h4>Create Account</h4>
          <p>Register and create your profile.</p>
        </div>

        <div className="step-card">
          <h3>02</h3>
          <h4>Find Jobs</h4>
          <p>Explore jobs that match your skills.</p>
        </div>

        <div className="step-card">
          <h3>03</h3>
          <h4>Apply for Jobs</h4>
          <p>Apply and take the next step in your career.</p>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
