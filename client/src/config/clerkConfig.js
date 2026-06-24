import env from './env';

if (!env.clerkPublishableKey) {
  throw new Error("Missing Clerk Publishable Key (VITE_CLERK_PUBLISHABLE_KEY)");
}

export const clerkConfig = {
  publishableKey: env.clerkPublishableKey,
  afterSignOutUrl: '/'
};

export default clerkConfig;
