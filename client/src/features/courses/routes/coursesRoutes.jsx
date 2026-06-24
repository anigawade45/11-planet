import React, { lazy } from 'react';
import { ROUTES } from '@/constants/routes';

const Courses = lazy(() => import('@/features/courses/pages/Courses'));
const CourseDetail = lazy(() => import('@/features/courses/pages/CourseDetail'));

export const coursesRoutes = [
  { path: ROUTES.COURSES, element: <Courses />, protected: false },
  { path: ROUTES.COURSE_DETAIL, element: <CourseDetail />, protected: false }
];
