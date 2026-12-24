const {
    rateLimit,
} = require("express-rate-limit");

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,

    limit: 10,

    standardHeaders: "draft-8",

    legacyHeaders: false,

    message: {
        success: false,
        message:
            "Too many requests. Please try again later.",
    },
});

const aiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,

    limit: 10, 

    standardHeaders: "draft-8",

    legacyHeaders: false,

    keyGenerator: (req) => {
        return `user:${req.user._id.toString()}`
    },

    message: {
        success: false,
        message:
            "You have reached your AI request limit. Please try again later.",
    },
});

module.exports = {
    apiLimiter,
    aiLimiter,
};