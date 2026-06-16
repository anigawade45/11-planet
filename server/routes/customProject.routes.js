import express from 'express';
import { upload } from '../middleware/upload.middleware.js';
import { 
  submitCustomProjectInquiry,
  getAllCustomProjects,
  getCustomProjectById,
  updateCustomProjectStatus
} from '../controllers/customProject.controller.js';

const router = express.Router();

// Public route to submit a custom project mentorship inquiry along with a required document attachment
router.post('/inquiry', upload.single('document'), submitCustomProjectInquiry);

// Admin routes to fetch and manage submissions
router.get('/', getAllCustomProjects);
router.get('/:id', getCustomProjectById);
router.patch('/:id/status', updateCustomProjectStatus);

export default router;
