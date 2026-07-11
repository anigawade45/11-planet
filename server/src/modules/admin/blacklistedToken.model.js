import mongoose from 'mongoose';

const blacklistedTokenSchema = new mongoose.Schema(
    {
        token: { 
            type: String, 
            required: true, 
            unique: true, 
            index: true 
        },
        expiresAt: { 
            type: Date, 
            required: true, 
            index: { expires: 0 } 
        }
    },
    { timestamps: true }
);

export const BlacklistedToken = mongoose.model('BlacklistedToken', blacklistedTokenSchema);
