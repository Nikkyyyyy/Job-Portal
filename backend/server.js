require("dotenv").config();

const express = require("express");
const healthRoutes = require("./routes/healthRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");
const notFoundMiddleware = require("./middleware/notFoundMiddleware");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

// Basic route
app.get("/", (req, res) => {
  res.send("Job Portal Backend is running!");
});

// API routes
app.use("/api", healthRoutes);

// Handle unknown routes
app.use(notFoundMiddleware);

// Handle errors
app.use(errorMiddleware);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
