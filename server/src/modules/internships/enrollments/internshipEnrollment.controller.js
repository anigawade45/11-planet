import { asyncHandler } from '../../../utils/asyncHandler.js';
import { ApiError } from '../../../errors/ApiError.js';
import * as applicationService from './internshipEnrollment.service.js';

export const createApplication = asyncHandler(async (req, res) => {
    const { userId } = req;
    if (!userId) throw new ApiError(401, 'Unauthorized: No Clerk User ID found');
    const application = await applicationService.createApplication(userId, req.body);
    res.status(201).json({ success: true, message: 'Application submitted successfully', data: application });
});

export const getMyApplications = asyncHandler(async (req, res) => {
    const { userId } = req;
    if (!userId) throw new ApiError(401, 'Unauthorized: No Clerk User ID found');
    const applications = await applicationService.getMyApplications(userId);
    res.status(200).json({ success: true, data: applications });
});

export const getAllApplications = asyncHandler(async (req, res) => {
    const applications = await applicationService.getAllApplications();
    res.status(200).json({ success: true, data: applications });
});

export const updateApplicationStatus = asyncHandler(async (req, res) => {
    const application = await applicationService.updateApplicationStatus(req.params.id, req.body);
    res.status(200).json({ success: true, message: `Application status updated to ${req.body.status}`, data: application });
});
