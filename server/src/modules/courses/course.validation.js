import { z } from 'zod';

export const createCourseSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters'),
    description: z.string().min(10, 'Description must be at least 10 characters'),
    basePrice: z.coerce.number().min(0),
    discountedPrice: z.coerce.number().min(0),
});

export const updateCourseStatusSchema = z.object({
    status: z.enum(['Draft', 'Published']),
});
