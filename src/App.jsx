import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedJobs from "./components/FeaturedJobs";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";

import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Application from "./pages/Application";
import SavedJobs from "./pages/SavedJobs";

function Home() {
  return (
    <>
      <Hero />
      <FeaturedJobs />
      <HowItWorks />
    </>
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
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
