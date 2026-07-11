import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema(
    {
        username: { type: String, required: true, unique: true, lowercase: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: { type: String, required: [true, 'Password is required'], select: false },
        role: { type: String, default: 'admin' },
    },
    { timestamps: true }
);

export const Admin = mongoose.model('Admin', adminSchema);
