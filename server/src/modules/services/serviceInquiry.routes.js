import express from 'express';
import { looseAuth } from '../../middleware/auth.middleware.js';
import { upload } from '../../middleware/upload.middleware.js';
import { submitServiceInquiry } from './serviceInquiry.controller.js';

const router = express.Router();

// Public route — optional auth for tracking the submitting user
router.post('/inquiry', looseAuth, upload.single('document'), submitServiceInquiry);

export default router;
