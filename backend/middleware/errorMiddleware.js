
function errorMiddleware(err, req, res, next) {
  console.error(err.stack || err);

  let statusCode = err.statusCode || 500;
  let message = "Internal Server Error";

  // Handle invalid MongoDB ObjectId
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID";
  }

  // Handle MongoDB validation errors
  else if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((error) => error.message)
      .join(", ");
  }

  // Handle duplicate values
  else if (err.code === 11000) {
    statusCode = 409;
    message = "Duplicate value already exists";
  }

  // Handle other expected client errors
  else if (statusCode >= 400 && statusCode < 500) {
    message = err.message || "Request failed";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = errorMiddleware;
