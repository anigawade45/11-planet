/**
 * Validates that all required environment variables are defined.
 * Throws an error and exits the process if any are missing.
 */
const requiredEnvVars = [
    'MONGODB_URI',
    'CLERK_SECRET_KEY',
    'CLERK_PUBLISHABLE_KEY',
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
    'JWT_SECRET',
    'ADMIN_DEFAULT_EMAIL',
    'ADMIN_DEFAULT_PASSWORD'
];

export const validateEnv = () => {
    const missing = requiredEnvVars.filter(varName => !process.env[varName]);
    if (missing.length > 0) {
        console.error('========================================================================');
        console.error('❌ CRITICAL ERROR: Missing required environment variables:');
        missing.forEach(v => console.error(`   - ${v}`));
        console.error('========================================================================');
        process.exit(1);
    }
};
