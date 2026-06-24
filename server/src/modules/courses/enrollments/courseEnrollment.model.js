import mongoose, { Schema } from 'mongoose';

const courseEnrollmentSchema = new Schema(
    {
        userId: { type: String, required: true }, // Clerk User ID
        studentId: { type: Schema.Types.ObjectId, ref: 'User' },
        courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
        status: {
            type: String,
            enum: ['Pending', 'Approved', 'Rejected'],
            default: 'Pending',
        },
        fullName: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true, lowercase: true },
        phone: { type: String, required: true, trim: true },
        adminMessage: { type: String, default: '', trim: true },
    },
    { timestamps: true }
);

const CourseEnrollment = mongoose.model('CourseEnrollment', courseEnrollmentSchema);
export default CourseEnrollment;
