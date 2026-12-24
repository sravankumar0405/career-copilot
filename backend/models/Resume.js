const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    fileName: {
      type: String,
      required: true,
    },

    fileUrl: {
      type: String,
      required: true,
    },

    cloudinaryPublicId: {
      type: String,
      default: null,
    },

    cloudinaryResourceType: {
      type: String,
      default: "raw",
    },

    cloudinaryDeliveryType: {
      type: String,
      default: "authenticated",
    },

    extractedText: {
      type: String,
      default: ""
    },

    aiAnalysis: {
      type: Object,
      default: null
    },

    jobMatchAnalysis: {
      type: Object,
      default: null,
    },

    mockInterview: {
      type: Object,
      default: null
    },

    careerRoadmap: {
      type: Object,
      default: null
    },

    interviewResults: [
      {
        question: String,

        answer: String,

        score: Number,

        strengths: [String],

        weaknesses: [String],

        improvedAnswer: String,

        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

  },

  {
    timestamps: true,
  }

);

module.exports =
  mongoose.model(
    "Resume",
    resumeSchema
  );