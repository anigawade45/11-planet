import { asyncHandler } from '../../utils/asyncHandler.js';
import { ApiError } from '../../errors/ApiError.js';
import * as userService from './user.service.js';

// @desc    Create or sync user profile (called after Clerk signup)
// @route   POST /api/users/profile
// @access  Private
export const createUserProfile = asyncHandler(async (req, res) => {
    const { userId } = req;
    if (!userId) throw new ApiError(401, 'Unauthorized: No Clerk User ID found');

    const user = await userService.upsertUserProfile(userId, req.body);
    return res.status(201).json({ success: true, user });
});

// @desc    Get current user's profile
// @route   GET /api/users/me
// @access  Private
export const getCurrentUser = asyncHandler(async (req, res) => {
    const { userId } = req;
    const user = await userService.findUserByClerkId(userId);
    return res.status(200).json({ success: true, user });
});

// @desc    Update current user's profile fields
// @route   PATCH /api/users/me
// @access  Private
export const updateCurrentUser = asyncHandler(async (req, res) => {
    const { userId } = req;
    const user = await userService.updateUserProfile(userId, req.body);
    return res.status(200).json({ success: true, user });
});

// @desc    Delete current user's profile and all PII records
// @route   DELETE /api/users/me
// @access  Private
export const deleteCurrentUser = asyncHandler(async (req, res) => {
    const { userId } = req;
    if (!userId) throw new ApiError(401, 'Unauthorized: No Clerk User ID found');

    const user = await userService.deleteUserProfile(userId);
    return res.status(200).json({ success: true, message: 'User profile and all associated data deleted successfully', user });
});
