import mongoose, { Schema } from 'mongoose';

const employeeSchema = new Schema(
    {
        employeeId: { 
            type: String, 
            required: true, 
            unique: true, 
            trim: true 
        },
        name: { 
            type: String, 
            required: true, 
            trim: true 
        },
        mobile: { 
            type: String, 
            required: true, 
            trim: true 
        },
        email: { 
            type: String, 
            required: true, 
            unique: true, 
            trim: true,
            lowercase: true
        },
        domain: { 
            type: String, 
            required: true, 
            trim: true 
        },
        dob: { 
            type: Date, 
            required: true 
        },
        dateOfJoining: { 
            type: Date, 
            required: true 
        },
        status: { 
            type: String, 
            enum: ['Active', 'Inactive'], 
            default: 'Active' 
        }
    },
    { timestamps: true }
);

const Employee = mongoose.model('Employee', employeeSchema);
export default Employee;
