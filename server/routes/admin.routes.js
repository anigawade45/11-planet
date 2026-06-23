import express from 'express';
import { 
    loginAdmin, 
    getDashboardStats, 
    getAllUsers, 
    seedAdmin,
    getAllInternships,
    createInternship,
    updateInternship,
    deleteInternship,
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
import { verifyAdmin } from "../middleware/adminJwt.middleware.js";
import courseRouter from "./course.routes.js";
import { getAllEnrollments, updateEnrollmentStatus } from "../controllers/courseEnrollment.controller.js";


const router = express.Router();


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
router.use("/courses", verifyAdmin, courseRouter);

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

// Course Enrollments
router.get("/course-enrollments", verifyAdmin, getAllEnrollments);
router.patch("/course-enrollments/:id/status", verifyAdmin, updateEnrollmentStatus);
router.get("/enrollments", verifyAdmin, getAllEnrollments);
router.patch("/enrollments/:id/status", verifyAdmin, updateEnrollmentStatus);

// Internship Enrollments
import { getAllApplications, updateApplicationStatus } from "../controllers/internshipEnrollment.controller.js";
router.get("/internship-enrollments", verifyAdmin, getAllApplications);
router.patch("/internship-enrollments/:id/status", verifyAdmin, updateApplicationStatus);
router.get("/applications", verifyAdmin, getAllApplications);
router.patch("/applications/:id/status", verifyAdmin, updateApplicationStatus);

export default router;




