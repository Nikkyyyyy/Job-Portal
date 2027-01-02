
function notFoundMiddleware(req, res, next) {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
}

module.exports = notFoundMiddleware;
