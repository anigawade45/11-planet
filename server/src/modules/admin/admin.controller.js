import { asyncHandler } from '../../utils/asyncHandler.js';
import * as adminService from './admin.service.js';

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
    const result = await adminService.seedAdmin();
    if (result.alreadyExists) {
        return res.status(200).json({ message: 'Admin already exists' });
    }
    res.status(201).json({ success: true, message: 'Admin seeded successfully', admin: result.admin });
});
