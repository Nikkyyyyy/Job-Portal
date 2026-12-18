import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <h1>Find Your Dream Job Today</h1>

      <p>
        Discover thousands of job opportunities and find the perfect career for
        you.
      </p>

      <div className="search-box">
        <input type="text" placeholder="Job title or keyword" />

        <input type="text" placeholder="Location" />

        <button>Search Jobs</button>
      </div>
    </section>
  );
}

export default Hero;
