const express = require("express");

const router = express.Router();

// API health check
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Job Portal API is healthy",
  });
});

module.exports = router;
