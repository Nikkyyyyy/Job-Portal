import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedJobs from "./components/FeaturedJobs";
import HowItWorks from "./components/HowItWorks";
import Jobs from "./pages/Jobs";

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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
