const crypto = require("crypto");

function adminAuth(req, res, next) {
  const adminKey = req.headers["x-admin-key"];
  const expectedKey = process.env.ADMIN_KEY;

  if (!expectedKey) {
    return res.status(500).json({
      success: false,
      message: "Admin authentication is not configured.",
    });
  }

  if (typeof adminKey !== "string" || !adminKey) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized. Invalid admin key.",
    });
  }

  const providedBuffer = Buffer.from(adminKey);
  const expectedBuffer = Buffer.from(expectedKey);

  if (
    providedBuffer.length !== expectedBuffer.length ||
    !crypto.timingSafeEqual(providedBuffer, expectedBuffer)
  ) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized. Invalid admin key.",
    });
  }

  next();
}

module.exports = adminAuth;
