import express from 'express';
import {
  createInternship,
  getAllInternships,
  getInternshipById,
  updateInternship,
  deleteInternship,
  updateInternshipStatus,
} from '../controllers/internship.controller.js';
import { upload } from '../middleware/multer.middleware.js';

const router = express.Router();

router.route('/')
  .post(
    upload.fields([
      { name: 'posterFile', maxCount: 1 },
      { name: 'mentorPhoto', maxCount: 1 }
    ]),
    createInternship
  )
  .get(getAllInternships);

router.route('/:id')
  .get(getInternshipById)
  .put(
    upload.fields([
      { name: 'posterFile', maxCount: 1 },
      { name: 'mentorPhoto', maxCount: 1 }
    ]),
    updateInternship
  )
  .delete(deleteInternship);

router.route('/:id/status')
  .patch(updateInternshipStatus);

export default router;
