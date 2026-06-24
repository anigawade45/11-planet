import mongoose, { Schema } from 'mongoose';

const courseSchema = new Schema(
    {
        title: { type: String, required: true, trim: true },
        objectives: [{ type: String }],
        domain: { type: String, trim: true },
        level: { type: String, trim: true },
        basePrice: { type: Number, required: true, default: 0 },
        discountedPrice: { type: Number, required: true, default: 0 },
        duration: { type: String, trim: true },
        posterUrl: { type: String, trim: true },
        description: { type: String, required: true },
        learnings: [{ type: String }],
        syllabus: [
            {
                order: { type: Number },
                title: { type: String },
                subtopics: [{ type: String }],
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
