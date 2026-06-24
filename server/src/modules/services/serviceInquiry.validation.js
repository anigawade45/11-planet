import { z } from 'zod';

export const submitServiceInquirySchema = z.object({
    clientName: z.string().min(2),
    clientEmail: z.string().email(),
    clientContact: z.string().min(7),
    serviceId: z.string().min(1),
    serviceTitle: z.string().min(2),
    projectBrief: z.string().min(10),
});

export const updateServiceStatusSchema = z.object({
    contactStatus: z.enum(['not contacted', 'contacted', 'discarded']),
});
