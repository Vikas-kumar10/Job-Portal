import cloudinary from "./cloudinary.js";
import streamifier from "streamifier";

export const uploadFileToCloudinary = (file, folder, resourceType = "auto") => {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null);

    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType, // image / raw / auto
      },
      (error, result) => {
        if (result) resolve(result);
        else reject(error);
      }
    );

    streamifier.createReadStream(file.buffer).pipe(stream);
  });
};