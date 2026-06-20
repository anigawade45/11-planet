import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected');
    await mongoose.connection.collection('courses').deleteMany({});
    console.log('Deleted all courses');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
