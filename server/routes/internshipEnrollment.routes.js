import express from 'express';
import { requireAuth } from '../middleware/auth.middleware.js';
import { createApplication, getMyApplications } from '../controllers/internshipEnrollment.controller.js';

const router = express.Router();

// Student routes
router.post('/', requireAuth, createApplication);
router.get('/my', requireAuth, getMyApplications);

export default router;
