import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';

import connectDB from './config/db.js';
import { ApiError } from './utils/ApiError.js';

import userRouter from './routes/user.routes.js';
import researchRouter from './routes/research.routes.js';
import customProjectRouter from './routes/customProject.routes.js';
import serviceInquiryRouter from './routes/serviceInquiry.routes.js';
import studentProjectRouter from './routes/studentProject.routes.js';
import courseRouter from './routes/course.routes.js';
import internshipRouter from './routes/internship.routes.js';
import adminRouter from './routes/admin.routes.js';
import courseEnrollmentRouter from './routes/courseEnrollment.routes.js';
import internshipEnrollmentRouter from './routes/internshipEnrollment.routes.js';



const app = express();

/* ---------------------------------
   CORS Configuration
---------------------------------- */
const allowedOrigins = [  
    process.env.FRONTEND_URL,
    process.env.CLIENT_URL,
    process.env.ADMIN_URL,
    process.env.ADMIN_FRONTEND_URL,
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
].filter(Boolean);

app.use(
    cors({
        origin: (origin, callback) => {
            // Allow requests with no origin (Postman, mobile apps, curl) or during development
            if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV === 'development') {
                return callback(null, true);
            }

            return callback(
                new Error(`CORS policy does not allow access from ${origin}`)
            );
        },
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
    })
);

/* ---------------------------------
   Middlewares
---------------------------------- */
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(cookieParser());
app.use(express.static('public'));

// Database connection middleware for serverless environment
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(new ApiError(500, `Database connection failed: ${error.message}`));
    }
});

/* ---------------------------------
   Routes
---------------------------------- */
app.get('/', (req, res) => {
    res.status(200).send('11-planet API is running 🚀');
});

app.use('/api/users', userRouter);
app.use('/api/admin', adminRouter);
app.use('/api/research', researchRouter);
app.use('/api/custom-projects', customProjectRouter);
app.use('/api/service-inquiries', serviceInquiryRouter);
app.use('/api/projects', studentProjectRouter);
app.use('/api/courses', courseRouter);
app.use('/api/internships', internshipRouter);
app.use('/api/course-enrollments', courseEnrollmentRouter);
app.use('/api/enrollments', courseEnrollmentRouter);
app.use('/api/internship-enrollments', internshipEnrollmentRouter);
app.use('/api/applications', internshipEnrollmentRouter);



/* ---------------------------------
   404 Route Handler
---------------------------------- */
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`,
    });
});

/* ---------------------------------
   Global Error Handler
---------------------------------- */
app.use((err, req, res, next) => {
    const isApiError = err instanceof ApiError;
    const statusCode = err.statusCode || err.status || 500;
    const isClientError = (isApiError && err.statusCode < 500) || (statusCode < 500);

    if (isClientError) {
        console.warn(`⚠️  Client Error: [${statusCode}] ${err.message}`);
    } else {
        console.error('❌ Server Error:', err);
    }

    if (isApiError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            errors: err.errors || [],
        });
    }

    return res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal Server Error',
        ...(process.env.NODE_ENV === 'development' && {
            stack: err.stack,
        }),
    });
});

/* ---------------------------------
   Server Startup
---------------------------------- */
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`
====================================
🚀 Server running successfully
🌐 Port: ${PORT}
📦 Environment: ${process.env.NODE_ENV || 'development'}
====================================
`);
        });
    } catch (error) {
        console.error('❌ MongoDB Connection Failed');
        console.error(error);
        process.exit(1);
    }
};

if (!process.env.VERCEL) {
    startServer();
}

export default app;