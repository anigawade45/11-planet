import { z } from 'zod';

export const createProjectSchema = z.object({
    name: z.string().min(2, 'Project name must be at least 2 characters'),
    category: z.string().min(2),
    subcategory: z.string().min(2),
    details: z.string().min(10),
    basePrice: z.coerce.number().min(0),
    discountedPrice: z.coerce.number().min(0),
    documentPrice: z.coerce.number().min(0),
});
