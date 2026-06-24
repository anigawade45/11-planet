import { toast } from 'sonner';
import { ApiError } from './ApiError';

/**
 * Standardized API error parser and notifier
 * @param {Error} error - The caught exception/error object
 * @returns {ApiError} The standardized ApiError object
 */
export const handleApiError = (error) => {
  let message = 'An unexpected error occurred. Please try again.';
  let statusCode = 500;
  let data = null;

  if (error.response) {
    // Server responded with non-2xx status
    data = error.response.data;
    statusCode = error.response.status;
    message = data?.message || `Request failed with status code ${statusCode}`;
  } else if (error.request) {
    // Request was made but no response received
    message = 'No response received from the server. Check your network connection.';
    statusCode = 503;
  } else {
    // Something went wrong setting up the request
    message = error.message;
  }

  // Log in development
  if (import.meta.env.DEV) {
    console.error('[API Error Details]:', { statusCode, message, data, original: error });
  }

  // Standard toast alerts
  toast.error(message);

  return new ApiError(message, statusCode, data);
};

export default handleApiError;
