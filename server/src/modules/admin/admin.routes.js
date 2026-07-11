import express from 'express';
import rateLimit from 'express-rate-limit';
import { loginAdmin, logoutAdmin, getDashboardStats, getAllUsers, seedAdmin } from './admin.controller.js';
import { verifyAdmin } from '../../middleware/adminJwt.middleware.js';

const loginLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 5, // Limit each IP to 5 requests per minute
    message: {
        success: false,
        message: 'Too many login attempts from this IP, please try again after a minute.',
    },
    standardHeaders: true,
    legacyHeaders: false,
});

// Sub-module controllers for admin-scoped operations
import { getAllEnrollments, updateEnrollmentStatus } from '../courses/enrollments/courseEnrollment.controller.js';
import { getAllApplications, updateApplicationStatus } from '../internships/enrollments/internshipEnrollment.controller.js';
import { getAllResearchInquiries, getResearchInquiryById, updateResearchInquiryStatus } from '../research/research.controller.js';
import { getAllCustomProjects, getCustomProjectById, updateCustomProjectStatus } from '../custom-projects/customProject.controller.js';
import { getAllServiceInquiries, getServiceInquiryById, updateServiceInquiryStatus } from '../services/serviceInquiry.controller.js';

// Course router (handles CRUD with file upload)
import courseRouter from '../courses/course.routes.js';
// Internship router (handles CRUD with file upload)
import internshipRouter from '../internships/internship.routes.js';

const router = express.Router();

// ─── Public ──────────────────────────────────────────────────────────────────
router.post('/login', loginLimiter, loginAdmin);
router.post('/seed', seedAdmin); // Dev only

// ─── Protected ───────────────────────────────────────────────────────────────
router.post('/logout', verifyAdmin, logoutAdmin);
router.get('/stats', verifyAdmin, getDashboardStats);
router.get('/users', verifyAdmin, getAllUsers);

// Courses (full CRUD via sub-router)
router.use('/courses', verifyAdmin, courseRouter);

// Internships (full CRUD via sub-router)
router.use('/internships', verifyAdmin, internshipRouter);

// Course Enrollments
router.get('/course-enrollments', verifyAdmin, getAllEnrollments);
router.patch('/course-enrollments/:id/status', verifyAdmin, updateEnrollmentStatus);
router.get('/enrollments', verifyAdmin, getAllEnrollments);
router.patch('/enrollments/:id/status', verifyAdmin, updateEnrollmentStatus);

// Internship Enrollments / Applications
router.get('/internship-enrollments', verifyAdmin, getAllApplications);
router.patch('/internship-enrollments/:id/status', verifyAdmin, updateApplicationStatus);
router.get('/applications', verifyAdmin, getAllApplications);
router.patch('/applications/:id/status', verifyAdmin, updateApplicationStatus);

// Research Inquiries
router.get('/research', verifyAdmin, getAllResearchInquiries);
router.get('/research/:id', verifyAdmin, getResearchInquiryById);
router.patch('/research/:id/status', verifyAdmin, updateResearchInquiryStatus);

// Custom Projects
router.get('/custom-projects', verifyAdmin, getAllCustomProjects);
router.get('/custom-projects/:id', verifyAdmin, getCustomProjectById);
router.patch('/custom-projects/:id/status', verifyAdmin, updateCustomProjectStatus);

// Service Inquiries
router.get('/service-inquiries', verifyAdmin, getAllServiceInquiries);
router.get('/service-inquiries/:id', verifyAdmin, getServiceInquiryById);
router.patch('/service-inquiries/:id/status', verifyAdmin, updateServiceInquiryStatus);

export default router;
