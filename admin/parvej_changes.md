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
