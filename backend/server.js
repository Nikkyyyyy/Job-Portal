require("dotenv").config();

const express = require("express");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Job Portal Backend is running!");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Job Portal API is healthy",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
