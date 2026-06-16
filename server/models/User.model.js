import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema({
  clerkUserId: { type: String, required: true, unique: true, index: true },
  fullName: { type: String, default: '' },
  email: { type: String, default: '' },
  contactNo: { type: String, default: '' },
  profession: { type: String, enum: ['student', 'researcher', 'faculty', 'professional', 'other'], default: 'student' },
  degreeLevel: { type: String, enum: ['ug', 'pg', 'phd', ''], default: '' },
  stream: { type: String, default: '' },
  researchDomain: { type: String, default: '' },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  bio: { type: String, default: '' },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;

