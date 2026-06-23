import CourseEnrollment from "../models/CourseEnrollment.model.js";
import Course from "../models/Course.model.js";
import User from "../models/User.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

// @desc    Create a new course enrollment request
// @route   POST /api/enrollments
// @access  Private (Student)
export const createEnrollment = asyncHandler(async (req, res) => {
    const { userId } = req;
    const { courseId, fullName, email, phone } = req.body;

    if (!userId) {
        throw new ApiError(401, "Unauthorized: No Clerk User ID found");
    }

    if (!courseId || !fullName || !email || !phone) {
        throw new ApiError(400, "All fields (courseId, fullName, email, phone) are required");
    }

    // Verify course exists
    const course = await Course.findById(courseId);
    if (!course) {
        throw new ApiError(404, "Course not found");
    }

    // Verify user profile exists locally
    const user = await User.findOne({ clerkUserId: userId });
    if (!user) {
        throw new ApiError(404, "User profile not found in database. Please complete your profile sync first.");
    }

    // Check if an enrollment request already exists for this user and course
    const existingEnrollment = await CourseEnrollment.findOne({ userId, courseId });
    if (existingEnrollment) {
        throw new ApiError(400, `You have already submitted an enrollment request for this course. Status: ${existingEnrollment.status}`);
    }

    const enrollment = await CourseEnrollment.create({
        userId,
        studentId: user._id,
        courseId,
        fullName,
        email,
        phone,
        status: 'Pending'
    });

    return res.status(201).json({
        success: true,
        message: "Enrollment request submitted successfully",
        data: enrollment
    });
});

// @desc    Get current user's enrollments
// @route   GET /api/enrollments/my
// @access  Private (Student)
export const getMyEnrollments = asyncHandler(async (req, res) => {
    const { userId } = req;

    if (!userId) {
        throw new ApiError(401, "Unauthorized: No Clerk User ID found");
    }

    const enrollments = await CourseEnrollment.find({ userId })
        .populate("courseId")
        .populate("studentId")
        .sort({ createdAt: -1 });

    return res.status(200).json({
        success: true,
        data: enrollments
    });
});

// @desc    Get all enrollment requests (Admin view)
// @route   GET /api/admin/enrollments
// @access  Private (Admin)
export const getAllEnrollments = asyncHandler(async (req, res) => {
    const enrollments = await CourseEnrollment.find()
        .populate("courseId")
        .populate("studentId")
        .sort({ createdAt: -1 });

    return res.status(200).json({
        success: true,
        data: enrollments
    });
});

// @desc    Update enrollment request status (Approve/Reject)
// @route   PATCH /api/admin/enrollments/:id/status
// @access  Private (Admin)
export const updateEnrollmentStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { status, adminMessage } = req.body;

    if (!status || !['Pending', 'Approved', 'Rejected'].includes(status)) {
        throw new ApiError(400, "Invalid or missing status. Must be Pending, Approved, or Rejected.");
    }

    const enrollment = await CourseEnrollment.findById(id);
    if (!enrollment) {
        throw new ApiError(404, "Enrollment request not found");
    }

    const oldStatus = enrollment.status;

    // Save previous updates
    enrollment.status = status;
    if (adminMessage !== undefined) {
        enrollment.adminMessage = adminMessage;
    }

    // Auto-heal missing studentId for older records
    if (!enrollment.studentId) {
        const user = await User.findOne({ clerkUserId: enrollment.userId });
        if (user) {
            enrollment.studentId = user._id;
        }
    }

    await enrollment.save();


    // If status transitions to Approved, increment the enrolled count in Course
    if (status === 'Approved' && oldStatus !== 'Approved') {
        await Course.findByIdAndUpdate(
            enrollment.courseId,
            { $inc: { enrolled: 1 } },
            { new: true }
        );
    }
    // If status transitions FROM Approved to something else, decrement the enrolled count (just in case)
    else if (oldStatus === 'Approved' && status !== 'Approved') {
        await Course.findByIdAndUpdate(
            enrollment.courseId,
            { $inc: { enrolled: -1 } },
            { new: true }
        );
    }

    // Retrieve fully updated enrollment with populated course and student info
    const updatedEnrollment = await CourseEnrollment.findById(id)
        .populate("courseId")
        .populate("studentId");

    return res.status(200).json({
        success: true,
        message: `Enrollment status updated to ${status}`,
        data: updatedEnrollment
    });
});
