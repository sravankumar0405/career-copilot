const mongoose = require("mongoose");
const Resume = require("../models/Resume");
const cloudinary = require("../config/cloudinary");

const deleteResume = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate resume ID
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }

    // Find only the authenticated user's resume
    const resume = await Resume.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    // Delete file from Cloudinary
    if (resume.cloudinaryPublicId) {
      const result = await cloudinary.uploader.destroy(
        resume.cloudinaryPublicId,
        {
          resource_type:
            resume.cloudinaryResourceType || "raw",

          type:
            resume.cloudinaryDeliveryType || "authenticated",

          invalidate: true,
        }
      );

      console.log("Cloudinary delete result:", result);

      if (
        result.result !== "ok" &&
        result.result !== "not found"
      ) {
        return res.status(502).json({
          success: false,
          message: "Cloudinary deletion failed",
        });
      }
    }

    // Delete resume document from MongoDB
    await resume.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Resume deleted successfully",
    });

  } catch (error) {
    console.error("Delete Resume Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete resume",
    });
  }
};

module.exports = {
  deleteResume,
};