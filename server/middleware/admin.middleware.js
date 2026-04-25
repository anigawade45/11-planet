import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import User from "../models/User.model.js";

export const isAdmin = asyncHandler(async (req, res, next) => {
    const { userId } = req;
    
    const user = await User.findOne({ clerkUserId: userId });

    if (!user || user.role !== 'admin') {
        throw new ApiError(403, "Access denied. Admin role required.");
    }

    next();
});
