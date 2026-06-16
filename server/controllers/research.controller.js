<<<<<<< HEAD
import Research from "../models/Research.model.js";
import { ApiError } from "../utils/ApiError.js";

export const getMyResearch = async (req, res, next) => {
    try {
        // In a real app, we'd filter by userId from clerk token
        // const userId = req.userId;
        // const research = await Research.find({ userId });
        
        const research = await Research.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: research });
    } catch (error) { next(error); }
};

export const submitResearch = async (req, res, next) => {
    try {
        const research = await Research.create(req.body);
        res.status(201).json({ success: true, research });
    } catch (error) { next(error); }
=======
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

// @desc    Get all research inquiries (Admin)
// @route   GET /api/research
// @access  Private/Admin
const getAllResearchInquiries = asyncHandler(async (req, res) => {
    const inquiries = await ResearchInquiry.find().sort({ createdAt: -1 });
    
    return res.status(200).json({
        success: true,
        data: inquiries
    });
});

// @desc    Update a research inquiry's contact status (Admin)
// @route   PATCH /api/research/:id/status
// @access  Private/Admin
const updateResearchInquiryStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { contactStatus } = req.body;

    if (!contactStatus || !['not contacted', 'contacted', 'discarded'].includes(contactStatus)) {
        throw new ApiError(400, "Please provide a valid contactStatus ('not contacted', 'contacted', 'discarded').");
    }

    const inquiry = await ResearchInquiry.findById(id);
    if (!inquiry) {
        throw new ApiError(404, "Research inquiry not found.");
    }

    inquiry.contactStatus = contactStatus;
    await inquiry.save();

    return res.status(200).json({
        success: true,
        message: "Status updated successfully.",
        inquiry
    });
});

// @desc    Get a research inquiry by ID (Admin)
// @route   GET /api/research/:id
// @access  Private/Admin
const getResearchInquiryById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const inquiry = await ResearchInquiry.findById(id);
    
    if (!inquiry) {
        throw new ApiError(404, "Research inquiry not found.");
    }

    return res.status(200).json({
        success: true,
        data: inquiry
    });
});

export {
    submitResearchInquiry,
    getAllResearchInquiries,
    updateResearchInquiryStatus,
    getResearchInquiryById
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
};
