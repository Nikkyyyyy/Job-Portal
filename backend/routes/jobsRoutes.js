const express = require("express");
const mongoose = require("mongoose");
const Job = require("../models/Job");

const router = express.Router();

// Get all jobs
router.get("/jobs", async (req, res, next) => {
  try {
    const jobs = await Job.find();

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    next(error);
  }
});

// Get a single job by ID
router.get("/jobs/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check whether the ID is valid
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID",
      });
    }

    const job = await Job.findById(id);

    // Check whether the job exists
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

// Create a new job
router.post("/jobs", async (req, res, next) => {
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
      (field) => typeof req.body[field] !== "string" || !req.body[field].trim()
    );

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
});
// Delete a job by ID
router.delete("/jobs/:id", async (req, res, next) => {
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
});
// Update a job by ID
router.put("/jobs/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID",
      });
    }

    const job = await Job.findByIdAndUpdate(id, req.body, {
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
});

module.exports = router;
