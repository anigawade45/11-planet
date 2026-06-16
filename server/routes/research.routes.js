import express from 'express';
import { upload } from '../middleware/upload.middleware.js';
import { 
  submitResearchInquiry,
  getAllResearchInquiries,
  updateResearchInquiryStatus,
  getResearchInquiryById
} from '../controllers/research.controller.js';

const router = express.Router();

// Public route to submit a research mentorship inquiry along with a required document attachment
router.post('/inquiry', upload.single('document'), submitResearchInquiry);

// Admin routes to fetch and manage submissions
router.get('/', getAllResearchInquiries);
router.get('/:id', getResearchInquiryById);
router.patch('/:id/status', updateResearchInquiryStatus);

export default router;
