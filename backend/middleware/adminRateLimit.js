const { rateLimit } = require("express-rate-limit");

const adminRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,

  message: {
    success: false,
    message: "Too many failed attempts. Please try again after 15 minutes.",
  },
});

module.exports = adminRateLimit;
