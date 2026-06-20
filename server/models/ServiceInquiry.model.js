import mongoose, { Schema } from 'mongoose';

const serviceInquirySchema = new Schema({
  clientName: { type: String, required: true, trim: true },
  clientEmail: { type: String, required: true, trim: true, lowercase: true },
  clientContact: { type: String, required: true, trim: true },
  companyName: { type: String, default: '', trim: true },
  serviceId: { type: String, required: true, trim: true }, // e.g. web-development
  serviceTitle: { type: String, required: true, trim: true }, // e.g. Web Development
  projectBrief: { type: String, required: true, trim: true },
  budgetRange: { type: String, default: '', trim: true },
  timeline: { type: String, default: '', trim: true },
  documentName: { type: String, default: '' }, // Reference document file name (optional)
  documentPath: { type: String, default: '' }, // Cloudinary secure URL (optional)
  clerkUserId: { type: String, default: null, index: true },
  contactStatus: { 
    type: String, 
    enum: ['not contacted', 'contacted', 'discarded'], 
    default: 'not contacted' 
  }
}, { timestamps: true });

const ServiceInquiry = mongoose.model('ServiceInquiry', serviceInquirySchema);

export default ServiceInquiry;
