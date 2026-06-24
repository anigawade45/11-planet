import CourseEnrollment from './courseEnrollment.model.js';
import Course from '../course.model.js';
import User from '../../users/user.model.js';
import { ApiError } from '../../../errors/ApiError.js';
import { ENROLLMENT_STATUSES } from '../../../constants/statuses.js';

export const createEnrollment = async (userId, { courseId, fullName, email, phone }) => {
    if (!courseId || !fullName || !email || !phone) {
        throw new ApiError(400, 'All fields (courseId, fullName, email, phone) are required');
    }

    const course = await Course.findById(courseId);
    if (!course) throw new ApiError(404, 'Course not found');

    const user = await User.findOne({ clerkUserId: userId });
    if (!user) throw new ApiError(404, 'User profile not found. Please complete your profile first.');

    const existing = await CourseEnrollment.findOne({ userId, courseId });
    if (existing) throw new ApiError(400, `Already enrolled. Status: ${existing.status}`);

    return CourseEnrollment.create({ userId, studentId: user._id, courseId, fullName, email, phone, status: 'Pending' });
};

export const getMyEnrollments = async (userId) => {
    return CourseEnrollment.find({ userId }).populate('courseId').populate('studentId').sort({ createdAt: -1 });
};

export const getAllEnrollments = async () => {
    return CourseEnrollment.find().populate('courseId').populate('studentId').sort({ createdAt: -1 });
};

export const updateEnrollmentStatus = async (id, { status, adminMessage }) => {
    if (!ENROLLMENT_STATUSES.includes(status)) {
        throw new ApiError(400, `Invalid status. Must be one of: ${ENROLLMENT_STATUSES.join(', ')}`);
    }

    const enrollment = await CourseEnrollment.findById(id);
    if (!enrollment) throw new ApiError(404, 'Enrollment request not found');

    const oldStatus = enrollment.status;
    enrollment.status = status;
    if (adminMessage !== undefined) enrollment.adminMessage = adminMessage;

    // Auto-heal missing studentId for older records
    if (!enrollment.studentId) {
        const user = await User.findOne({ clerkUserId: enrollment.userId });
        if (user) enrollment.studentId = user._id;
    }

    await enrollment.save();

    // Sync enrolled count on the course
    if (status === 'Approved' && oldStatus !== 'Approved') {
        await Course.findByIdAndUpdate(enrollment.courseId, { $inc: { enrolled: 1 } });
    } else if (oldStatus === 'Approved' && status !== 'Approved') {
        await Course.findByIdAndUpdate(enrollment.courseId, { $inc: { enrolled: -1 } });
    }

    return CourseEnrollment.findById(id).populate('courseId').populate('studentId');
};
