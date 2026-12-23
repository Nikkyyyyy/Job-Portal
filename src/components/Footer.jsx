import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>
            JobPortal<span>.</span>
          </h2>
          <p>
            Connecting talented people with opportunities that help them build
            better careers.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/jobs">Find Jobs</a>
        </div>

        <div className="footer-links">
          <h3>For Job Seekers</h3>
          <a href="/jobs">Browse Jobs</a>
          <a href="/jobs">Explore Opportunities</a>
        </div>

        <div className="footer-links">
          <h3>Contact</h3>
          <p>Kathmandu, Nepal</p>
          <p>info@jobportal.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 JobPortal. All rights reserved.</p>
        <p>Made for your next career move.</p>
      </div>
    </footer>
  );
}

export default Footer;
