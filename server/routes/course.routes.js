import express from 'express';
import {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  updateCourseStatus,
} from '../controllers/course.controller.js';
import { upload } from '../middleware/multer.middleware.js';
import { verifyAdmin } from '../middleware/adminJwt.middleware.js';

const router = express.Router();

router.route('/')
  .post(
    verifyAdmin,
    upload.fields([
      { name: 'posterFile', maxCount: 1 },
      { name: 'instructorPhoto', maxCount: 1 }
    ]),
    createCourse
  )
  .get(getAllCourses);

router.route('/:id')
  .get(getCourseById)
  .put(
    verifyAdmin,
    upload.fields([
      { name: 'posterFile', maxCount: 1 },
      { name: 'instructorPhoto', maxCount: 1 }
    ]),
    updateCourse
  )
  .delete(verifyAdmin, deleteCourse);

router.route('/:id/status')
  .patch(verifyAdmin, updateCourseStatus);


export default router;
