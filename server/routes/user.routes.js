import express from 'express';
import { requireAuth } from '../middleware/auth.middleware.js';
import { createUserProfile, getCurrentUser, updateCurrentUser } from '../controllers/user.controller.js';

const router = express.Router();

router.post('/profile', requireAuth, createUserProfile);
router.get('/me', requireAuth, getCurrentUser);
router.patch('/me', requireAuth, updateCurrentUser);

export default router;

