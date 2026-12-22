const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

const Resume = require("../models/Resume");

const pdf = require("pdf-parse");

const uploadToCloudinary =
  (fileBuffer) => {

    return new Promise(
      (resolve, reject) => {

        const stream =
          cloudinary.uploader.upload_stream(

            {
              folder:
                "career-copilot",

              resource_type:
                "raw"
            },

            (error, result) => {

              if (error)
                reject(error);

              else
                resolve(result);

            }

          );

        streamifier
          .createReadStream(
            fileBuffer
          )
          .pipe(stream);

      }
    );

  };


const uploadResume =
  async (req, res) => {

    try {

      if (!req.file) {

        return res.status(400)
          .json({

            success: false,

            message:
              "No file uploaded"

          });

      }

      console.log("Step 1");


      const pdfData =
        await pdf(
          req.file.buffer
        );

      console.log("Step 2");

      const cloudinaryResult =
        await uploadToCloudinary(

          req.file.buffer

        );


      console.log("Step 3");

      const resume =
        await Resume.create({

          user: req.user.id,

          fileName:
            req.file.originalname,

          fileUrl:
            cloudinaryResult.secure_url,

          extractedText:
            pdfData.text

        });

      res.status(201).json({

        success: true,

        resume

      });

    } catch (error) {

      res.status(500).json({

        success: false,

        message:
          error.message

      });

    }

  };




module.exports = {
  uploadResume,
};