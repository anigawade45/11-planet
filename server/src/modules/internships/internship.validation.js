import { z } from 'zod';

export const createInternshipSchema = z.object({
    role: z.string().min(2),
    company: z.string().min(2),
    description: z.string().min(10),
});

export const updateInternshipStatusSchema = z.object({
    status: z.enum(['Active', 'Closed']),
});
