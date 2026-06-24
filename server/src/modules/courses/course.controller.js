import { asyncHandler } from '../../utils/asyncHandler.js';
import * as courseService from './course.service.js';

// @route   POST /api/courses
export const createCourse = asyncHandler(async (req, res) => {
    const course = await courseService.createCourse(req.body, req.files);
    res.status(201).json({ success: true, data: course });
});

// @route   GET /api/courses
export const getAllCourses = asyncHandler(async (req, res) => {
    const courses = await courseService.getAllCourses(req.query.status);
    res.status(200).json({ success: true, data: courses });
});

// @route   GET /api/courses/:id
export const getCourseById = asyncHandler(async (req, res) => {
    const course = await courseService.getCourseById(req.params.id);
    res.status(200).json({ success: true, data: course });
});

// @route   PUT /api/courses/:id
export const updateCourse = asyncHandler(async (req, res) => {
    const course = await courseService.updateCourse(req.params.id, req.body, req.files);
    res.status(200).json({ success: true, data: course });
});

// @route   DELETE /api/courses/:id
export const deleteCourse = asyncHandler(async (req, res) => {
    await courseService.deleteCourse(req.params.id);
    res.status(200).json({ success: true, message: 'Course deleted successfully' });
});

// @route   PATCH /api/courses/:id/status
export const updateCourseStatus = asyncHandler(async (req, res) => {
    const course = await courseService.updateCourseStatus(req.params.id, req.body.status);
    res.status(200).json({ success: true, data: course });
});
