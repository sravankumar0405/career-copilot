const express = require("express");

const protect = require("../middleware/authMiddleware");

const { aiLimiter } = require("../middleware/rateLimitMiddleware");

const { generateCareerRoadmap } = require("../controllers/careerRoadmapController");

const router = express.Router();

router.post(
    "/",
    protect,
    aiLimiter,
    generateCareerRoadmap
);

module.exports = router;