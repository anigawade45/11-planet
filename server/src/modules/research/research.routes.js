import express from 'express';
import { looseAuth } from '../../middleware/auth.middleware.js';
import { upload } from '../../middleware/upload.middleware.js';
import { inquiryLimiter } from '../../middleware/rateLimiter.middleware.js';
import { submitResearchInquiry } from './research.controller.js';

const router = express.Router();

// Public route — optional auth for tracking the submitting user, protected by rate limiting
router.post('/inquiry', inquiryLimiter, looseAuth, upload.single('document'), submitResearchInquiry);

export default router;
