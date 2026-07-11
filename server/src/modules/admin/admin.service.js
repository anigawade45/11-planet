import { Admin } from './admin.model.js';
import { BlacklistedToken } from './blacklistedToken.model.js';
import User from '../users/user.model.js';
import Internship from '../internships/internship.model.js';
import Course from '../courses/course.model.js';
import CourseEnrollment from '../courses/enrollments/courseEnrollment.model.js';
import InternshipEnrollment from '../internships/enrollments/internshipEnrollment.model.js';
import CustomProject from '../custom-projects/customProject.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ApiError } from '../../errors/ApiError.js';

// ─── Auth ────────────────────────────────────────────────────────────────────

const generateToken = (admin) => {
    return jwt.sign(
        { id: admin._id, role: admin.role },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
};

export const loginAdmin = async ({ email, password }) => {
    if (!email || !password) throw new ApiError(400, 'Email and password are required');

    const admin = await Admin.findOne({ email }).select('+password');
    if (!admin) throw new ApiError(404, 'Admin not found');

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) throw new ApiError(401, 'Invalid credentials');

    const token = generateToken(admin);
    return {
        token,
        admin: { id: admin._id, username: admin.username, email: admin.email, role: admin.role },
    };
};

// ─── Dashboard ────────────────────────────────────────────────────────────────

export const getDashboardStats = async () => {
    const totalUsers = await User.countDocuments();
    const activeInternships = await Internship.countDocuments({ status: 'Active' });
    const totalCourses = await Course.countDocuments();
    const courseEnrollmentsCount = await CourseEnrollment.countDocuments();
    const internshipEnrollmentsCount = await InternshipEnrollment.countDocuments();
    const totalEnrollments = courseEnrollmentsCount + internshipEnrollmentsCount;

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const activityData = [];

    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setUTCDate(d.getUTCDate() - i);
        activityData.push({
            day: dayNames[d.getUTCDay()],
            dateStr: d.toISOString().slice(0, 10),
            Users: 0,
            Projects: 0,
        });
    }

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setUTCDate(sevenDaysAgo.getUTCDate() - 7);
    sevenDaysAgo.setUTCHours(0, 0, 0, 0);

    const [usersTelemetry, projectsTelemetry] = await Promise.all([
        User.aggregate([
            { $match: { createdAt: { $gte: sevenDaysAgo } } },
            { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
        ]),
        CustomProject.aggregate([
            { $match: { createdAt: { $gte: sevenDaysAgo } } },
            { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
        ]),
    ]);

    usersTelemetry.forEach((item) => {
        const entry = activityData.find((d) => d.dateStr === item._id);
        if (entry) entry.Users = item.count;
    });

    projectsTelemetry.forEach((item) => {
        const entry = activityData.find((d) => d.dateStr === item._id);
        if (entry) entry.Projects = item.count;
    });

    return { stats: { totalUsers, activeInternships, totalCourses, totalEnrollments }, activityData };
};

// ─── Users ────────────────────────────────────────────────────────────────────

export const getAllUsers = async () => {
    return User.find().sort({ createdAt: -1 });
};

// ─── Seed ─────────────────────────────────────────────────────────────────────

export const seedAdmin = async () => {
    const defaultEmail = process.env.ADMIN_DEFAULT_EMAIL || 'admin@11planet.com';
    const defaultPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'admin123';

    // Delete the old default admin if they exist under the old hardcoded email
    if (defaultEmail !== 'admin@11planet.com') {
        await Admin.deleteOne({ email: 'admin@11planet.com' });
    }

    // Delete any existing admin under the new email to ensure we update/overwrite with the new config password
    await Admin.deleteOne({ email: defaultEmail });

    const hashedPassword = await bcrypt.hash(defaultPassword, 10);
    const newAdmin = await Admin.create({
        username: 'admin',
        email: defaultEmail,
        password: hashedPassword,
        role: 'admin',
    });

    return { alreadyExists: false, admin: { username: newAdmin.username, email: newAdmin.email } };
};

export const blacklistToken = async (token, expiresAt) => {
    return BlacklistedToken.create({ token, expiresAt });
};
