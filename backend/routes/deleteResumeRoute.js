const express = require("express");

const { deleteResume } = require("../controllers/deleteResumeController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.delete(
    "/delete/:id",
    protect,
    deleteResume,
);

module.exports = router;