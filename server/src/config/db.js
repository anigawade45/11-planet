import mongoose from 'mongoose';

const connectDB = async () => {
    if (mongoose.connection.readyState >= 1) {
        return;
    }
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log(`\nMongoDB Connected! DB Host: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error('MONGODB connection FAILED: ', error);
        if (!process.env.VERCEL) {
            process.exit(1);
        } else {
            throw error;
        }
    }
};

export default connectDB;
