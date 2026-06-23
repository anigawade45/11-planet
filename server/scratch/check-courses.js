import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });
import connectDB from "../config/db.js";
import Course from "../models/course.model.js";

async function run() {
  await connectDB();
  const courses = await Course.find({});
  console.log("FOUND COURSES:", JSON.stringify(courses, null, 2));
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
