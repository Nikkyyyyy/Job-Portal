const express = require("express");
const mongoose = require("mongoose");
const Application = require("../models/Application");
const Job = require("../models/Job");

const router = express.Router();

// Submit a job application
router.post("/applications", async (req, res, next) => {
  try {
    const { jobId, name, email, phone, coverLetter } = req.body;

    // Check required fields
    if (!jobId || !name || !email || !phone || !coverLetter) {
      return res.status(400).json({
        success: false,
        message: "All application fields are required.",
      });
    }

    // Validate job ID
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    // Check whether the job exists
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

    // Create application
    const application = await Application.create({
      jobId,
      jobTitle: job.title,
      company: job.company,
      name,
      email,
      phone,
      coverLetter,
    });

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully.",
      application,
    });
  } catch (error) {
    // Handle duplicate application
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already applied for this job with this email.",
      });
    }

    next(error);
  }
});

module.exports = router;
