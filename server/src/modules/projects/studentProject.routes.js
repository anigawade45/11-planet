import express from 'express';
import { createProject, getProjects, getProjectById, updateProject, deleteProject } from './studentProject.controller.js';
import { upload } from '../../middleware/upload.middleware.js';
import { verifyAdmin } from '../../middleware/adminJwt.middleware.js';

const router = express.Router();

const projectUpload = upload.fields([
    { name: 'poster', maxCount: 1 },
    { name: 'document', maxCount: 1 },
]);

router.route('/')
    .get(getProjects)
    .post(verifyAdmin, projectUpload, createProject);

router.route('/:id')
    .get(getProjectById)
    .patch(verifyAdmin, projectUpload, updateProject)
    .delete(verifyAdmin, deleteProject);

export default router;
