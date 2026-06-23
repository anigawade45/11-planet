import InternshipEnrollment from "../models/InternshipEnrollment.model.js";
import Internship from "../models/Internship.model.js";
import User from "../models/User.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

// @desc    Create a new internship application (enrollment)
// @route   POST /api/applications
// @access  Private (Student)
export const createApplication = asyncHandler(async (req, res) => {
    const { userId } = req;
    const { internshipId, fullName, email, phone } = req.body;

    if (!userId) {
        throw new ApiError(401, "Unauthorized: No Clerk User ID found");
    }

    if (!internshipId || !fullName || !email || !phone) {
        throw new ApiError(400, "All fields (internshipId, fullName, email, phone) are required");
    }

    // Verify internship exists
    const internship = await Internship.findById(internshipId);
    if (!internship) {
        throw new ApiError(404, "Internship not found");
    }

    // Verify user profile exists locally
    const user = await User.findOne({ clerkUserId: userId });
    if (!user) {
        throw new ApiError(404, "User profile not found in database. Please complete your profile sync first.");
    }

    // Check if user already applied
    const existingApplication = await InternshipEnrollment.findOne({ userId, internshipId });
    if (existingApplication) {
        throw new ApiError(400, `You have already applied for this internship. Status: ${existingApplication.status}`);
    }

    const application = await InternshipEnrollment.create({
        userId,
        studentId: user._id,
        internshipId,
        fullName,
        email,
        phone,
        status: 'Pending'
    });

    return res.status(201).json({
        success: true,
        message: "Application submitted successfully",
        data: application
    });
});

// @desc    Get current user's internship applications
// @route   GET /api/applications/my
// @access  Private (Student)
export const getMyApplications = asyncHandler(async (req, res) => {
    const { userId } = req;

    if (!userId) {
        throw new ApiError(401, "Unauthorized: No Clerk User ID found");
    }

    const applications = await InternshipEnrollment.find({ userId })
        .populate("internshipId")
        .sort({ createdAt: -1 });

    return res.status(200).json({
        success: true,
        data: applications
    });
});

// @desc    Get all internship applications (Admin view)
// @route   GET /api/admin/applications
// @access  Private (Admin)
export const getAllApplications = asyncHandler(async (req, res) => {
    const applications = await InternshipEnrollment.find()
        .populate("internshipId")
        .populate("studentId")
        .sort({ createdAt: -1 });

    return res.status(200).json({
        success: true,
        data: applications
    });
});

// @desc    Update internship application status
// @route   PATCH /api/admin/applications/:id/status
// @access  Private (Admin)
export const updateApplicationStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { status, adminNotes } = req.body;

    if (!status || !['Pending', 'Approved', 'Rejected'].includes(status)) {
        throw new ApiError(400, "Invalid or missing status. Must be Pending, Approved, or Rejected.");
    }

    const application = await InternshipEnrollment.findById(id);
    if (!application) {
        throw new ApiError(404, "Internship application not found");
    }

    application.status = status;
    if (adminNotes !== undefined) {
        application.adminNotes = adminNotes;
    }

    // Auto-heal missing studentId for legacy requests
    if (!application.studentId) {
        const user = await User.findOne({ clerkUserId: application.userId });
        if (user) {
            application.studentId = user._id;
        }
    }

    await application.save();

    const updatedApplication = await InternshipEnrollment.findById(id)
        .populate("internshipId")
        .populate("studentId");

    return res.status(200).json({
        success: true,
        message: `Application status updated to ${status}`,
        data: updatedApplication
    });
});
