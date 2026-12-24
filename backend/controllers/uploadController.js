const Resume = require("../models/Resume");
const pdf = require("pdf-parse");

const cloudinary = require("../config/cloudinary");

const uploadToCloudinary =
  require("../services/cloudinaryUploadService");

const uploadResume = async (req, res) => {
  let uploadedAsset = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF",
      });
    }

    // Verify PDF file signature
    const signature = req.file.buffer
      .subarray(0, 5)
      .toString("ascii");

    if (signature !== "%PDF-") {
      return res.status(400).json({
        success: false,
        message: "Invalid PDF file",
      });
    }

    // Parse PDF
    let pdfData;

    try {
      pdfData = await pdf(req.file.buffer);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Unable to read PDF",
      });
    }

    if (!pdfData.text?.trim()) {
      return res.status(400).json({
        success: false,
        message: "No readable text found in PDF",
      });
    }

    // Upload securely
    uploadedAsset = await uploadToCloudinary(
      req.file.buffer
    );

    // Save metadata
    const resume = await Resume.create({
      user: req.user._id,

      fileName: req.file.originalname,

      fileUrl: uploadedAsset.secure_url,

      cloudinaryPublicId: uploadedAsset.public_id,

      cloudinaryResourceType: uploadedAsset.resource_type,

      cloudinaryDeliveryType: uploadedAsset.type,

      extractedText: pdfData.text,
    });

    return res.status(201).json({
      success: true,
      message: "Resume uploaded successfully",
      resumeId: resume._id,
    });

  } catch (error) {
    console.error("Upload failed:", error);

    // Clean up if Cloudinary upload succeeded
    // but MongoDB save failed.
    if (uploadedAsset?.public_id) {
      try {
        await cloudinary.uploader.destroy(
          uploadedAsset.public_id,
          {
            resource_type: uploadedAsset.resource_type,
            type: uploadedAsset.type,
          }
        );
      } catch (cleanupError) {
        console.error(
          "Cloudinary cleanup failed:",
          cleanupError
        );
      }
    }

    return res.status(500).json({
      success: false,
      message: "Resume upload failed",
    });
  }
};



const deleteResume = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }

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

    if (resume.cloudinaryPublicId) {
      const result = await cloudinary.uploader.destroy(
        resume.cloudinaryPublicId,
        {
          resource_type:
            resume.cloudinaryResourceType || "raw",

          type:
            resume.cloudinaryDeliveryType ||
            "authenticated",

          invalidate: true,
        }
      );

      if (
        result.result !== "ok" &&
        result.result !== "not found"
      ) {
        return res.status(502).json({
          success: false,
          message: "Cloud file deletion failed",
        });
      }
    }

    await resume.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Resume deleted successfully",
    });

  } catch (error) {
    console.error("Delete resume error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete resume",
    });
  }
};


module.exports = {
  uploadResume,
};