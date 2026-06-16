import CustomProject from "../models/CustomProject.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

// @desc    Submit a new custom project inquiry with document/outline
// @route   POST /api/custom-projects/inquiry
// @access  Public
const submitCustomProjectInquiry = asyncHandler(async (req, res) => {
    const { 
        student1Name, 
        student1Email, 
        student1Contact, 
        student2Name, 
        student2Email, 
        student2Contact, 
        domain, 
        techStack, 
        projectIdea 
    } = req.body;

    // Validate required text inputs
    if (!student1Name || !student1Email || !student1Contact || !student2Name || !student2Email || !student2Contact || !domain || !projectIdea) {
        throw new ApiError(400, "Please fill in all required details for both Student 1 and Student 2, as well as the Domain and Project Idea.");
    }

    // Validate that Student 1 and Student 2 details are not identical
    if (student1Name.trim().toLowerCase() === student2Name.trim().toLowerCase()) {
        throw new ApiError(400, "Student 1 and Student 2 cannot have the same name.");
    }
    if (student1Email.trim().toLowerCase() === student2Email.trim().toLowerCase()) {
        throw new ApiError(400, "Student 1 and Student 2 cannot have the same email address.");
    }
    if (student1Contact.trim() === student2Contact.trim()) {
        throw new ApiError(400, "Student 1 and Student 2 cannot have the same contact number.");
    }

    // Validate required document upload
    if (!req.file) {
        throw new ApiError(400, "Please upload the project outline document.");
    }

    // Upload to Cloudinary under 'custom_projects' folder
    const uploadResult = await uploadOnCloudinary(req.file.path, "custom_projects");
    if (!uploadResult) {
        throw new ApiError(500, "Failed to upload document to Cloudinary.");
    }

    const clerkUserId = req.userId || null;

    const inquiry = await CustomProject.create({
        student1Name,
        student1Email,
        student1Contact,
        student2Name,
        student2Email,
        student2Contact,
        domain,
        techStack: techStack || "",
        projectIdea,
        documentName: req.file.originalname,
        documentPath: uploadResult.secure_url,
        clerkUserId
    });

    return res.status(201).json({
        success: true,
        message: "Custom project inquiry and outline submitted successfully.",
        inquiry
    });
});

export {
    submitCustomProjectInquiry
};
