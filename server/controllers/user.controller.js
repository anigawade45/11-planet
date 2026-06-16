import User from "../models/User.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

// @desc    Create or Save user profile (Step 2 after Clerk signup)
// @route   POST /api/users/profile
// @access  Private
const createUserProfile = asyncHandler(async (req, res) => {
    const { userId } = req;
    const profileData = req.body;

    if (!userId) {
        throw new ApiError(401, "Unauthorized: No Clerk User ID found");
    }

    let user = await User.findOne({ clerkUserId: userId });

    if (!user) {
        user = await User.create({
            clerkUserId: userId,
            ...profileData
        });
    } else {
        // If user exists, update with any provided Step 2 data
        user = await User.findOneAndUpdate(
            { clerkUserId: userId },
            { $set: profileData },
            { returnDocument: 'after', runValidators: true }
        );
    }

    return res.status(201).json({ success: true, user });
});

// @desc    Get current user's profile
// @route   GET /api/users/me
// @access  Private
const getCurrentUser = asyncHandler(async (req, res) => {
    const { userId } = req;
    const user = await User.findOne({ clerkUserId: userId });

    if (!user) {
        throw new ApiError(404, "User not found in database. Please sync/create profile.");
    }

    return res.status(200).json({ success: true, user });
});

// @desc    Update current user's profile fields
// @route   PATCH /api/users/me
// @access  Private
const updateCurrentUser = asyncHandler(async (req, res) => {
    const { userId } = req;
    const updates = req.body;

    const user = await User.findOneAndUpdate(
        { clerkUserId: userId },
        { $set: updates },
        { returnDocument: 'after', runValidators: true }
    );

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    return res.status(200).json({ success: true, user });
});

export {
    createUserProfile,
    getCurrentUser,
    updateCurrentUser
};

