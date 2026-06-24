import express from 'express';
import { looseAuth } from '../../middleware/auth.middleware.js';
import { upload } from '../../middleware/upload.middleware.js';
import { submitCustomProjectInquiry } from './customProject.controller.js';

const router = express.Router();

// Public route — optional auth
router.post('/inquiry', looseAuth, upload.single('document'), submitCustomProjectInquiry);

export default router;
