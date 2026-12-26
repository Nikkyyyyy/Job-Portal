require("dotenv").config();

const express = require("express");
const healthRoutes = require("./routes/healthRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

// Basic route
app.get("/", (req, res) => {
  res.send("Job Portal Backend is running!");
});

// API routes
app.use("/api", healthRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
