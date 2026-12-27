const express = require("express");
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
      (field) => !req.body[field]?.trim()
    );

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
        missingFields,
      });
    }

    const job = await Job.create(req.body);

    res.status(201).json({
      success: true,
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
