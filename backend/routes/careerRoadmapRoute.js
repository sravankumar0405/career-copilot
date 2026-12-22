const express = require("express");

const protect = require("../middleware/authMiddleware");

const { generateCareerRoadmap } = require("../controllers/careerRoadmapController");

const router = express.Router();

router.post(
    "/",
    protect,
    generateCareerRoadmap
);

module.exports = router;