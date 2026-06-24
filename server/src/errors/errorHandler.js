import { ApiError } from './ApiError.js';

/**
 * Global error handler middleware.
 * Handles both ApiError instances and unexpected errors.
 */
export const errorHandler = (err, req, res, next) => {
    const isApiError = err instanceof ApiError;
    const statusCode = err.statusCode || err.status || 500;
    const isClientError = (isApiError && err.statusCode < 500) || (statusCode < 500);

    if (isClientError) {
        console.warn(`⚠️  Client Error: [${statusCode}] ${err.message}`);
    } else {
        console.error('❌ Server Error:', err);
    }

    if (isApiError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            errors: err.errors || [],
        });
    }

    return res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal Server Error',
        ...(process.env.NODE_ENV === 'development' && {
            stack: err.stack,
        }),
    });
};
