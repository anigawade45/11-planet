import userRouter from './users/user.routes.js';
import adminRouter from './admin/admin.routes.js';
import courseRouter from './courses/course.routes.js';
import internshipRouter from './internships/internship.routes.js';
import projectRouter from './projects/studentProject.routes.js';
import researchRouter from './research/research.routes.js';
import serviceInquiryRouter from './services/serviceInquiry.routes.js';
import customProjectRouter from './custom-projects/customProject.routes.js';
import courseEnrollmentRouter from './courses/enrollments/courseEnrollment.routes.js';
import internshipEnrollmentRouter from './internships/enrollments/internshipEnrollment.routes.js';
import employeeRouter from './employees/employee.routes.js';
import instagramRouter from './instagram/instagram.routes.js';

/**
 * registerRoutes — central API registration layer.
 * All module routes are mounted here. app.js stays clean.
 */
export default function registerRoutes(app) {
    app.use('/api/users', userRouter);
    app.use('/api/admin', adminRouter);
    app.use('/api/courses', courseRouter);
    app.use('/api/internships', internshipRouter);
    app.use('/api/projects', projectRouter);
    app.use('/api/research', researchRouter);
    app.use('/api/service-inquiries', serviceInquiryRouter);
    app.use('/api/custom-projects', customProjectRouter);
    app.use('/api/course-enrollments', courseEnrollmentRouter);
    app.use('/api/enrollments', courseEnrollmentRouter);
    app.use('/api/internship-enrollments', internshipEnrollmentRouter);
    app.use('/api/applications', internshipEnrollmentRouter);
    app.use('/api/employees', employeeRouter);
    app.use('/api/instagram', instagramRouter);
}
