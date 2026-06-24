import { cloudinary } from '../config/cloudinary.js';
import fs from 'fs';

/**
 * Uploads a local file to Cloudinary and deletes the local temporary file.
 * @param {string} localFilePath - Path to the local temporary file.
 * @param {string} folder - Cloudinary folder to upload into.
 * @returns {Promise<object|null>} Cloudinary upload response or null if failed.
 */
export const uploadOnCloudinary = async (localFilePath, folder = 'research_papers') => {
    try {
        if (!localFilePath) return null;

        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: 'auto',
            folder,
        });

        // Delete local temporary file after successful upload
        if (fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);
        }

        return response;
    } catch (error) {
        // Ensure cleanup even on failure
        if (fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);
        }
        console.error('Cloudinary upload failed:', error);
        return null;
    }
};
