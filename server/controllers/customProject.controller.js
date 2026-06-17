import CustomProject from "../models/CustomProject.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

// @desc    Submit a new custom project inquiry with document/outline
// @route   POST /api/custom-projects/inquiry
// @access  Public
const submitCustomProjectInquiry = asyncHandler(async (req, res) => {
    const { 
        projectName,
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
    if (!projectName || !student1Name || !student1Email || !student1Contact || !student2Name || !student2Email || !student2Contact || !domain || !projectIdea) {
        throw new ApiError(400, "Please fill in all required details: Project Name, Student 1 and Student 2 details, Domain, and Project Idea.");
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
        projectName,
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

// @desc    Get all custom project inquiries (Admin)
// @route   GET /api/custom-projects
// @access  Private/Admin
const getAllCustomProjects = asyncHandler(async (req, res) => {
    const projects = await CustomProject.find().sort({ createdAt: -1 });
    
    return res.status(200).json({
        success: true,
        data: projects
    });
});

// @desc    Get a custom project inquiry by ID (Admin)
// @route   GET /api/custom-projects/:id
// @access  Private/Admin
const getCustomProjectById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const project = await CustomProject.findById(id);
    
    if (!project) {
        throw new ApiError(404, "Custom project inquiry not found.");
    }

    return res.status(200).json({
        success: true,
        data: project
    });
});

// @desc    Update a custom project inquiry's contact status (Admin)
// @route   PATCH /api/custom-projects/:id/status
// @access  Private/Admin
const updateCustomProjectStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { contactStatus } = req.body;

    if (!contactStatus || !['not contacted', 'contacted', 'discarded'].includes(contactStatus)) {
        throw new ApiError(400, "Please provide a valid contactStatus ('not contacted', 'contacted', 'discarded').");
    }

    const project = await CustomProject.findById(id);
    if (!project) {
        throw new ApiError(404, "Custom project inquiry not found.");
    }

    project.contactStatus = contactStatus;
    await project.save();

    return res.status(200).json({
        success: true,
        message: "Status updated successfully.",
        inquiry: project
    });
});

export {
    submitCustomProjectInquiry,
    getAllCustomProjects,
    getCustomProjectById,
    updateCustomProjectStatus
};
