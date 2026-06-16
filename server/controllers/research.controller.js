import ResearchInquiry from "../models/Research.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

// @desc    Submit a new research mentorship / guidance inquiry with document
// @route   POST /api/research/inquiry
// @access  Public
const submitResearchInquiry = asyncHandler(async (req, res) => {
    const { fullName, email, contactNo, domain, researchTopic, message } = req.body;

    // Validate required text inputs
    if (!fullName || !email || !domain || !researchTopic || !message) {
        throw new ApiError(400, "Please fill in all required fields (fullName, email, domain, researchTopic, message).");
    }

    // Validate required document upload
    if (!req.file) {
        throw new ApiError(400, "Please upload the required document.");
    }

    // Upload to Cloudinary
    const uploadResult = await uploadOnCloudinary(req.file.path);
    if (!uploadResult) {
        throw new ApiError(500, "Failed to upload document to Cloudinary.");
    }

    const clerkUserId = req.userId || null;

    const inquiry = await ResearchInquiry.create({
        fullName,
        email,
        contactNo: contactNo || "",
        domain,
        researchTopic,
        message,
        documentName: req.file.originalname,
        documentPath: uploadResult.secure_url,
        clerkUserId
    });

    return res.status(201).json({
        success: true,
        message: "Research guidance inquiry and document submitted successfully.",
        inquiry
    });
});

export {
    submitResearchInquiry
};
