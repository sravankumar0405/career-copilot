const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const { aiLimiter } = require("../middleware/rateLimitMiddleware");

const { generateInterview } = require("../controllers/interviewController");

router.post(
    "/:id",
    protect,
    aiLimiter,
    generateInterview
);

module.exports = router;