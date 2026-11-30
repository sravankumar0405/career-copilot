const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const { generateInterview } = require("../controllers/interviewController");

router.post(
    "/:id",
    protect,
    generateInterview
);

module.exports = router;