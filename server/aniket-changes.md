### Date : 17/06/2026

#### 1. SERVICE INQUIRIES DATABASE & CONTROLLERS
- **Database Model**: Created `ServiceInquiry.model.js` schema containing client credentials, company names, budget/timeline selections, project briefs, and reference document URLs.
- **Inquiry Submission & Admin APIs**: Developed `serviceInquiry.controller.js` to process public inquiries with optional Cloudinary document attachments, alongside admin endpoints for fetching lists, fetching detail documents, and updating inquiry action statuses.
- **Express Routes**: Registered new routes `/api/service-inquiries` in `index.js` and registered the protected admin queries inside `admin.routes.js`.

#### 2. FILE OPERATIONS
- **Created**:
    - `server/models/ServiceInquiry.model.js`
    - `server/controllers/serviceInquiry.controller.js`
    - `server/routes/serviceInquiry.routes.js`
- **Updated**:
    - `server/index.js`
    - `server/routes/admin.routes.js`
    - `server/aniket-changes.md`

---

### Date : 16/06/2026

#### 1. BACKEND ROUTING HARDENING & CONTROLLER ISOLATION
- **Admin Routing Protection**: Mounted research inquiry details (`GET /research/:id`) and status update (`PATCH /research/:id/status`), along with custom projects retrieval and status endpoints under `admin.routes.js`, guarding them with the `verifyAdmin` JWT authentication middleware.
- **Removed Exposed Public Endpoints**: Cleaned up `research.routes.js` and `customProject.routes.js` to remove public GET and PATCH controllers, preventing unauthenticated access to user details and status modifications.

#### 2. OPTIONAL USER IDENTITIES (CLERK INTEGRATION)
- **Loose Clerk Authentication**: Updated the `looseAuth` middleware inside `auth.middleware.js` to utilize Clerk's optional authentication check (`ClerkExpressWithAuth()`). This parses and extracts `req.userId` for authenticated users during public inquiry submissions while allowing non-registered guest users to submit requests without being rejected.

#### 3. ENVIRONMENT CONFIGURATION
- **Missing JWT Secret Key**: Added `JWT_SECRET` in `server/.env` to prevent administrative token generation and authorization check crashes.

#### 4. FILE OPERATIONS
- **Updated**:
    - `server/.env`
    - `server/middleware/auth.middleware.js`
    - `server/routes/admin.routes.js`
    - `server/routes/research.routes.js`
    - `server/routes/customProject.routes.js`
    - `server/aniket-changes.md`

---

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
