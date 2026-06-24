import ServiceInquiry from './serviceInquiry.model.js';
import { ApiError } from '../../errors/ApiError.js';
import { uploadOnCloudinary } from '../../utils/cloudinary.js';
import { CLOUDINARY_FOLDERS } from '../../constants/cloudinaryFolders.js';
import { CONTACT_STATUSES } from '../../constants/statuses.js';

export const submitServiceInquiry = async (body, file, userId) => {
    const { clientName, clientEmail, clientContact, companyName, serviceId, serviceTitle, projectBrief, budgetRange, timeline } = body;

    if (!clientName || !clientEmail || !clientContact || !serviceId || !serviceTitle || !projectBrief) {
        throw new ApiError(400, 'Please fill in all required details: Name, Email, Contact, Service details, and Project Brief.');
    }

    let documentName = '';
    let documentPath = '';

    if (file) {
        const uploadResult = await uploadOnCloudinary(file.path, CLOUDINARY_FOLDERS.SERVICE_INQUIRIES);
        if (!uploadResult) throw new ApiError(500, 'Failed to upload reference document to Cloudinary.');
        documentName = file.originalname;
        documentPath = uploadResult.secure_url;
    }

    return ServiceInquiry.create({
        clientName, clientEmail, clientContact,
        companyName: companyName || '',
        serviceId, serviceTitle, projectBrief,
        budgetRange: budgetRange || '',
        timeline: timeline || '',
        documentName, documentPath,
        clerkUserId: userId || null,
    });
};

export const getAllServiceInquiries = async () => {
    return ServiceInquiry.find().sort({ createdAt: -1 });
};

export const getServiceInquiryById = async (id) => {
    const inquiry = await ServiceInquiry.findById(id);
    if (!inquiry) throw new ApiError(404, 'Service inquiry not found.');
    return inquiry;
};

export const updateServiceInquiryStatus = async (id, contactStatus) => {
    if (!CONTACT_STATUSES.includes(contactStatus)) {
        throw new ApiError(400, `Invalid contactStatus. Must be one of: ${CONTACT_STATUSES.join(', ')}`);
    }
    const inquiry = await ServiceInquiry.findById(id);
    if (!inquiry) throw new ApiError(404, 'Service inquiry not found.');
    inquiry.contactStatus = contactStatus;
    await inquiry.save();
    return inquiry;
};
