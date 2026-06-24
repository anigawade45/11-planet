import mongoose, { Schema } from 'mongoose';

const researchInquirySchema = new Schema(
    {
        fullName: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true, lowercase: true },
        contactNo: { type: String, default: '' },
        domain: { type: String, required: true, trim: true },
        researchTopic: { type: String, required: true, trim: true },
        message: { type: String, required: true, trim: true },
        documentName: { type: String, required: true },
        documentPath: { type: String, required: true },
        clerkUserId: { type: String, default: null, index: true },
        contactStatus: {
            type: String,
            enum: ['not contacted', 'contacted', 'discarded'],
            default: 'not contacted',
        },
    },
    { timestamps: true }
);

const ResearchInquiry = mongoose.model('ResearchInquiry', researchInquirySchema);
export default ResearchInquiry;
