import { asyncHandler } from '../../utils/asyncHandler.js';
import * as customProjectService from './customProject.service.js';

export const submitCustomProjectInquiry = asyncHandler(async (req, res) => {
    const inquiry = await customProjectService.submitCustomProjectInquiry(req.body, req.file, req.userId);
    res.status(201).json({ success: true, message: 'Custom project inquiry submitted successfully.', inquiry });
});

export const getAllCustomProjects = asyncHandler(async (req, res) => {
    const projects = await customProjectService.getAllCustomProjects();
    res.status(200).json({ success: true, data: projects });
});

export const getCustomProjectById = asyncHandler(async (req, res) => {
    const project = await customProjectService.getCustomProjectById(req.params.id);
    res.status(200).json({ success: true, data: project });
});

export const updateCustomProjectStatus = asyncHandler(async (req, res) => {
    const project = await customProjectService.updateCustomProjectStatus(req.params.id, req.body.contactStatus);
    res.status(200).json({ success: true, message: 'Status updated successfully.', inquiry: project });
});
