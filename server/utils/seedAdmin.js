import 'dotenv/config';
import connectDB from '../src/config/db.js';
import { seedAdmin } from '../src/modules/admin/admin.service.js';

const run = async () => {
    try {
        await connectDB();
        const res = await seedAdmin();
        if (res.alreadyExists) {
            console.log('Admin already exists.');
        } else {
            console.log('Admin seeded successfully:', res.admin);
        }
        process.exit(0);
    } catch (e) {
        console.error('Seed failed:', e);
        process.exit(1);
    }
};

run();
