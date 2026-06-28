import { asyncHandler } from '../../utils/asyncHandler.js';
import * as employeeService from './employee.service.js';

export const createEmployee = asyncHandler(async (req, res) => {
    const employee = await employeeService.createEmployee(req.body);
    res.status(201).json({ success: true, data: employee });
});

export const getAllEmployees = asyncHandler(async (req, res) => {
    const employees = await employeeService.getAllEmployees(req.query);
    res.status(200).json({ success: true, data: employees });
});

export const getEmployeeById = asyncHandler(async (req, res) => {
    const employee = await employeeService.getEmployeeById(req.params.id);
    res.status(200).json({ success: true, data: employee });
});

export const updateEmployee = asyncHandler(async (req, res) => {
    const employee = await employeeService.updateEmployee(req.params.id, req.body);
    res.status(200).json({ success: true, data: employee });
});

export const deleteEmployee = asyncHandler(async (req, res) => {
    await employeeService.deleteEmployee(req.params.id);
    res.status(200).json({ success: true, message: 'Employee profile deleted successfully' });
});
