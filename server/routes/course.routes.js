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

const router = express.Router();

router.route('/')
  .post(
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
    upload.fields([
      { name: 'posterFile', maxCount: 1 },
      { name: 'instructorPhoto', maxCount: 1 }
    ]),
    updateCourse
  )
  .delete(deleteCourse);

router.route('/:id/status')
  .patch(updateCourseStatus);

export default router;
