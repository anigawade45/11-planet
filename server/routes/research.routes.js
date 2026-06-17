import express from 'express';
import { upload } from '../middleware/upload.middleware.js';
import { looseAuth } from '../middleware/auth.middleware.js';
import { submitResearchInquiry } from '../controllers/research.controller.js';

const router = express.Router();

// Public route to submit a research mentorship inquiry along with a required document attachment
router.post('/inquiry', looseAuth, upload.single('document'), submitResearchInquiry);

export default router;

