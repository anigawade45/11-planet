import jwt from 'jsonwebtoken';
import { ApiError } from '../errors/ApiError.js';
import { BlacklistedToken } from '../modules/admin/blacklistedToken.model.js';

/**
 * verifyAdmin — validates admin JWT from Authorization header.
 * Checks for blacklisted tokens to support logout session invalidation.
 * Attaches req.adminId on success.
 */
export const verifyAdmin = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(new ApiError(401, 'Unauthorized: No token provided'));
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return next(new ApiError(401, 'Unauthorized: No token provided'));
    }

    try {
        // Query if the token has been blacklisted (invalidated on logout)
        const isBlacklisted = await BlacklistedToken.findOne({ token });
        if (isBlacklisted) {
            return next(new ApiError(401, 'Unauthorized: Session has been logged out'));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== 'admin') {
            return next(new ApiError(403, 'Forbidden: Admin access only'));
        }
        
        req.adminId = decoded.id;
        req.adminToken = token; // attach token for eventual logout blacklist
        next();
    } catch (error) {
        return next(new ApiError(401, 'Unauthorized: Invalid token'));
    }
};
