import express from 'express';
import { submitResearchInquiry } from '../controllers/research.controller.js';

const router = express.Router();

// Public route to submit a research mentorship inquiry
router.post('/inquiry', submitResearchInquiry);

export default router;
