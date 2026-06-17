import mongoose, { Schema } from 'mongoose';

const customProjectSchema = new Schema({
  projectName: { type: String, required: true, trim: true },
  student1Name: { type: String, required: true, trim: true },
  student1Email: { type: String, required: true, trim: true, lowercase: true },
  student1Contact: { type: String, required: true, trim: true },
  student2Name: { type: String, required: true, trim: true },
  student2Email: { type: String, required: true, trim: true, lowercase: true },
  student2Contact: { type: String, required: true, trim: true },
  domain: { type: String, required: true, trim: true }, // e.g. Software, Hardware, AI/ML, Embedded
  techStack: { type: String, default: '', trim: true },
  projectIdea: { type: String, required: true, trim: true },
  documentName: { type: String, required: true }, // Original outline file name
  documentPath: { type: String, required: true }, // Cloudinary secure URL
  clerkUserId: { type: String, default: null, index: true },
  contactStatus: { 
    type: String, 
    enum: ['not contacted', 'contacted', 'discarded'], 
    default: 'not contacted' 
  }
}, { timestamps: true });

const CustomProject = mongoose.model('CustomProject', customProjectSchema);

export default CustomProject;
