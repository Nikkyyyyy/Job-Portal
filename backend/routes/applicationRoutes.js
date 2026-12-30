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

// Get applications with backend pagination and filtering (admin only)
router.get(
  "/applications",
  adminRateLimit,
  adminAuth,
  async (req, res, next) => {
    try {
      const page = Math.max(1, parseInt(req.query.page, 10) || 1);
      const limit = Math.min(
        100,
        Math.max(1, parseInt(req.query.limit, 10) || 5)
      );

      const { search = "", status } = req.query;

      const filter = {};

      if (status && status !== "All") {
        const allowedStatuses = [
          "Submitted",
          "Reviewed",
          "Shortlisted",
          "Rejected",
        ];

        if (!allowedStatuses.includes(status)) {
          return res.status(400).json({
            success: false,
            message: "Invalid application status.",
          });
        }

        filter.status = status;
      }

      if (search.trim()) {
        const escapedSearch = search
          .trim()
          .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const searchRegex = new RegExp(escapedSearch, "i");

        filter.$or = [
          { name: searchRegex },
          { email: searchRegex },
          { jobTitle: searchRegex },
          { company: searchRegex },
        ];
      }

      // Get global dashboard statistics and filtered total
      const [
        totalApplications,
        totalSubmitted,
        totalReviewed,
        totalShortlisted,
        totalRejected,
      ] = await Promise.all([
        Application.countDocuments(filter),
        Application.countDocuments({ status: "Submitted" }),
        Application.countDocuments({ status: "Reviewed" }),
        Application.countDocuments({ status: "Shortlisted" }),
        Application.countDocuments({ status: "Rejected" }),
      ]);

      // Get only the applications required for the current page
      const applications = await Application.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

      return res.status(200).json({
        success: true,
        count: applications.length,
        totalApplications,
        currentPage: page,
        totalPages: Math.ceil(totalApplications / limit),

        statusCounts: {
          Submitted: totalSubmitted,
          Reviewed: totalReviewed,
          Shortlisted: totalShortlisted,
          Rejected: totalRejected,
        },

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
