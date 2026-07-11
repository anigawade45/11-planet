import mongoose from 'mongoose';

const connectDB = async () => {
    if (mongoose.connection.readyState >= 1) {
        return;
    }
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log(`\nMongoDB Connected! DB Host: ${connectionInstance.connection.host}`);
    } catch (error) {
        const sanitizeString = (str) => {
            if (typeof str !== 'string') return str;
            return str.replace(/mongodb\+srv:\/\/([^:]+):([^@]+)@/, 'mongodb+srv://$1:****@');
        };
        if (error.message) {
            error.message = sanitizeString(error.message);
        }
        if (error.stack) {
            error.stack = sanitizeString(error.stack);
        }
        console.error('MONGODB connection FAILED: ', error);
        if (!process.env.VERCEL) {
            process.exit(1);
        } else {
            throw error;
        }
    }
};

export default connectDB;
