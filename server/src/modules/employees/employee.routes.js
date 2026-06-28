import express from 'express';
import {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
} from './employee.controller.js';
import { verifyAdmin } from '../../middleware/adminJwt.middleware.js';

const router = express.Router();

router.route('/')
    .get(verifyAdmin, getAllEmployees)
    .post(verifyAdmin, createEmployee);

router.route('/:id')
    .get(verifyAdmin, getEmployeeById)
    .put(verifyAdmin, updateEmployee)
    .delete(verifyAdmin, deleteEmployee);

export default router;
