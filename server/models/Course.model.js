<<<<<<< HEAD
import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    tagline: { type: String },
    description: { type: String, required: true },
    instructor: { type: String, required: true },
    duration: { type: String },
    price: { type: String, default: 'Free' },
    thumbnail: { type: String },
    category: { type: String },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    learnings: [String],
    syllabus: [{
        week: { type: Number },
        title: { type: String },
        topics: [String]
    }],
    status: { type: String, enum: ['Draft', 'Published'], default: 'Draft' }
}, { timestamps: true });

const Course = mongoose.model('Course', courseSchema);
=======
import mongoose, { Schema } from 'mongoose';

const courseSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    tagline: { type: String, trim: true },
    domain: { type: String, trim: true },
    level: { type: String, trim: true },
    price: { type: Number, default: 0 },
    duration: { type: String, trim: true },
    posterUrl: { type: String, trim: true },
    description: { type: String, required: true },
    learnings: [{ type: String }],
    syllabus: [
      {
        week: { type: Number },
        title: { type: String },
        topics: [{ type: String }],
      },
    ],
    instructor: {
      name: { type: String },
      title: { type: String },
      bio: { type: String },
      photoUrl: { type: String },
    },
    enrolled: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['Draft', 'Published'],
      default: 'Draft',
    },
  },
  { timestamps: true }
);

const Course = mongoose.model('Course', courseSchema);

>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
export default Course;
