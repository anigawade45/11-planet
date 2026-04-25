### Date : 25/04/2026

#### 1. AUTHENTICATION & CLERK INTEGRATION
- **Clerk Backend Integration**: Established a robust Node.js/Express backend that leverages Clerk for authentication while maintaining a secondary profile store in MongoDB.
- **JWT Verification Middleware**: Implemented `auth.middleware.js` using the Clerk SDK to verify session tokens and automatically attach `req.userId` (from the `sub` claim) to all protected requests.
- **Admin Authorization**: Implemented `admin.middleware.js` to restrict access to sensitive administrative endpoints based on the `admin` role stored in MongoDB.

#### 2. USER PROFILE ARCHITECTURE
- **Extended User Model**: Designed a specialized `User` model in MongoDB to store metadata that Clerk cannot hold, such as `contactNo`, `profession`, `degreeLevel`, `stream`, and `researchDomain`.
- **Lean Profile Strategy**: Optimized the schema to store *only* extended profile data, reducing redundancy by relying on Clerk as the source of truth for core identity (email, names, passwords).

#### 3. API ENDPOINT REFINEMENT
- **Modular Routes**: Reorganized user-related logic under a clean `/api/users` mounting point.
- **Profile Lifecycle Endpoints**:
    - **POST /api/users/profile**: Engineered a "Step 2" signup endpoint to persist extended profile data immediately after Clerk registration.
    - **GET /api/users/me**: Implemented a retrieval endpoint for the current authenticated user's profile.
    - **PATCH /api/users/me**: Added support for partial profile updates with automatic validation.

#### 4. INFRASTRUCTURE & UTILITIES
- **Global Error Handling**: Standardized API responses with a centralized error middleware in `index.js`, ensuring all failures (including unhandled ones) return clean, consistent JSON objects.
- **Custom Utilities**:
    - **ApiError Class**: Created a specialized error class for status-code-aware error propagation and consistent error reporting.
    - **asyncHandler**: Implemented a wrapper for asynchronous controllers to eliminate repetitive try-catch blocks and ensure proper error bubbling to the global handler.
- **Environment Configuration**: Refined `.env.example` with placeholders for MongoDB, Clerk, and Cloudinary to ensure seamless team onboarding.

#### 5. FILE OPERATIONS
- **Created**:
    - `server/models/User.model.js`
    - `server/middleware/auth.middleware.js`
    - `server/middleware/admin.middleware.js`
    - `server/controllers/user.controller.js`
    - `server/routes/user.routes.js`
    - `server/utils/ApiError.js`
    - `server/utils/asyncHandler.js`
    - `server/aniket-changes.md`
- **Updated**:
    - `server/index.js` (Route registration & Error Handler)
    - `server/.env.example` (Configuration placeholders)
