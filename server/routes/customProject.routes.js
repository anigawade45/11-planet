import express from 'express';
import { upload } from '../middleware/upload.middleware.js';
import { looseAuth } from '../middleware/auth.middleware.js';
import { submitCustomProjectInquiry } from '../controllers/customProject.controller.js';

const router = express.Router();

// Public route to submit a custom project mentorship inquiry along with a required document attachment
router.post('/inquiry', looseAuth, upload.single('document'), submitCustomProjectInquiry);

export default router;

