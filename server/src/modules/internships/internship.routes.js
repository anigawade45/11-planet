import express from 'express';
import {
    createInternship,
    getAllInternships,
    getInternshipById,
    updateInternship,
    deleteInternship,
    updateInternshipStatus,
} from './internship.controller.js';
import { upload } from '../../middleware/upload.middleware.js';
import { verifyAdmin } from '../../middleware/adminJwt.middleware.js';

const router = express.Router();

const internshipUpload = upload.fields([
    { name: 'posterFile', maxCount: 1 },
    { name: 'mentorPhoto', maxCount: 1 },
]);

router.route('/')
    .get(getAllInternships)
    .post(verifyAdmin, internshipUpload, createInternship);

router.route('/:id')
    .get(getInternshipById)
    .put(verifyAdmin, internshipUpload, updateInternship)
    .delete(verifyAdmin, deleteInternship);

router.route('/:id/status')
    .patch(verifyAdmin, updateInternshipStatus);

export default router;
