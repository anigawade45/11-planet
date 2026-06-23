import { Admin } from "../models/Admin.model.js";
import User from "../models/User.model.js";
import Internship from "../models/Internship.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";

// Helper to generate token
const generateToken = (admin) => {
    return jwt.sign(
        { id: admin._id, role: admin.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

export const loginAdmin = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            throw new ApiError(400, "Email and password are required");
        }

        const admin = await Admin.findOne({ email });
        if (!admin) {
            throw new ApiError(404, "Admin not found");
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            throw new ApiError(401, "Invalid credentials");
        }

        const token = generateToken(admin);

        res.status(200).json({
            success: true,
            token,
            admin: {
                id: admin._id,
                username: admin.username,
                email: admin.email,
                role: admin.role
            }
        });
    } catch (error) {
        next(error);
    }
};

import Course from "../models/Course.model.js";
import CourseEnrollment from "../models/CourseEnrollment.model.js";
import InternshipEnrollment from "../models/InternshipEnrollment.model.js";
import CustomProject from "../models/CustomProject.model.js";

export const getDashboardStats = async (req, res, next) => {
    try {
        const totalUsers = await User.countDocuments();
        const activeInternships = await Internship.countDocuments({ status: 'Active' });
        const totalCourses = await Course.countDocuments();
        
        const courseEnrollmentsCount = await CourseEnrollment.countDocuments();
        const internshipEnrollmentsCount = await InternshipEnrollment.countDocuments();
        const totalEnrollments = courseEnrollmentsCount + internshipEnrollmentsCount;

        // Compile real daily telemetry for the last 7 days (UTC based)
        const activityData = [];
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setUTCDate(d.getUTCDate() - i);
            const dateStr = d.toISOString().slice(0, 10);
            activityData.push({
                day: dayNames[d.getUTCDay()],
                dateStr: dateStr,
                Users: 0,
                Projects: 0
            });
        }

        const sevenDaysAgo = new Date();
        sevenDaysAgo.setUTCDate(sevenDaysAgo.getUTCDate() - 7);
        sevenDaysAgo.setUTCHours(0, 0, 0, 0);

        // Aggregate user registrations by day (UTC)
        const usersTelemetry = await User.aggregate([
            {
                $match: {
                    createdAt: { $gte: sevenDaysAgo }
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    count: { $sum: 1 }
                }
            }
        ]);

        // Aggregate custom projects requests by day (UTC)
        const projectsTelemetry = await CustomProject.aggregate([
            {
                $match: {
                    createdAt: { $gte: sevenDaysAgo }
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    count: { $sum: 1 }
                }
            }
        ]);

        // Populate telemetry counts
        usersTelemetry.forEach(item => {
            const entry = activityData.find(d => d.dateStr === item._id);
            if (entry) {
                entry.Users = item.count;
            }
        });

        projectsTelemetry.forEach(item => {
            const entry = activityData.find(d => d.dateStr === item._id);
            if (entry) {
                entry.Projects = item.count;
            }
        });

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                activeInternships,
                totalCourses,
                totalEnrollments
            },
            activityData
        });
    } catch (error) {
        next(error);
    }
};

export const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            users
        });
    } catch (error) {
        next(error);
    }
};



// --- Internship Management ---
export const getAllInternships = async (req, res, next) => {
    try {
        const internships = await Internship.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, internships });
    } catch (error) { next(error); }
};

export const createInternship = async (req, res, next) => {
    try {
        const internship = await Internship.create(req.body);
        res.status(201).json({ success: true, internship });
    } catch (error) { next(error); }
};

export const updateInternship = async (req, res, next) => {
    try {
        const internship = await Internship.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!internship) throw new ApiError(404, "Internship not found");
        res.status(200).json({ success: true, internship });
    } catch (error) { next(error); }
};

export const deleteInternship = async (req, res, next) => {
    try {
        const internship = await Internship.findByIdAndDelete(req.params.id);
        if (!internship) throw new ApiError(404, "Internship not found");
        res.status(200).json({ success: true, message: "Internship deleted" });
    } catch (error) { next(error); }
};



// --- Research Management ---
import Research from "../models/Research.model.js";
export const getAllResearch = async (req, res, next) => {
    try {
        const research = await Research.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, research });
    } catch (error) { next(error); }
};

export const createResearch = async (req, res, next) => {
    try {
        const research = await Research.create(req.body);
        res.status(201).json({ success: true, research });
    } catch (error) { next(error); }
};

export const deleteResearch = async (req, res, next) => {
    try {
        const research = await Research.findByIdAndDelete(req.params.id);
        if (!research) throw new ApiError(404, "Research project not found");
        res.status(200).json({ success: true, message: "Research project deleted" });
    } catch (error) { next(error); }
};

export const seedAdmin = async (req, res, next) => {
    try {
        const existingAdmin = await Admin.findOne({ email: "admin@11planet.com" });
        if (existingAdmin) {
            return res.status(200).json({ message: "Admin already exists" });
        }

        const hashedPassword = await bcrypt.hash("admin123", 10);
        const newAdmin = await Admin.create({
            username: "admin",
            email: "admin@11planet.com",
            password: hashedPassword,
            role: "admin"
        });

        res.status(201).json({
            success: true,
            message: "Admin seeded successfully",
            admin: {
                username: newAdmin.username,
                email: newAdmin.email
            }
        });
    } catch (error) {
        next(error);
    }
};
