import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
    userId: { type: String, required: true }, // Clerk user ID or DB User ID
    internshipId: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship', required: true },
    status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    motivationLetter: { type: String },
    resumeUrl: { type: String },
    adminNotes: { type: String },
}, { timestamps: true });

const Application = mongoose.model('Application', applicationSchema);
export default Application;
