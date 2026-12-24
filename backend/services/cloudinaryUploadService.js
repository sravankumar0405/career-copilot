const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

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
                "raw",
              type: "authenticated",
            },

            (error, result) => {

              if (error) {
                return reject(error);
              }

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

module.exports = uploadToCloudinary;