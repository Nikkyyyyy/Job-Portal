import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">JobPortal</h2>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/jobs">Find Jobs</a>
        <a href="/companies">Companies</a>
      </div>

      <div className="nav-buttons">
        <button className="login-btn">Login</button>
        <button className="register-btn">Register</button>
      </div>
    </nav>
  );
}

export default Navbar;
