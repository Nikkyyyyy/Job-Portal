import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedJobs from "./components/FeaturedJobs";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";

import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Application from "./pages/Application";
import SavedJobs from "./pages/SavedJobs";
import AdminApplications from "./pages/AdminApplications";

function Home() {
  return (
    <>
      <Hero />
      <FeaturedJobs />
      <HowItWorks />
    </>
  );
}

function NotFound() {
  return (
    <div className="not-found-page">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Back to Home</Link>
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
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/jobs/:id/apply" element={<Application />} />
        <Route path="/saved-jobs" element={<SavedJobs />} />
        <Route path="/admin/applications" element={<AdminApplications />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
