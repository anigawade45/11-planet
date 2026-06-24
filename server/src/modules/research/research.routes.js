import express from 'express';
import { looseAuth } from '../../middleware/auth.middleware.js';
import { upload } from '../../middleware/upload.middleware.js';
import { submitResearchInquiry } from './research.controller.js';

const router = express.Router();

// Public route — optional auth for tracking the submitting user
router.post('/inquiry', looseAuth, upload.single('document'), submitResearchInquiry);

export default router;
