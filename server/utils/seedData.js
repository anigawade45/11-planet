import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.model.js";
import Internship from "../models/Internship.model.js";
import Application from "../models/Application.model.js";

dotenv.config({ path: './.env' });

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB for data seeding...");

        // Seed some internships
        const internships = await Internship.insertMany([
            { title: "Full Stack Developer", description: "MERN Stack internship", category: "Web Development", status: "open" },
            { title: "UI/UX Designer", description: "Design awesome interfaces", category: "Design", status: "open" },
            { title: "Data Scientist", description: "Python and ML", category: "Data Science", status: "open" }
        ]);

        // Seed some users (mock clerk IDs)
        const users = await User.insertMany([
            { clerkUserId: "user_1", profession: "student", degreeLevel: "ug", stream: "CS" },
            { clerkUserId: "user_2", profession: "researcher", degreeLevel: "phd", stream: "Physics" }
        ]);

        // Seed some applications
        await Application.insertMany([
            { 
                userId: "user_1", 
                internshipId: internships[0]._id, 
                fullName: "Atharva Patil", 
                email: "atharva@example.com", 
                phone: "9876543210", 
                status: "Pending",
                motivationLetter: "I love coding!"
            },
            { 
                userId: "user_2", 
                internshipId: internships[1]._id, 
                fullName: "Sonal Verma", 
                email: "sonal@example.com", 
                phone: "9876543211", 
                status: "Approved",
                motivationLetter: "Design is my passion."
            }
        ]);

        console.log("Dummy data seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Data seeding failed:", error);
        process.exit(1);
    }
};

seedData();
