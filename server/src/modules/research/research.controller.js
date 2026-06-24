import { asyncHandler } from '../../utils/asyncHandler.js';
import * as researchService from './research.service.js';

export const submitResearchInquiry = asyncHandler(async (req, res) => {
    const inquiry = await researchService.submitResearchInquiry(req.body, req.file, req.userId);
    res.status(201).json({ success: true, message: 'Research guidance inquiry submitted successfully.', inquiry });
});

export const getAllResearchInquiries = asyncHandler(async (req, res) => {
    const inquiries = await researchService.getAllResearchInquiries();
    res.status(200).json({ success: true, data: inquiries });
});

export const getResearchInquiryById = asyncHandler(async (req, res) => {
    const inquiry = await researchService.getResearchInquiryById(req.params.id);
    res.status(200).json({ success: true, data: inquiry });
});

export const updateResearchInquiryStatus = asyncHandler(async (req, res) => {
    const inquiry = await researchService.updateResearchInquiryStatus(req.params.id, req.body.contactStatus);
    res.status(200).json({ success: true, message: 'Status updated successfully.', inquiry });
});
