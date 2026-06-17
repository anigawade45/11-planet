import ServiceInquiry from "../models/ServiceInquiry.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

// @desc    Submit a new service inquiry with optional document
// @route   POST /api/service-inquiries/inquiry
// @access  Public
const submitServiceInquiry = asyncHandler(async (req, res) => {
    const { 
        clientName,
        clientEmail,
        clientContact,
        companyName,
        serviceId,
        serviceTitle,
        projectBrief,
        budgetRange,
        timeline
    } = req.body;

    // Validate required text inputs
    if (!clientName || !clientEmail || !clientContact || !serviceId || !serviceTitle || !projectBrief) {
        throw new ApiError(400, "Please fill in all required details: Name, Email, Contact, Service details, and Project Brief.");
    }

    let documentName = "";
    let documentPath = "";

    // Upload to Cloudinary under 'service_inquiries' folder if file exists
    if (req.file) {
        const uploadResult = await uploadOnCloudinary(req.file.path, "service_inquiries");
        if (!uploadResult) {
            throw new ApiError(500, "Failed to upload reference document to Cloudinary.");
        }
        documentName = req.file.originalname;
        documentPath = uploadResult.secure_url;
    }

    const clerkUserId = req.userId || null;

    const inquiry = await ServiceInquiry.create({
        clientName,
        clientEmail,
        clientContact,
        companyName: companyName || "",
        serviceId,
        serviceTitle,
        projectBrief,
        budgetRange: budgetRange || "",
        timeline: timeline || "",
        documentName,
        documentPath,
        clerkUserId
    });

    return res.status(201).json({
        success: true,
        message: "Service inquiry submitted successfully.",
        inquiry
    });
});

// @desc    Get all service inquiries (Admin)
// @route   GET /api/admin/service-inquiries
// @access  Private/Admin
const getAllServiceInquiries = asyncHandler(async (req, res) => {
    const inquiries = await ServiceInquiry.find().sort({ createdAt: -1 });
    
    return res.status(200).json({
        success: true,
        data: inquiries
    });
});

// @desc    Get a service inquiry by ID (Admin)
// @route   GET /api/admin/service-inquiries/:id
// @access  Private/Admin
const getServiceInquiryById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const inquiry = await ServiceInquiry.findById(id);
    
    if (!inquiry) {
        throw new ApiError(404, "Service inquiry not found.");
    }

    return res.status(200).json({
        success: true,
        data: inquiry
    });
});

// @desc    Update a service inquiry's contact status (Admin)
// @route   PATCH /api/admin/service-inquiries/:id/status
// @access  Private/Admin
const updateServiceInquiryStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { contactStatus } = req.body;

    if (!contactStatus || !['not contacted', 'contacted', 'discarded'].includes(contactStatus)) {
        throw new ApiError(400, "Please provide a valid contactStatus ('not contacted', 'contacted', 'discarded').");
    }

    const inquiry = await ServiceInquiry.findById(id);
    if (!inquiry) {
        throw new ApiError(404, "Service inquiry not found.");
    }

    inquiry.contactStatus = contactStatus;
    await inquiry.save();

    return res.status(200).json({
        success: true,
        message: "Status updated successfully.",
        inquiry
    });
});

export {
    submitServiceInquiry,
    getAllServiceInquiries,
    getServiceInquiryById,
    updateServiceInquiryStatus
};
