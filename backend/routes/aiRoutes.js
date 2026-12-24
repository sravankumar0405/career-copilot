const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const { aiLimiter } = require("../middleware/rateLimitMiddleware");

const { analyzeResume } = require("../controllers/aiController");


router.get(
        "/analyze/:id", 
        protect, 
        aiLimiter,
        analyzeResume
    );

module.exports = router;