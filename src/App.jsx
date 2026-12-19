import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedJobs from "./components/FeaturedJobs";
import HowItWorks from "./components/HowItWorks";

function Home() {
  return (
    <>
      <Hero />
      <FeaturedJobs />
      <HowItWorks />
    </>
  );
}

function Jobs() {
  return (
    <div>
      <h1>Browse All Jobs</h1>
      <p>Find your next career opportunity.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
