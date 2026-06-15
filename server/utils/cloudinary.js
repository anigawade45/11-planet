import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

/**
 * Uploads a local file to Cloudinary and deletes the local temporary file.
 * @param {string} localFilePath - Path to the local temporary file.
 * @returns {Promise<object|null>} Cloudinary upload response or null if failed.
 */
export const uploadOnCloudinary = async (localFilePath, folder = "research_papers") => {
    try {
        if (!localFilePath) return null;
        
        // Configure Cloudinary using environment variables (done inside the function to ensure process.env is populated)
        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET
        });
        
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto",
            folder: folder
        });
        
        // Delete local temporary file
        if (fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);
        }
        return response;
    } catch (error) {
        // Make sure to clean up the local file if upload fails
        if (fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);
        }
        console.error("Cloudinary upload failed:", error);
        return null;
    }
};
