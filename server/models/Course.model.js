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

export default Course;
