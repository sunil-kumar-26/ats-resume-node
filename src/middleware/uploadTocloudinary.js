import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const fileName = file.originalname;

    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "resumes",
        resource_type: "raw",

        public_id: fileName,

        use_filename: true,
        unique_filename: true,
      },

      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );

    streamifier
      .createReadStream(file.buffer)
      .pipe(stream);
  });
};

export default uploadToCloudinary;