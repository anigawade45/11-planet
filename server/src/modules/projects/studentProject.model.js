import mongoose, { Schema } from 'mongoose';

const studentProjectSchema = new Schema(
    {
        name: { type: String, required: true, trim: true },
        category: { type: String, required: true, trim: true },
        subcategory: { type: String, required: true, trim: true },
        domain: { type: String, trim: true },
        tags: [{ type: String, trim: true }],
        details: { type: String, required: true },
        posterPath: { type: String, required: true },
        videoDemoLink: { type: String, trim: true },
        basePrice: { type: Number, required: true, default: 0 },
        discountedPrice: { type: Number, required: true, default: 0 },
        documentPrice: { type: Number, required: true, default: 0 },
        documentPath: { type: String },
    },
    { timestamps: true }
);

const StudentProject = mongoose.model('StudentProject', studentProjectSchema);
export default StudentProject;
