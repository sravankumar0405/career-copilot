const express = require("express");

const { body } = require("express-validator");

const { evaluateAnswer } = require("../controllers/interviewEvaluationController");

const validateRequest = require("../middleware/validateRequest");

const protect = require("../middleware/authMiddleware");

const { aiLimiter } = require("../middleware/rateLimitMiddleware");

const router = express.Router();

router.post(
    "/evaluate",
    protect,

    aiLimiter,

    body("resumeId")
        .isMongoId()
        .withMessage("Invalid resume ID"),


    body("question")
        .isString()
        .withMessage("Question must be text")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Question is required")
        .bail()
        .isLength({
            max: 2000,
        }),


    body("answer")
        .isString()
        .withMessage("Answer must be text")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Answer is required")
        .bail()
        .isLength({
            min: 10,
            max: 10000,
        }),
    
        
    validateRequest,

    evaluateAnswer
);

module.exports = router;



