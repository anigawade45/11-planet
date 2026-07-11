import { asyncHandler } from '../../utils/asyncHandler.js';
import * as instagramService from './instagram.service.js';

// @desc    Get top 10 Instagram posts from profile
// @route   GET /api/instagram/posts
// @access  Public
export const getInstagramPosts = asyncHandler(async (req, res) => {
    const posts = await instagramService.fetchLatestPosts();
    res.status(200).json({
        success: true,
        posts
    });
});
