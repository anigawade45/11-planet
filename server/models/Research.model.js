import mongoose, { Schema } from 'mongoose';

const researchInquirySchema = new Schema({
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  contactNo: { type: String, default: '' },
  domain: { 
    type: String, 
    enum: ['Software', 'Hardware', 'Research', 'Mechatronics', '3D Printing'], 
    default: 'Software' 
  },
  researchTopic: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  clerkUserId: { type: String, default: null, index: true }
}, { timestamps: true });

const ResearchInquiry = mongoose.model('ResearchInquiry', researchInquirySchema);

export default ResearchInquiry;
