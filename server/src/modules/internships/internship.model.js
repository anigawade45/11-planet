import mongoose, { Schema } from 'mongoose';

const internshipSchema = new Schema(
    {
        role: { type: String, required: true, trim: true },
        company: { type: String, required: true, trim: true },
        domain: { type: String, trim: true },
        type: { type: String, enum: ['Online', 'Offline', 'Hybrid'], default: 'Online' },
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
        status: { type: String, enum: ['Active', 'Closed'], default: 'Active' },
    },
    { timestamps: true }
);

const Internship = mongoose.model('Internship', internshipSchema);
export default Internship;
