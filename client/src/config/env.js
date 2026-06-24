/**
 * Centralized environment variable configs
 */
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  clerkPublishableKey: import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
  mode: import.meta.env.MODE || 'development',
  isDev: import.meta.env.DEV || false,
  isProd: import.meta.env.PROD || false
};

export default env;
