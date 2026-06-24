import { z } from 'zod';

export const submitResearchInquirySchema = z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    domain: z.string().min(2),
    researchTopic: z.string().min(5),
    message: z.string().min(10),
});

export const updateResearchStatusSchema = z.object({
    contactStatus: z.enum(['not contacted', 'contacted', 'discarded']),
});
