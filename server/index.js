import 'dotenv/config';
import connectDB from "./config/db.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({
    origin: [
        process.env.FRONTEND_URL, 
        process.env.CLIENT_URL, 
        process.env.ADMIN_URL, 
        'http://localhost:5173', 
        'http://localhost:5174'
    ].filter(Boolean),
    credentials: true
}));

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

// Routes import
import userRouter from './routes/user.routes.js';
<<<<<<< HEAD
import courseRouter from './routes/course.routes.js';
import internshipRouter from './routes/internship.routes.js';

// Routes declaration
app.use("/api/users", userRouter);
app.use("/api/courses", courseRouter);
app.use("/api/internships", internshipRouter);
=======
import researchRouter from './routes/research.routes.js';

// Routes declaration
app.use("/api/users", userRouter);
app.use("/api/research", researchRouter);
>>>>>>> origin/main

// http://localhost:8000/api/users/sync

// Basic route
app.get('/', (req, res) => {
    res.send('11-planet API is running...');
});

// Error handling middleware
import { ApiError } from "./utils/ApiError.js";
app.use((err, req, res, next) => {
    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            errors: err.errors
        });
    }
    
    console.error(err.stack);
    return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});


const PORT = process.env.PORT || 5000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`⚙️ Server is running at port : ${PORT}`);
        });
    })
    .catch((err) => {
        console.log("MONGO db connection failed !!! ", err);
    });
