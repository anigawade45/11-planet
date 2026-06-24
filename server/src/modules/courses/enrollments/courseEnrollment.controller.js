import { asyncHandler } from '../../../utils/asyncHandler.js';
import { ApiError } from '../../../errors/ApiError.js';
import * as enrollmentService from './courseEnrollment.service.js';

// @route   POST /api/enrollments
export const createEnrollment = asyncHandler(async (req, res) => {
    const { userId } = req;
    if (!userId) throw new ApiError(401, 'Unauthorized: No Clerk User ID found');
    const enrollment = await enrollmentService.createEnrollment(userId, req.body);
    res.status(201).json({ success: true, message: 'Enrollment request submitted successfully', data: enrollment });
});

// @route   GET /api/enrollments/my
export const getMyEnrollments = asyncHandler(async (req, res) => {
    const { userId } = req;
    if (!userId) throw new ApiError(401, 'Unauthorized: No Clerk User ID found');
    const enrollments = await enrollmentService.getMyEnrollments(userId);
    res.status(200).json({ success: true, data: enrollments });
});

// @route   GET /api/admin/enrollments
export const getAllEnrollments = asyncHandler(async (req, res) => {
    const enrollments = await enrollmentService.getAllEnrollments();
    res.status(200).json({ success: true, data: enrollments });
});

// @route   PATCH /api/admin/enrollments/:id/status
export const updateEnrollmentStatus = asyncHandler(async (req, res) => {
    const enrollment = await enrollmentService.updateEnrollmentStatus(req.params.id, req.body);
    res.status(200).json({ success: true, message: `Enrollment status updated to ${req.body.status}`, data: enrollment });
});
