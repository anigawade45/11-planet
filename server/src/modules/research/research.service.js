import ResearchInquiry from './research.model.js';
import { ApiError } from '../../errors/ApiError.js';
import { uploadOnCloudinary } from '../../utils/cloudinary.js';
import { CLOUDINARY_FOLDERS } from '../../constants/cloudinaryFolders.js';
import { CONTACT_STATUSES } from '../../constants/statuses.js';

export const submitResearchInquiry = async (body, file, userId) => {
    const { fullName, email, contactNo, domain, researchTopic, message } = body;
    if (!fullName || !email || !domain || !researchTopic || !message) {
        throw new ApiError(400, 'Please fill in all required fields.');
    }
    if (!file) throw new ApiError(400, 'Please upload the required document.');

    const uploadResult = await uploadOnCloudinary(file.path, CLOUDINARY_FOLDERS.RESEARCH_PAPERS);
    if (!uploadResult) throw new ApiError(500, 'Failed to upload document to Cloudinary.');

    return ResearchInquiry.create({
        fullName, email,
        contactNo: contactNo || '',
        domain, researchTopic, message,
        documentName: file.originalname,
        documentPath: uploadResult.secure_url,
        clerkUserId: userId || null,
    });
};

export const getAllResearchInquiries = async () => {
    return ResearchInquiry.find().sort({ createdAt: -1 });
};

export const getResearchInquiryById = async (id) => {
    const inquiry = await ResearchInquiry.findById(id);
    if (!inquiry) throw new ApiError(404, 'Research inquiry not found.');
    return inquiry;
};

export const updateResearchInquiryStatus = async (id, contactStatus) => {
    if (!CONTACT_STATUSES.includes(contactStatus)) {
        throw new ApiError(400, `Invalid contactStatus. Must be one of: ${CONTACT_STATUSES.join(', ')}`);
    }
    const inquiry = await ResearchInquiry.findById(id);
    if (!inquiry) throw new ApiError(404, 'Research inquiry not found.');
    inquiry.contactStatus = contactStatus;
    await inquiry.save();
    return inquiry;
};
