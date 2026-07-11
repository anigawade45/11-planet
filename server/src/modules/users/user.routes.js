import express from 'express';
import { requireAuth } from '../../middleware/auth.middleware.js';
import { createUserProfile, getCurrentUser, updateCurrentUser, deleteCurrentUser } from './user.controller.js';

const router = express.Router();

router.post('/profile', requireAuth, createUserProfile);
router.get('/me', requireAuth, getCurrentUser);
router.patch('/me', requireAuth, updateCurrentUser);
router.delete('/me', requireAuth, deleteCurrentUser);

export default router;
