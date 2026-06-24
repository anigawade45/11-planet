import { asyncHandler } from '../../utils/asyncHandler.js';
import * as internshipService from './internship.service.js';

export const createInternship = asyncHandler(async (req, res) => {
    const internship = await internshipService.createInternship(req.body, req.files);
    res.status(201).json({ success: true, data: internship });
});

export const getAllInternships = asyncHandler(async (req, res) => {
    const internships = await internshipService.getAllInternships(req.query.status);
    res.status(200).json({ success: true, data: internships });
});

export const getInternshipById = asyncHandler(async (req, res) => {
    const internship = await internshipService.getInternshipById(req.params.id);
    res.status(200).json({ success: true, data: internship });
});

export const updateInternship = asyncHandler(async (req, res) => {
    const internship = await internshipService.updateInternship(req.params.id, req.body, req.files);
    res.status(200).json({ success: true, data: internship });
});

export const deleteInternship = asyncHandler(async (req, res) => {
    await internshipService.deleteInternship(req.params.id);
    res.status(200).json({ success: true, message: 'Internship deleted successfully' });
});

export const updateInternshipStatus = asyncHandler(async (req, res) => {
    const internship = await internshipService.updateInternshipStatus(req.params.id, req.body.status);
    res.status(200).json({ success: true, data: internship });
});
