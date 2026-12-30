const express = require("express");
const mongoose = require("mongoose");
const Application = require("../models/Application");
const Job = require("../models/Job");
const adminAuth = require("../middleware/adminAuth");
const adminRateLimit = require("../middleware/adminRateLimit");
const router = express.Router();

// Submit a job application (public)
router.post("/applications", async (req, res, next) => {
  try {
    const { jobId, name, email, phone, coverLetter } = req.body;

    if (!jobId || !name || !email || !phone || !coverLetter) {
      return res.status(400).json({
        success: false,
        message: "All application fields are required.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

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
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already applied for this job with this email.",
      });
    }

    next(error);
  }
});

// Get all applications (admin only)
router.get(
  "/applications",
  adminRateLimit,
  adminAuth,
  async (req, res, next) => {
    try {
      const applications = await Application.find().sort({ createdAt: -1 });

      return res.status(200).json({
        success: true,
        count: applications.length,
        applications,
      });
    } catch (error) {
      next(error);
    }
  }
);

// Update application status (admin only)
router.patch(
  "/applications/:id/status",
  adminRateLimit,
  adminAuth,
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const allowedStatuses = [
        "Submitted",
        "Reviewed",
        "Shortlisted",
        "Rejected",
      ];

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application ID.",
        });
      }

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application status.",
        });
      }

      const application = await Application.findByIdAndUpdate(
        id,
        { status },
        { new: true, runValidators: true }
      );

      if (!application) {
        return res.status(404).json({
          success: false,
          message: "Application not found.",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Application status updated successfully.",
        application,
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
