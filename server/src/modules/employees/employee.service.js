import Employee from './employee.model.js';
import { ApiError } from '../../errors/ApiError.js';

/**
 * Create a new employee record
 */
export const createEmployee = async (body) => {
        const { employeeId, name, mobile, email, domain, dob, dateOfJoining, status } = body;

    // Check if Employee ID already exists
    const duplicateId = await Employee.findOne({ employeeId });
    if (duplicateId) {
        throw new ApiError(400, `Employee ID ${employeeId} already exists`);
    }

    // Check if Email already exists
    const duplicateEmail = await Employee.findOne({ email: email.toLowerCase() });
    if (duplicateEmail) {
        throw new ApiError(400, `Email address ${email} is already in use`);
    }

    return Employee.create({
        employeeId,
        name,
        mobile,
        email,
        domain,
        dob,
        dateOfJoining,
        status: status || 'Active'
    });
};

/**
 * Get all employees with optional database query filters
 */
export const getAllEmployees = async (query = {}) => {
    const filter = {};

    if (query.status && query.status !== 'All') {
        filter.status = query.status;
    }

    if (query.domain && query.domain !== 'All') {
        filter.domain = query.domain;
    }

    if (query.search) {
        const regex = new RegExp(query.search.trim(), 'i');
        filter.$or = [
            { name: regex },
            { email: regex },
            { mobile: regex },
            { employeeId: regex }
        ];
    }

    return Employee.find(filter).sort({ createdAt: -1 });
};

/**
 * Fetch employee details by MongoDB database ID
 */
export const getEmployeeById = async (id) => {
    const employee = await Employee.findById(id);
    if (!employee) {
        throw new ApiError(404, 'Employee profile not found');
    }
    return employee;
};

/**
 * Update an existing employee profile
 */
export const updateEmployee = async (id, body) => {
    const existing = await Employee.findById(id);
    if (!existing) {
        throw new ApiError(404, 'Employee profile not found');
    }

    const { name, mobile, email, domain, dob, dateOfJoining, status } = body;

    // Verify email uniqueness if email has changed
    if (email && email.toLowerCase() !== existing.email) {
        const duplicateEmail = await Employee.findOne({ email: email.toLowerCase() });
        if (duplicateEmail) {
            throw new ApiError(400, `Email address ${email} is already in use`);
        }
    }

    const updated = await Employee.findByIdAndUpdate(
        id,
        {
            name,
            mobile,
            email: email ? email.toLowerCase() : undefined,
            domain,
            dob,
            dateOfJoining,
            status
        },
        { returnDocument: 'after', runValidators: true }
    );

    if (!updated) {
        throw new ApiError(404, 'Employee profile not found');
    }
    return updated;
};

/**
 * Delete an employee profile from the database
 */
export const deleteEmployee = async (id) => {
    const deleted = await Employee.findByIdAndDelete(id);
    if (!deleted) {
        throw new ApiError(404, 'Employee profile not found');
    }
};
