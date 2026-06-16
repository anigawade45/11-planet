<<<<<<< HEAD
import mongoose from 'mongoose';

const researchSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    abstract: { type: String },
    domain: { type: String },
    documentType: { type: String },
    guide: { type: String },
    studentName: { type: String },
    email: { type: String },
    coAuthors: [String],
    pdfUrl: { type: String },
    status: { 
        type: String, 
        enum: ["Draft", "Under Review", "Approved", "Rejected", "Published"], 
        default: 'Under Review' 
    },
    feedback: { type: String },
    publicationDate: { type: Date },
    link: { type: String },
}, { timestamps: true });

const Research = mongoose.model('Research', researchSchema);
export default Research;
=======
import mongoose, { Schema } from 'mongoose';

const researchInquirySchema = new Schema({
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  contactNo: { type: String, default: '' },
  domain: { type: String, required: true, trim: true }, // Manually typed, mandatory
  researchTopic: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  documentName: { type: String, required: true }, // Uploaded document original name
  documentPath: { type: String, required: true }, // Path to the uploaded document
  clerkUserId: { type: String, default: null, index: true },
  contactStatus: { 
    type: String, 
    enum: ['not contacted', 'contacted', 'discarded'], 
    default: 'not contacted' 
  }
}, { timestamps: true });

const ResearchInquiry = mongoose.model('ResearchInquiry', researchInquirySchema);

export default ResearchInquiry;
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
