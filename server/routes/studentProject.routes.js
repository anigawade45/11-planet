import express from 'express';
import {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
} from '../controllers/studentProject.controller.js';
import { upload } from '../middleware/multer.middleware.js';
import { verifyAdmin } from '../middleware/adminJwt.middleware.js';

const router = express.Router();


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
