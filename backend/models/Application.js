const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        user: {
            type: 
            mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        company: {
            type: String,
            required: true
        },

        role: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: [
                "Applied",
                "Interview",
                "Rejected",
                "Offer"
            ],
            default: "Applied"
        },

        applicationDate: {
            type: Date,
            default: Date.now
        }
    },

    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Application",
    applicationSchema
)