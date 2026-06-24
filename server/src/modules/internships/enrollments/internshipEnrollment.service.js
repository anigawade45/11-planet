import InternshipEnrollment from './internshipEnrollment.model.js';
import Internship from '../internship.model.js';
import User from '../../users/user.model.js';
import { ApiError } from '../../../errors/ApiError.js';
import { ENROLLMENT_STATUSES } from '../../../constants/statuses.js';

export const createApplication = async (userId, { internshipId, fullName, email, phone }) => {
    if (!internshipId || !fullName || !email || !phone) {
        throw new ApiError(400, 'All fields (internshipId, fullName, email, phone) are required');
    }

    const internship = await Internship.findById(internshipId);
    if (!internship) throw new ApiError(404, 'Internship not found');

    const user = await User.findOne({ clerkUserId: userId });
    if (!user) throw new ApiError(404, 'User profile not found. Please complete your profile first.');

    const existing = await InternshipEnrollment.findOne({ userId, internshipId });
    if (existing) throw new ApiError(400, `Already applied. Status: ${existing.status}`);

    return InternshipEnrollment.create({ userId, studentId: user._id, internshipId, fullName, email, phone, status: 'Pending' });
};

export const getMyApplications = async (userId) => {
    return InternshipEnrollment.find({ userId }).populate('internshipId').sort({ createdAt: -1 });
};

export const getAllApplications = async () => {
    return InternshipEnrollment.find().populate('internshipId').populate('studentId').sort({ createdAt: -1 });
};

export const updateApplicationStatus = async (id, { status, adminNotes }) => {
    if (!ENROLLMENT_STATUSES.includes(status)) {
        throw new ApiError(400, `Invalid status. Must be one of: ${ENROLLMENT_STATUSES.join(', ')}`);
    }

    const application = await InternshipEnrollment.findById(id);
    if (!application) throw new ApiError(404, 'Internship application not found');

    application.status = status;
    if (adminNotes !== undefined) application.adminNotes = adminNotes;

    // Auto-heal missing studentId
    if (!application.studentId) {
        const user = await User.findOne({ clerkUserId: application.userId });
        if (user) application.studentId = user._id;
    }

    await application.save();
    return InternshipEnrollment.findById(id).populate('internshipId').populate('studentId');
};
