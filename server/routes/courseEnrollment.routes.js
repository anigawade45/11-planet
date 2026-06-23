import express from 'express';
import { requireAuth } from '../middleware/auth.middleware.js';
import { createEnrollment, getMyEnrollments } from '../controllers/courseEnrollment.controller.js';

const router = express.Router();

// Student routes
router.post('/', requireAuth, createEnrollment);
router.get('/my', requireAuth, getMyEnrollments);

export default router;
