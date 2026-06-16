import mongoose from "mongoose";
import dotenv from "dotenv";
import { Admin } from "../models/Admin.model.js";
import bcrypt from "bcryptjs";

dotenv.config({ path: './.env' });

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB for seeding...");

        const existingAdmin = await Admin.findOne({ email: "admin@11planet.com" });
        if (existingAdmin) {
            console.log("Admin already exists. Skipping.");
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash("admin123", 10);
        await Admin.create({
            username: "admin",
            email: "admin@11planet.com",
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seedAdmin();
