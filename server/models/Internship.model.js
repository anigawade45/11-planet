<<<<<<< HEAD
import mongoose from 'mongoose';

const internshipSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    company: { type: String, default: '11-Planet' },
    location: { type: String, default: 'Remote' },
    type: { type: String, default: 'Online' },
    duration: { type: String },
    stipend: { type: String },
    requirements: [String],
    skills: [String],
    whatYouLearn: [String],
    thumbnail: { type: String },
    maxStudents: { type: Number },
    status: { type: String, enum: ['open', 'closed'], default: 'open' },
    category: { type: String },
    mentor: {
        name: { type: String },
        title: { type: String },
        photo: { type: String }
    }
}, { timestamps: true });

const Internship = mongoose.model('Internship', internshipSchema);
=======
import mongoose, { Schema } from 'mongoose';

const internshipSchema = new Schema(
  {
    role: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    domain: { type: String, trim: true },
    type: { 
      type: String, 
      enum: ['Online', 'Offline', 'Hybrid'],
      default: 'Online' 
    },
    duration: { type: String, trim: true },
    stipend: { type: String, trim: true },
    posterUrl: { type: String, trim: true },
    skills: [{ type: String }],
    maxStudents: { type: Number, default: 10 },
    deadline: { type: Date },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    whatYouLearn: [{ type: String }],
    mentor: {
      name: { type: String },
      title: { type: String },
      photoUrl: { type: String },
    },
    status: {
      type: String,
      enum: ['Active', 'Closed'],
      default: 'Active',
    },
  },
  { timestamps: true }
);

const Internship = mongoose.model('Internship', internshipSchema);

>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
export default Internship;
