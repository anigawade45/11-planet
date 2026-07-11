import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';

import connectDB from './src/config/db.js';
import { configureCloudinary } from './src/config/cloudinary.js';
import { ApiError } from './src/errors/ApiError.js';
import { errorHandler } from './src/errors/errorHandler.js';

import registerRoutes from './src/modules/index.js';

// ─── Configure Third-Party Services ─────────────────────────────────────────
configureCloudinary();

const app = express();

// Enforce standard security headers
app.use(helmet());

/* ---------------------------------
   CORS Configuration
---------------------------------- */
const allowedOrigins = [
    process.env.FRONTEND_URL,
    process.env.CLIENT_URL,
    process.env.ADMIN_URL,
    process.env.ADMIN_FRONTEND_URL,
    ...(process.env.NODE_ENV === 'development' ? [
        'http://localhost:5173',
        'http://localhost:5174',
        'http://localhost:5175'
    ] : [])
].filter(Boolean);

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error(`CORS policy does not allow access from ${origin}`));
        },
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
    })
);

/* ---------------------------------
   Core Middlewares
---------------------------------- */
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(cookieParser());
app.use(express.static('public'));

/* ---------------------------------
   Database Connection (Serverless)
---------------------------------- */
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

registerRoutes(app);

/* ---------------------------------
   404 Handler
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
app.use(errorHandler);

export default app;
