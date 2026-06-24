import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../errors/ApiError.js';
import User from '../modules/users/user.model.js';

/**
 * isAdmin — verifies that the authenticated Clerk user also has role='admin'
 * in the local User collection.
 *
 * Use after requireAuth so req.userId is already populated.
 */
export const isAdmin = asyncHandler(async (req, res, next) => {
    const { userId } = req;

    const user = await User.findOne({ clerkUserId: userId });

    if (!user || user.role !== 'admin') {
        throw new ApiError(403, 'Access denied. Admin role required.');
    }

    next();
});
