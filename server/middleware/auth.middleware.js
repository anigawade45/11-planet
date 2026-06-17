import { ClerkExpressRequireAuth, ClerkExpressWithAuth } from '@clerk/clerk-sdk-node';

/**
 * Middleware to verify Clerk JWT.
 * Clerk signs a JWT for every logged-in user. The server verifies this token using the Clerk SDK.
 * After verification, req.userId is set to the user's Clerk ID (sub claim).
 */
export const requireAuth = (req, res, next) => {
    return ClerkExpressRequireAuth()(req, res, (err) => {
        if (err) {
            // ClerkExpressRequireAuth handles unauthorized requests
            // but if it passes an error, we catch it here.
            return next(err);
        }
        
        // Attach userId to req for convenience in controllers
        if (req.auth && req.auth.userId) {
            req.userId = req.auth.userId;
        }
        
        next();
    });
};

/**
 * Optional: Middleware to attach user info if it exists, but don't block
 */
export const looseAuth = (req, res, next) => {
    return ClerkExpressWithAuth()(req, res, (err) => {
        if (err) {
            return next(err);
        }
        if (req.auth && req.auth.userId) {
            req.userId = req.auth.userId;
        }
        next();
    });
};


