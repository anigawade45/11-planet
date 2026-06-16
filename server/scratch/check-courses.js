import 'dotenv/config';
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
