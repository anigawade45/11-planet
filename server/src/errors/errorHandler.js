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

    const correlationId = `err_${Math.random().toString(36).substring(2, 11)}`;

    if (isApiError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            errors: err.errors || [],
            correlationId,
        });
    }

    // Server-side logging of system/unexpected errors
    if (statusCode >= 500) {
        console.error(`❌ [Correlation ID: ${correlationId}] System Error:`, err);
    }

    return res.status(statusCode).json({
        success: false,
        message: statusCode >= 500 ? 'Internal Server Error' : (err.message || 'An error occurred'),
        correlationId,
        ...(process.env.NODE_ENV === 'development' && {
            stack: err.stack,
        }),
    });
};
