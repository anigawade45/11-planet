import express from "express";
import { 
    loginAdmin, 
    getDashboardStats, 
    getAllUsers, 
    seedAdmin,
    getAllInternships,
    createInternship,
    updateInternship,
    deleteInternship,
    getAllCourses,
    createCourse,
    deleteCourse,
    getAllResearch,
    createResearch,
    deleteResearch
} from "../controllers/admin.controller.js";
import {
    getResearchInquiryById,
    updateResearchInquiryStatus
} from "../controllers/research.controller.js";
import {
    getAllCustomProjects,
    getCustomProjectById,
    updateCustomProjectStatus
} from "../controllers/customProject.controller.js";
import {
    getAllServiceInquiries,
    getServiceInquiryById,
    updateServiceInquiryStatus
} from "../controllers/serviceInquiry.controller.js";
import jwt from "jsonwebtoken";

import { ApiError } from "../utils/ApiError.js";


const router = express.Router();

// Middleware to verify Admin JWT
const verifyAdmin = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(new ApiError(401, "Unauthorized: No token provided"));
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
        return next(new ApiError(401, "Unauthorized: No token provided"));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== 'admin') {
            return next(new ApiError(403, "Forbidden: Admin access only"));
        }
        req.adminId = decoded.id;
        next();
    } catch (error) {
        return next(new ApiError(401, "Unauthorized: Invalid token"));
    }
};

// Public routes
router.post("/login", loginAdmin);
router.post("/seed", seedAdmin); // For dev purposes

// Protected routes
router.get("/stats", verifyAdmin, getDashboardStats);
router.get("/users", verifyAdmin, getAllUsers);

// Internships
router.get("/internships", verifyAdmin, getAllInternships);
router.post("/internships", verifyAdmin, createInternship);
router.patch("/internships/:id", verifyAdmin, updateInternship);
router.delete("/internships/:id", verifyAdmin, deleteInternship);

// Courses
router.get("/courses", verifyAdmin, getAllCourses);
router.post("/courses", verifyAdmin, createCourse);
router.delete("/courses/:id", verifyAdmin, deleteCourse);

// Research
router.get("/research", verifyAdmin, getAllResearch);
router.post("/research", verifyAdmin, createResearch);
router.delete("/research/:id", verifyAdmin, deleteResearch);
router.get("/research/:id", verifyAdmin, getResearchInquiryById);
router.patch("/research/:id/status", verifyAdmin, updateResearchInquiryStatus);

// Custom Projects
router.get("/custom-projects", verifyAdmin, getAllCustomProjects);
router.get("/custom-projects/:id", verifyAdmin, getCustomProjectById);
router.patch("/custom-projects/:id/status", verifyAdmin, updateCustomProjectStatus);

// Service Inquiries
router.get("/service-inquiries", verifyAdmin, getAllServiceInquiries);
router.get("/service-inquiries/:id", verifyAdmin, getServiceInquiryById);
router.patch("/service-inquiries/:id/status", verifyAdmin, updateServiceInquiryStatus);

export default router;



