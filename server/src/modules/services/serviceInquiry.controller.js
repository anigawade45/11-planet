import { asyncHandler } from '../../utils/asyncHandler.js';
import * as serviceInquiryService from './serviceInquiry.service.js';

export const submitServiceInquiry = asyncHandler(async (req, res) => {
    const inquiry = await serviceInquiryService.submitServiceInquiry(req.body, req.file, req.userId);
    res.status(201).json({ success: true, message: 'Service inquiry submitted successfully.', inquiry });
});

export const getAllServiceInquiries = asyncHandler(async (req, res) => {
    const inquiries = await serviceInquiryService.getAllServiceInquiries();
    res.status(200).json({ success: true, data: inquiries });
});

export const getServiceInquiryById = asyncHandler(async (req, res) => {
    const inquiry = await serviceInquiryService.getServiceInquiryById(req.params.id);
    res.status(200).json({ success: true, data: inquiry });
});

export const updateServiceInquiryStatus = asyncHandler(async (req, res) => {
    const inquiry = await serviceInquiryService.updateServiceInquiryStatus(req.params.id, req.body.contactStatus);
    res.status(200).json({ success: true, message: 'Status updated successfully.', inquiry });
});
