import express from 'express';
import { getInstagramPosts } from './instagram.controller.js';

const router = express.Router();

// Public route to fetch Instagram updates
router.get('/posts', getInstagramPosts);

export default router;
