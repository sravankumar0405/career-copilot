const express = require("express");
const router = express.Router();

const { body, param } = require("express-validator");

const validateRequest = require("../middleware/validateRequest");

const protect = require("../middleware/authMiddleware");

const { aiLimiter } = require("../middleware/rateLimitMiddleware");

const { matchResumeWithJD } = require("../controllers/jobMatchController");

router.post(
    "/:id",
    protect,

    aiLimiter,

    param("id")
        .isMongoId()
        .withMessage("Invalid resume ID"),
    
    body("jobDescription")
        .isString()
        .withMessage("Job description must be text")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Job description is required")
        .bail()
        .isLength({
            min: 30,
            max: 10000,
        })
        .withMessage(
            "Job description must contain 30 to 10000 characters"
        ),
    
    validateRequest,
    
    matchResumeWithJD
);

module.exports = router;