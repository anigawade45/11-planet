import express from 'express';
import { upload } from '../middleware/upload.middleware.js';
import { looseAuth } from '../middleware/auth.middleware.js';
import { submitServiceInquiry } from '../controllers/serviceInquiry.controller.js';

const router = express.Router();

router.post('/inquiry',looseAuth, upload.single('document'), submitServiceInquiry);

export default router;
