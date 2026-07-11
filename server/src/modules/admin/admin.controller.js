import { asyncHandler } from '../../utils/asyncHandler.js';
import * as adminService from './admin.service.js';
import jwt from 'jsonwebtoken';

export const loginAdmin = asyncHandler(async (req, res) => {
    const result = await adminService.loginAdmin(req.body);
    res.status(200).json({ success: true, ...result });
});

export const getDashboardStats = asyncHandler(async (req, res) => {
    const data = await adminService.getDashboardStats();
    res.status(200).json({ success: true, ...data });
});

export const getAllUsers = asyncHandler(async (req, res) => {
    const users = await adminService.getAllUsers();
    res.status(200).json({ success: true, users });
});

export const seedAdmin = asyncHandler(async (req, res) => {
    if (process.env.NODE_ENV === 'production') {
        return res.status(403).json({ success: false, message: 'Forbidden: Database seeding is disabled in production' });
    }
    const result = await adminService.seedAdmin();
    if (result.alreadyExists) {
        return res.status(200).json({ message: 'Admin already exists' });
    }
    res.status(201).json({ success: true, message: 'Admin seeded successfully', admin: result.admin });
});

// @desc    Logout admin and blacklist JWT session token
// @route   POST /api/admin/logout
// @access  Private
export const logoutAdmin = asyncHandler(async (req, res) => {
    const token = req.adminToken;
    if (token) {
        try {
            const decoded = jwt.decode(token);
            // Default to 1-day blacklist retention if token has no exp claim
            const expiresAt = decoded && decoded.exp ? new Date(decoded.exp * 1000) : new Date(Date.now() + 24 * 60 * 60 * 1000);
            await adminService.blacklistToken(token, expiresAt);
        } catch (err) {
            await adminService.blacklistToken(token, new Date(Date.now() + 24 * 60 * 60 * 1000));
        }
    }
    res.status(200).json({ success: true, message: 'Logged out successfully' });
});
