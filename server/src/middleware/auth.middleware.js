import { ClerkExpressRequireAuth, ClerkExpressWithAuth } from '@clerk/clerk-sdk-node';

/**
 * requireAuth — verifies Clerk JWT; blocks if not authenticated.
 * Attaches req.userId (Clerk user ID) on success.
 */
export const requireAuth = (req, res, next) => {
    return ClerkExpressRequireAuth()(req, res, (err) => {
        if (err) return next(err);
        if (req.auth && req.auth.userId) {
            req.userId = req.auth.userId;
        }
        next();
    });
};

/**
 * looseAuth — attaches user info if present, but never blocks the request.
 * Used for public routes that optionally track the logged-in user.
 */
export const looseAuth = (req, res, next) => {
    return ClerkExpressWithAuth()(req, res, (err) => {
        if (err) return next(err);
        if (req.auth && req.auth.userId) {
            req.userId = req.auth.userId;
        }
        next();
    });
};
