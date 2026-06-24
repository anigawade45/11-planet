import User from './user.model.js';
import { ApiError } from '../../errors/ApiError.js';

/**
 * Upsert (create or update) a user profile by Clerk user ID.
 */
export const upsertUserProfile = async (userId, profileData) => {
    let user = await User.findOne({ clerkUserId: userId });

    if (!user) {
        user = await User.create({ clerkUserId: userId, ...profileData });
    } else {
        user = await User.findOneAndUpdate(
            { clerkUserId: userId },
            { $set: profileData },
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
    const user = await User.findOneAndUpdate(
        { clerkUserId: userId },
        { $set: updates },
        { returnDocument: 'after', runValidators: true }
    );
    if (!user) {
        throw new ApiError(404, 'User not found');
    }
    return user;
};
