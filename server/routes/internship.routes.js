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
import { verifyAdmin } from '../middleware/adminJwt.middleware.js';

const router = express.Router();

router.route('/')
  .post(
    verifyAdmin,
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
    verifyAdmin,
    upload.fields([
      { name: 'posterFile', maxCount: 1 },
      { name: 'mentorPhoto', maxCount: 1 }
    ]),
    updateInternship
  )
  .delete(verifyAdmin, deleteInternship);

router.route('/:id/status')
  .patch(verifyAdmin, updateInternshipStatus);


export default router;
