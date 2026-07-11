import rateLimit from 'express-rate-limit';

/**
 * inquiryLimiter — limits form submissions and file uploads to prevent spam,
 * database bloat, and Cloudinary/disk storage exhaustion.
 * Max: 5 attempts per hour per IP.
 */
export const inquiryLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // Limit each IP to 5 submissions per hour
    message: {
        success: false,
        message: 'Too many submissions from this IP. Please try again after an hour.',
    },
    standardHeaders: true,
    legacyHeaders: false,
});
