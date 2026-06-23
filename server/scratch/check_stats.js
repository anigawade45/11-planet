import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });
import connectDB from "../config/db.js";
import User from "../models/User.model.js";
import CustomProject from "../models/CustomProject.model.js";
import StudentProject from "../models/StudentProject.model.js";
import CourseEnrollment from "../models/CourseEnrollment.model.js";
import InternshipEnrollment from "../models/InternshipEnrollment.model.js";

async function run() {
  await connectDB();
  const userCount = await User.countDocuments({});
  const customProjCount = await CustomProject.countDocuments({});
  const studentProjCount = await StudentProject.countDocuments({});
  const courseEnrollCount = await CourseEnrollment.countDocuments({});
  const internEnrollCount = await InternshipEnrollment.countDocuments({});

  console.log("DB Stats:");
  console.log("Users:", userCount);
  console.log("Custom Projects:", customProjCount);
  console.log("Student Projects:", studentProjCount);
  console.log("Course Enrollments:", courseEnrollCount);
  console.log("Internship Enrollments:", internEnrollCount);

  if (userCount > 0) {
    const users = await User.find({}).sort({ createdAt: -1 }).limit(10);
    console.log("Latest users:", users.map(u => ({ name: u.fullName, email: u.email, createdAt: u.createdAt })));
  }

  if (customProjCount > 0) {
    const projs = await CustomProject.find({}).sort({ createdAt: -1 }).limit(10);
    console.log("Latest Custom Projects:", projs.map(p => ({ name: p.projectName, createdAt: p.createdAt })));
  }

  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
