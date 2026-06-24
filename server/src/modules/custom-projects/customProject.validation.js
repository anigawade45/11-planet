import { z } from 'zod';

export const submitCustomProjectSchema = z.object({
    projectName: z.string().min(2),
    student1Name: z.string().min(2),
    student1Email: z.string().email(),
    student1Contact: z.string().min(7),
    student2Name: z.string().min(2),
    student2Email: z.string().email(),
    student2Contact: z.string().min(7),
    domain: z.string().min(2),
    projectIdea: z.string().min(10),
});

export const updateCustomProjectStatusSchema = z.object({
    contactStatus: z.enum(['not contacted', 'contacted', 'discarded']),
});
