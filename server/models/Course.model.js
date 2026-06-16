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
export default Course;
