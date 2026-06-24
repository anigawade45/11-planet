/**
 * Custom error class for API errors
 */
export class ApiError extends Error {
  /**
   * @param {string} message - User-friendly message
   * @param {number} statusCode - HTTP status code
   * @param {any} [data] - Optional response payload
   */
  constructor(message, statusCode, data = null) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.data = data;
    
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ApiError);
    }
  }
}

export default ApiError;
