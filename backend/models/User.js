const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            select: false
        },

        age: {
            type: Number,
        },

        targetRole: {
            type: String,
            default: ""
        },

        experience: {
            type: String,
            default: ""
        },

        skills: {
            type: [String],
            default: ""
        },

        profileImage: {
            type: String,
            default: ""
        }

    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "User",
    userSchema
)