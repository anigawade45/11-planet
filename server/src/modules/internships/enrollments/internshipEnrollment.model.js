import mongoose from 'mongoose';

const internshipEnrollmentSchema = new mongoose.Schema(
    {
        userId: { type: String, required: true }, // Clerk user ID
        studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        internshipId: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship', required: true },
        status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
        fullName: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        adminNotes: { type: String },
    },
    { timestamps: true }
);

const InternshipEnrollment = mongoose.model('InternshipEnrollment', internshipEnrollmentSchema);
export default InternshipEnrollment;
