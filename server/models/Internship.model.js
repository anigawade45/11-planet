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
export default Internship;
