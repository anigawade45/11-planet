import jwt from 'jsonwebtoken';
import { ApiError } from '../errors/ApiError.js';

/**
 * verifyAdmin — validates admin JWT from Authorization header.
 * Attaches req.adminId on success.
 */
export const verifyAdmin = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(new ApiError(401, 'Unauthorized: No token provided'));
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return next(new ApiError(401, 'Unauthorized: No token provided'));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== 'admin') {
            return next(new ApiError(403, 'Forbidden: Admin access only'));
        }
        req.adminId = decoded.id;
        next();
    } catch (error) {
        return next(new ApiError(401, 'Unauthorized: Invalid token'));
    }
};
