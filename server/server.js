import 'dotenv/config';
import { validateEnv } from './src/config/envValidator.js';
validateEnv();

import app from './app.js';
import connectDB from './src/config/db.js';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`
====================================
🚀 Server running successfully
🌐 Port: ${PORT}
📦 Environment: ${process.env.NODE_ENV || 'development'}
====================================
`);
        });
    } catch (error) {
        console.error('❌ MongoDB Connection Failed');
        console.error(error);
        process.exit(1);
    }
};

if (!process.env.VERCEL) {
    startServer();
}

export default app;
