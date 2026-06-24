import express from 'express';
import {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    updateCourseStatus,
} from './course.controller.js';
import { upload } from '../../middleware/upload.middleware.js';
import { verifyAdmin } from '../../middleware/adminJwt.middleware.js';

const router = express.Router();

const courseUpload = upload.fields([
    { name: 'posterFile', maxCount: 1 },
    { name: 'instructorPhoto', maxCount: 1 },
]);

router.route('/')
    .get(getAllCourses)
    .post(verifyAdmin, courseUpload, createCourse);

router.route('/:id')
    .get(getCourseById)
    .put(verifyAdmin, courseUpload, updateCourse)
    .delete(verifyAdmin, deleteCourse);

router.route('/:id/status')
    .patch(verifyAdmin, updateCourseStatus);

export default router;
