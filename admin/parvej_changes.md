# Parvej's Changes - Admin Panel

### Date: 2026-03-24

**Features Added:**
- **Internships Page Module**: A complete admin dashboard page (`/internships`) listing all opportunities.
- **Advanced Filtering**: Added dynamic `Status` and `Type` dropdown filters with client-side processing.
- **Mock Data Layer**: Implemented centralized dummy dataset (`data/internships.js`) linked natively for reliable UI testing.
- **Advanced Create/Edit Drawer**: Built the `InternshipForm` for internship operations. 
  - *Included specialized inputs*: Multi-tag fields (Requirements, Learnings) and an image Dropzone mechanism for posters.
- **Form Validations**: Built inline validation tracking minimum characters (100) and locked Submit buttons.
- **Architectural Cleanup**: Segmented CSS assets into respective feature scopes (`styles/pages` & `styles/components`).

**Components Used:**
- `DataTable` (Shared structure)
- `ConfirmDialog` (Shared structure for Delete)
- `Sheet` (Drawer UI for Forms)
- `Badge`, `Button`, `Input`, `Select`, `RadioGroup`, `Label` (UI Primitives)
- `useDropzone` (React-dropzone for image uploading)

**created a new data folder**:we can store the .json dummy data their only.

### Date: 2026-03-24 (Courses Module Update)

**Features Added:**
- **Courses Page Module**: Designed `/courses` page supporting complex course structures.
- **Advanced Stepper Form**: Developed a 5-step interactive stepper inside `CourseForm` to seamlessly manage large data inputs.
- **Syllabus Builder**: Highly dynamic UI allowing creation, removal, and reordering of course syllabus weeks, featuring inner array TagInputs.
- **Data Integrity**: Enforced stringent validations per stepper stage (e.g. desc >= 150 chars).
- **Dual Dropzone**: Configured robust Drag & Drop endpoints for both Course Poster Images and Instructor Profile Pictures.
- **Live Theme Compliance**: Ensured entire stepper structure perfectly adapts across both Light & Dark modes, maintaining high contrast text (`text-slate-900 dark:text-slate-50`).

**Components Used:**
- `DataTable` (Extended usage)
- Custom `TagInput`
- Shadcn `Sheet` with Multi-Pane rendering

### Date: 2026-03-25 (Internship Data Model Expansion)

**Features Added:**
- **Richer Internship Schema**: Modified `admin/src/data/internships.js` to mirror complex industry structures combining `role`, `company`, `skills`, and detailed `mentor` objects.
- **Enhanced Internship Form**: Overhauled `InternshipForm.jsx` to process the rich data shape, adding custom `Skills` multi-tag inputs and a dedicated dual Dropzone process to collect `Mentor Profiles`.
- **Dynamic Table Upgrade**: Extended `Internships.jsx` columns to distinctly portray poster images mapped directly alongside mentor assignments to better reflect standard job-boards.

### Date: 2026-03-26 (Form Modals Refactor)

**Visual & Layout Changes:**
- **Centered Wide Modals**: Migrated both `InternshipForm` and `CourseForm` from sidebar Sheets to extensively widened, centered `Dialog` modals (`max-h-[90vh]`, `max-w-4xl` & `max-w-5xl`) providing significantly more breathing room for the multi-step form data.

### Date: 2026-04-04 (Research Module)

**Features Added:**
- **Research Listing Page**: Built `/research` page (`Research.jsx`) incorporating a full Shadcn `DataTable` allowing users to scroll and interact with student research submissions.
- **Advanced Filtering**: Implemented multi-select filters mapped directly to 'Type' (Journals, Publications, DP Reports, etc.) and 'Status'.
- **Detail Drawer Viewer**: Implemented the `ResearchDetailDrawer` right-aligned `Sheet` component to inspect submission metadata.
- **Embedded Document PDF UI**: Bundled an `<iframe>` container directly inside the Drawer to preview documents alongside a manual "Download PDF" fallback button.
- **Feedback & Status Hooks**: Engineered form controls for updating the specific submission's condition in realtime, alongside text feedback blocks for mentors.

### Date: 2026-06-15 (Research Module Form Field Alignments & View-Only Transition)

**Features Added:**
- **Aligned Form Fields**: Redesigned `/research` page to align precisely with the client-side Research Submit Form fields (Student Name, Domain Group, Email Address, Contact Number, and Proposed Topic/Title).
- **Streamlined Research Listing**: Simplified the `DataTable` on `/research` page to show only the necessary columns: Student Name, Domain, Email ID, Contact, and Topic & Title.
- **Action Status & Request Date Columns**: Added **Date of Request** and **Action Status** columns to the list table, sorting submissions to show the latest requests at the top. New requests default to "Not Contacted".
- **Dynamic Date & Action Filters**: Introduced filters to query submissions by Date/Period (All Time, Today, This Week, This Month) and Action Status (All, Not Contacted, Contacted, Discarded).
- **Action Control Buttons & Toast Notifications in Drawer**: Configured **Discard Idea** and **Mark Contacted** action controls in the detail drawer to allow the admin to modify the action status in real-time, triggering success and info toast notifications. All other fields remain read-only.
- **Improved Details View**: Added structured Student Information details section (Full Name, Email, Contact, Domain Badge), Proposed Topic, Idea/Requirement Description, and PDF viewer with download option.

### Date: 2026-06-16 (Research Table Redesign & Separate Details Page)

**Features Added:**
- **Table Data Redesign**: Removed Domain and Email ID from the list table row, reducing columns to Student Name, Topic & Title, Contact, Date of Request, Action Status, and View Details.
- **Scrollable Horizontal Layout**: Configured a scrollable horizontal wrapper (`overflow-x-auto min-w-[900px]`) for the table. This guarantees layout integrity when the sidebar is minimized/toggled and on smaller mobile devices.
- **Separate Full-Size Page (`ResearchDetails`)**: Migrated detail viewing from a right-side drawer to a separate full-size page registered at the path `/research/:id/researchDetails`.
- **Responsive Layout**: Designed a 3-column-wide responsive split view (2 columns for Topic info/PDF Document, 1 column for Student Info/Admin Actions) collapsing cleanly into 1 column on mobile viewports.

### Date: 2026-06-16 (Mobile Optimization & Locked Sidebar in Mobile View)

**Features Added:**
- **Locked Minimized Sidebar on Mobile**: Configured `AdminSidebar.jsx` and `AdminLayout.jsx` to dynamically monitor screen width. On screens < 768px (mobile view), the sidebar is forced to remain collapsed/minimized (80px wide), the text labels are hidden, and the toggle buttons are removed.
- **Table Card List Transformation on Mobile**: In `Research.jsx`, replaced the horizontal scroll table on mobile with a clean, full-screen card list layout. Cards adapt to mobile viewports cleanly, showing Name, Topic, Contact, Request Date, Action Status, and the View Details button without horizontal scroll.

### Date: 2026-06-16 (Desktop Sharp Edges & Larger Mobile Cards Layout)

**Features Added:**
- **Table Card Sharp Corners**: Updated `Research.css` to remove rounded corners (`border-radius: 0px`) from the desktop list table container.
- **Larger Mobile Card Layout**: Enlarged mobile cards by upgrading padding (`p-7`), setting roundness to `rounded-3xl`, increasing font sizes, adding descriptive icons (Phone/Calendar) for details, and enlarging the height of the details button (`h-12`).

### Date: 2026-06-16 (Compact Mobile Cards & Maximized Desktop Width)

**Features Added:**
- **Expanded Mobile Card Width**: Modified `Research.css` to reduce outer padding on mobile devices to `padding: 1rem 0.5rem`, allowing card layouts to stretch horizontally.
- **Compact Mobile Card Layout**: Formatted cards in `Research.jsx` to be clean and compact (using `p-5` padding, `space-y-3` gap, and smaller font hierarchies) to fit more data cleanly.
- **Maximized Desktop Details View**: Removed the `max-w-6xl` limit on the details page `ResearchDetails.jsx` and reduced default padding to `p-4 md:p-6`, enabling the view to span the entire screen width on desktop monitors.

### Date: 2026-06-16 (Backend Database & Server Integration)

**Features Added:**
- **Mongoose Model Update**: Expanded the `ResearchInquiry` schema in `Research.model.js` to include the `contactStatus` field (enum: `'not contacted'`, `'contacted'`, `'discarded'`) defaulting to `'not contacted'`.
- **Backend API Routes & Controllers**: Implemented Express routes and controller handlers in `research.controller.js` and `research.routes.js`:
  - `GET /api/research`: Fetches all submissions from MongoDB sorted by `createdAt` descending.
  - `GET /api/research/:id`: Retrieves details of a specific submission by its `_id`.
  - `PATCH /api/research/:id/status`: Updates the `contactStatus` of a submission.
- **Frontend Real-Time Data Synchronization**: Integrated `adminApi` in both `Research.jsx` and `ResearchDetails.jsx` to fetch real-time data from the MongoDB database, replacing mock data. All status transitions are saved directly to MongoDB.

### Date: 2026-06-16 (Axios Relative Path Correction & Bug Fix)

**Features Added:**
- **Axios Relative Path Correction**: Changed the API relative request endpoints in `Research.jsx` and `ResearchDetails.jsx` from `/api/research` to `/research`. This resolves a 404 lookup bug that appended `/api` twice (resulting in `/api/api/research`), successfully enabling the admin panel to retrieve and display the MongoDB database records.
- **CORS Origin Support**: Configured the backend server CORS policy in `server/index.js` to allow origins `['http://localhost:5173', 'http://localhost:5174']`. This resolves the browser CORS blocking issue that prevented the admin dashboard running on port 5174 from connecting to the server. The admin page can now successfully fetch real-time MongoDB database records.

### Date: 2026-06-17 (Service Inquiries Module)

**Features Added:**
- **Service Inquiries Page**: Created `/service-inquiries` page (`ServiceInquiries.jsx`) to list client service request submissions with columns: Client Name, Service Needed, Contact, Date of Request, Action Status, and Actions (View Details).
- **Responsive Table & Mobile Card List Layout**: Configured a scrollable horizontal table on desktop viewports and transformed it to a stacked, compact full-screen card list layout on mobile viewports.
- **Advanced Filtering**: Added search input to query client requests by name, service, company, or project brief, alongside dropdown selects for period range (All Time, Today, This Week, This Month) and action status (All, Not Contacted, Contacted, Discarded).
- **Separate Details Page (`ServiceInquiryDetails`)**: Developed a separate page `/service-inquiries/:id/details` to display service specs, budget estimates, timeline, client info, and an embedded PDF outline brief viewer.
- **Admin Status Actions**: Configured **Discard Idea** and **Mark Contacted** action buttons to update the status in the MongoDB database, showing success and info toast notifications.
- **Sidebar Integration**: Added a "Service Inquiries" item with a `MessageSquare` icon to the dashboard sidebar.

### Date: 2026-06-19 (Internship Management, File Uploads & Client Filter Fixes)

**Features Added:**
- **Payload Schema Correction**: Resolved "failed to save internship" errors by aligning the form fields in `InternshipForm.jsx` to perfectly match the backend Mongoose model `Internship`: mapping `role` (for title), `domain` (for category), `posterUrl` (for thumbnail), `mentor` (`{ name, title, photoUrl }`), and added the missing `deadline` field.
- **Multer Image Upload Support**: Refactored the form submit handler in `InternshipForm.jsx` to use `FormData` multipart encoding. Enables binary upload of `posterFile` and `mentorPhoto` to Cloudinary.
- **Router Correction**: Switched frontend request paths in `Internships.jsx` and `InternshipForm.jsx` from `/admin/internships` to `/internships` to map requests to the correct backend router that includes file-parsing middleware.
- **Status Persistence**: Enabled active/closed status updating ('Active' and 'Closed' enums) which are successfully written to MongoDB and fetched/displayed on both admin and client websites.
- **Client-Side Filters Fix**: Fixed the client-side filters on the internship listing page. Adjusted the work `type` filtering comparison logic to be case-insensitive, correcting the mismatch where `filter.type` was lowercase (e.g. `'online'`) while the database records were capitalized (e.g. `'Online'`).
- **Dynamic Filter Dropdowns**: Modified `FilterBar.jsx` to accept the fetched internships list and dynamically extract unique domains and durations directly from the database entries, eliminating mismatches between admin-configured custom domains/durations and the client filters.





