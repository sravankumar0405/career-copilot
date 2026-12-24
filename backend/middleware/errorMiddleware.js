const errorHandler = (
  err,
  req,
  res,
  next
) => {
  console.error(err);

  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({
      success: false,
      message: "File size must not exceed 5 MB",
    });
  }

  if (err instanceof SyntaxError && err.status === 400) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request",
    });
  }

  if (err.status === 413) {
    return res.status(413).json({
      success: false,
      message: "Request payload too large",
    });
  }

  return res.status(err.status || 500).json({
    success: false,
    message:
      err.status && err.status < 500
        ? err.message
        : "Internal server error",
  });
};

module.exports = errorHandler;