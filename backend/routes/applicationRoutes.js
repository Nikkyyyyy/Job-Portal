
const express = require("express");
const mongoose = require("mongoose");
const Application = require("../models/Application");
const Job = require("../models/Job");
const adminAuth = require("../middleware/adminAuth");
const adminRateLimit = require("../middleware/adminRateLimit");

const router = express.Router();

const allowedStatuses = [
  "Submitted",
  "Reviewed",
  "Shortlisted",
  "Rejected",
];

// Submit a job application (public)
router.post("/applications", async (req, res, next) => {
  try {
    const { jobId, name, email, phone, coverLetter } = req.body || {};

    // Validate required fields and data types
    const fields = { name, email, phone, coverLetter };

    for (const [field, value] of Object.entries(fields)) {
      if (typeof value !== "string" || !value.trim()) {
        return res.status(400).json({
          success: false,
          message: `${field} is required and must be valid text.`,
        });
      }
    }

    if (typeof jobId !== "string" || !jobId.trim()) {
      return res.status(400).json({
        success: false,
        message: "A valid job ID is required.",
      });
    }

    // Normalize input values
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    const cleanCoverLetter = coverLetter.trim();
    const cleanJobId = jobId.trim();

    // Validate name
    if (cleanName.length < 2 || cleanName.length > 60) {
      return res.status(400).json({
        success: false,
        message: "Name must be between 2 and 60 characters.",
      });
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      cleanEmail.length > 254 ||
      !emailRegex.test(cleanEmail)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Validate phone number
    const phoneDigits = cleanPhone.replace(/\D/g, "");
    const validPhoneFormat = /^[+\d\s().-]+$/.test(cleanPhone);

    if (
      !validPhoneFormat ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      return res.status(400).json({
        success: false,
        message: "Phone number must contain between 7 and 15 digits.",
      });
    }

    // Validate cover letter
    if (
      cleanCoverLetter.length < 30 ||
      cleanCoverLetter.length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "Cover letter must be between 30 and 2000 characters.",
      });
    }

    // Validate job ID
    if (!mongoose.Types.ObjectId.isValid(cleanJobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    // Check whether the job exists
    const job = await Job.findById(cleanJobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

    // Save application
    const application = await Application.create({
      jobId: cleanJobId,
      jobTitle: job.title,
      company: job.company,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      coverLetter: cleanCoverLetter,
    });

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully.",
      application,
    });
  } catch (error) {
    // Prevent duplicate applications for the same job and email
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already applied for this job with this email.",
      });
    }

    next(error);
  }
});

// Get applications with pagination and filtering (admin only)
router.get(
  "/applications",
  adminRateLimit,
  adminAuth,
  async (req, res, next) => {
    try {
      const page = Math.max(
        1,
        parseInt(req.query.page, 10) || 1
      );

      const limit = Math.min(
        100,
        Math.max(1, parseInt(req.query.limit, 10) || 5)
      );

      const { status } = req.query;
      const search =
        typeof req.query.search === "string"
          ? req.query.search.trim()
          : "";

      const filter = {};

      // Filter by application status
      if (status && status !== "All") {
        if (!allowedStatuses.includes(status)) {
          return res.status(400).json({
            success: false,
            message: "Invalid application status.",
          });
        }

        filter.status = status;
      }

      // Search applications
      if (search) {
        const escapedSearch = search.replace(
          /[.*+?^${}()|[\]\\]/g,
          "\\$&"
        );

        const searchRegex = new RegExp(escapedSearch, "i");

        filter.$or = [
          { name: searchRegex },
          { email: searchRegex },
          { jobTitle: searchRegex },
          { company: searchRegex },
        ];
      }

      // Get application statistics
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

      // Get paginated applications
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
      const { status } = req.body || {};

      // Validate application ID
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application ID.",
        });
      }

      // Validate status
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application status.",
        });
      }

      // Update application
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
