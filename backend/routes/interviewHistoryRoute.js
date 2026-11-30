const express = require("express");

const { getInterviewHistory } = require("../controllers/interviewHistoryController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
    "/history/:id",
    protect,
    getInterviewHistory
);

module.exports = router;