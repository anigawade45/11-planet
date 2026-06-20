import express from 'express';
import { upload } from '../middleware/upload.middleware.js';
import { looseAuth } from '../middleware/auth.middleware.js';
import { submitServiceInquiry } from '../controllers/serviceInquiry.controller.js';

const router = express.Router();

// Public route to submit a service inquiry along with an optional reference document
router.post('/inquiry', looseAuth, upload.single('document'), submitServiceInquiry);

export default router;
