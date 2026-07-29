const cloudinary = require('../config/cloudinary');
const fs = require('fs');

/**
 * Upload image file to Cloudinary or return local path if Cloudinary is not configured.
 * @param {string} filePath - Absolute or relative local path to the uploaded file
 * @param {string} folder - Destination folder on Cloudinary
 */
const uploadToCloudinary = async (filePath, folder = 'restauranthub') => {
  try {
    // If Cloudinary keys are configured, upload to Cloudinary
    if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY) {
      const result = await cloudinary.uploader.upload(filePath, {
        folder: folder,
        resource_type: 'auto'
      });
      
      // Clean up temporary local file
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }

      return {
        url: result.secure_url,
        public_id: result.public_id
      };
    } else {
      // Dev mode fallback: Return local relative file path or data URI placeholder
      return {
        url: filePath,
        public_id: `local_${Date.now()}`
      };
    }
  } catch (error) {
    console.error('[Cloudinary Upload Error]:', error.message);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    throw new Error('Image upload failed');
  }
};

module.exports = { uploadToCloudinary };
