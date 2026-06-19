import express from 'express';
import {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
} from '../controllers/studentProject.controller.js';
import { upload } from '../middleware/multer.middleware.js';
import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";

const router = express.Router();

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

router.route("/")
    .get(getProjects)
    .post(verifyAdmin, upload.fields([
        { name: "poster", maxCount: 1 },
        { name: "document", maxCount: 1 }
    ]), createProject);

router.route("/:id")
    .get(getProjectById)
    .patch(verifyAdmin, upload.fields([
        { name: "poster", maxCount: 1 },
        { name: "document", maxCount: 1 }
    ]), updateProject)
    .delete(verifyAdmin, deleteProject);

export default router;
