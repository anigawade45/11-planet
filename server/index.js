import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import connectDB from './config/db.js';
import { ApiError } from './utils/ApiError.js';

import userRouter from './routes/user.routes.js';
import researchRouter from './routes/research.routes.js';
import customProjectRouter from './routes/customProject.routes.js';
import courseRouter from './routes/course.routes.js';
import internshipRouter from './routes/internship.routes.js';

const app = express();

<<<<<<< HEAD
const allowedOrigins = [
    process.env.FRONTEND_URL || 'http://localhost:5173',
    process.env.ADMIN_FRONTEND_URL || 'http://localhost:5175',
    'http://localhost:5174' // Adding another common default
];

app.use(cors({
    origin: function (origin, callback) {
        return callback(null, true); // Allow all for now to debug
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
}));
=======
/* ---------------------------------
   CORS Configuration
---------------------------------- */
const allowedOrigins = [
    process.env.FRONTEND_URL,
    process.env.CLIENT_URL,
    process.env.ADMIN_URL,
    'http://localhost:5173',
    'http://localhost:5174',
].filter(Boolean);
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1

app.use(
    cors({
        origin: (origin, callback) => {
            // Allow requests with no origin (Postman, mobile apps, curl)
            if (!origin) {
                return callback(null, true);
            }

            if (allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(
                new Error(`CORS policy does not allow access from ${origin}`)
            );
        },
        credentials: true,
    })
);

/* ---------------------------------
   Middlewares
---------------------------------- */
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(cookieParser());
app.use(express.static('public'));

<<<<<<< HEAD
// Routes import
import userRouter from './routes/user.routes.js';
import adminRouter from './routes/admin.routes.js';
import researchRouter from './routes/research.routes.js';

// Routes declaration
app.use("/api/users", userRouter);
app.use("/api/admin", adminRouter);
app.use("/api/research", researchRouter);

// http://localhost:8000/api/users/sync

// Basic route
=======
/* ---------------------------------
   Routes
---------------------------------- */
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
app.get('/', (req, res) => {
    res.status(200).send('11-planet API is running 🚀');
});

app.use('/api/users', userRouter);
app.use('/api/research', researchRouter);
app.use('/api/custom-projects', customProjectRouter);
app.use('/api/courses', courseRouter);
app.use('/api/internships', internshipRouter);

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
    console.error('❌ Error:', err);

    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            errors: err.errors || [],
        });
    }

    return res.status(err.statusCode || 500).json({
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

startServer();