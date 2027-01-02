
const express = require("express");
const mongoose = require("mongoose");
const Job = require("../models/Job");
const adminAuth = require("../middleware/adminAuth");
const adminRateLimit = require("../middleware/adminRateLimit");

const router = express.Router();

// Get all jobs (public)
router.get("/jobs", async (req, res, next) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    next(error);
  }
});

// Get a single job by ID (public)
router.get("/jobs/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID",
      });
    }

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    next(error);
  }
});

// Create a new job (admin only)
router.post(
  "/jobs",
  adminRateLimit,
  adminAuth,
  async (req, res, next) => {
    try {
      const requiredFields = [
        "title",
        "company",
        "location",
        "salary",
        "category",
        "description",
      ];

      const missingFields = requiredFields.filter(
        (field) =>
          typeof req.body[field] !== "string" || !req.body[field].trim()
      );

      const arrayFields = ["responsibilities", "skills"];

      for (const field of arrayFields) {
        if (
          req.body[field] !== undefined &&
          (!Array.isArray(req.body[field]) ||
            !req.body[field].every(
              (item) => typeof item === "string" && item.trim()
            ))
        ) {
          return res.status(400).json({
            success: false,
            message: `${field} must be an array of non-empty strings`,
          });
        }
      }

      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          message: "Please provide all required fields",
          missingFields,
        });
      }

      const job = await Job.create({
        title: req.body.title,
        company: req.body.company,
        location: req.body.location,
        salary: req.body.salary,
        category: req.body.category,
        description: req.body.description,
        responsibilities: req.body.responsibilities || [],
        skills: req.body.skills || [],
      });

      res.status(201).json({
        success: true,
        message: "Job created successfully",
        job,
      });
    } catch (error) {
      next(error);
    }
  }
);

// Delete a job by ID (admin only)
router.delete(
  "/jobs/:id",
  adminRateLimit,
  adminAuth,
  async (req, res, next) => {
    try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid job ID",
        });
      }

      const job = await Job.findByIdAndDelete(id);

      if (!job) {
        return res.status(404).json({
          success: false,
          message: "Job not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Job deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
);

// Update a job by ID (admin only)
router.put(
  "/jobs/:id",
  adminRateLimit,
  adminAuth,
  async (req, res, next) => {
    try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid job ID",
        });
      }

      const allowedFields = [
        "title",
        "company",
        "location",
        "salary",
        "category",
        "description",
        "responsibilities",
        "skills",
      ];

      const updates = {};

      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updates[field] = req.body[field];
        }
      }

      const arrayFields = ["responsibilities", "skills"];

      for (const field of arrayFields) {
        if (
          updates[field] !== undefined &&
          (!Array.isArray(updates[field]) ||
            !updates[field].every(
              (item) => typeof item === "string" && item.trim()
            ))
        ) {
          return res.status(400).json({
            success: false,
            message: `${field} must be an array of non-empty strings`,
          });
        }
      }

      if (Object.keys(updates).length === 0) {
        return res.status(400).json({
          success: false,
          message: "Please provide at least one valid field to update",
        });
      }

      const requiredFields = [
        "title",
        "company",
        "location",
        "salary",
        "category",
        "description",
      ];

      for (const field of requiredFields) {
        if (
          updates[field] !== undefined &&
          (typeof updates[field] !== "string" || !updates[field].trim())
        ) {
          return res.status(400).json({
            success: false,
            message: `${field} cannot be empty`,
          });
        }
      }

      const job = await Job.findByIdAndUpdate(id, updates, {
        new: true,
        runValidators: true,
      });

      if (!job) {
        return res.status(404).json({
          success: false,
          message: "Job not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Job updated successfully",
        job,
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
