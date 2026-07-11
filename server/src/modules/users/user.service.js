import User from './user.model.js';
import { ApiError } from '../../errors/ApiError.js';
import CourseEnrollment from '../courses/enrollments/courseEnrollment.model.js';
import InternshipEnrollment from '../internships/enrollments/internshipEnrollment.model.js';
import ServiceInquiry from '../services/serviceInquiry.model.js';
import ResearchInquiry from '../research/research.model.js';
import CustomProject from '../custom-projects/customProject.model.js';

/**
 * Upsert (create or update) a user profile by Clerk user ID.
 */
export const upsertUserProfile = async (userId, profileData) => {
    // Strip role out to prevent privilege escalation via request body injection
    const { role, ...safeProfileData } = profileData;
    let user = await User.findOne({ clerkUserId: userId });

    if (!user) {
        user = await User.create({ clerkUserId: userId, ...safeProfileData });
    } else {
        user = await User.findOneAndUpdate(
            { clerkUserId: userId },
            { $set: safeProfileData },
            { returnDocument: 'after', runValidators: true }
        );
    }

    return user;
};

/**
 * Find a user by Clerk user ID. Throws 404 if not found.
 */
export const findUserByClerkId = async (userId) => {
    const user = await User.findOne({ clerkUserId: userId });
    if (!user) {
        throw new ApiError(404, 'User not found in database. Please sync/create profile.');
    }
    return user;
};

/**
 * Update specific fields of a user profile.
 */
export const updateUserProfile = async (userId, updates) => {
    // Strip role out to prevent privilege escalation via request body injection
    const { role, ...safeUpdates } = updates;
    const user = await User.findOneAndUpdate(
        { clerkUserId: userId },
        { $set: safeUpdates },
        { returnDocument: 'after', runValidators: true }
    );
    if (!user) {
        throw new ApiError(404, 'User not found');
    }
    return user;
};

/**
 * Delete a user profile and all associated data from MongoDB (GDPR/privacy-compliant).
 */
export const deleteUserProfile = async (userId) => {
    const user = await User.findOneAndDelete({ clerkUserId: userId });
    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    // Wiping all associated records containing user PII
    await Promise.all([
        CourseEnrollment.deleteMany({ userId }),
        InternshipEnrollment.deleteMany({ userId }),
        ServiceInquiry.deleteMany({ clerkUserId: userId }),
        ResearchInquiry.deleteMany({ clerkUserId: userId }),
        CustomProject.deleteMany({ clerkUserId: userId })
    ]);

    return user;
};
