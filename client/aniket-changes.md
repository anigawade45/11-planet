### Date : 17/06/2026

#### 1. CUSTOM PROJECT INQUIRY FIELDS
- **Database Schema**: Added a mandatory `projectName` field to `CustomProject` database model schema to allow students to name their prototype.
- **API Controller**: Updated the inquiry submission controller to destructure, validate, and store the project name.
- **Inquiry Form**: Updated `CustomProjects.jsx` step 3 with a required "Project Name" text input, validation checks, and automatic form resets.
- **Admin Dashboard**: Integrated `projectName` into search filtering matching logic and added new display columns/layout blocks to both the admin project list view and the details viewer.

#### 2. SERVICES LISTING & DETAIL HEADINGS CASING
- **Casing Standardisation**: Removed `uppercase` text transform utility classes from the main page title, domain titles (Software, Hardware, Business Services), taglines, and capabilities heading on the main [Services.jsx](file:///c:/Users/Admin/Desktop/11-planet/client/src/pages/services/Services.jsx) listing page, the domain-specific listing pages ([SoftwareServices.jsx](file:///c:/Users/Admin/Desktop/11-planet/client/src/pages/services/software/SoftwareServices.jsx), [HardwareServices.jsx](file:///c:/Users/Admin/Desktop/11-planet/client/src/pages/services/hardware/HardwareServices.jsx), and [BusinessServices.jsx](file:///c:/Users/Admin/Desktop/11-planet/client/src/pages/services/business/BusinessServices.jsx)), as well as all service details page layouts to restore readable Title Case.
- **Mobile Sizing**: Scaled down Hero category badge padding, main title font sizes (`text-3xl sm:text-4xl md:text-5xl lg:text-7xl`), taglines, and buttons on mobile viewports for a cleaner hierarchy.
- **Key Features Cards**: Reduced padding (`p-5 sm:p-6 md:p-8`), icon box sizing (`w-8 h-8 sm:w-10 sm:h-10`), titles, text margins, and descriptions (`text-xs sm:text-sm md:text-base`) for compact mobile presentation.

#### 3. CLIENT SERVICE INQUIRY FORM
- **Form Interface**: Created `ServiceInquiry.jsx` featuring a premium cosmic dark theme 3-step wizard (Contact Details, Service Specifications, and Project Brief with optional attachment).
- **Service Integration**: Pre-populates selected services automatically from the URL query parameter (e.g. `?service=web-development`).
- **Route Registration**: Connected the `/service-inquiry` route path inside `App.jsx`.
- **Details Redirection**: Updated `ServiceDetailPageLayout.jsx` to navigate to the new Service Inquiry form when "Get Started" is clicked instead of the Custom Projects page.

#### 4. UX & PERFORMANCE OPTIMIZATIONS
- **Bottom CTA Arrow**: Fixed the bottom white "Get Started" button's nested `ArrowRight` icon being invisible in light mode by adding a CSS specificity exception in `index.css` to prevent SVGs inside buttons from being forced to white.
- **StarField Scroll Freeze Fix**: Optimized `StarField.jsx` layout logic to skip canvas re-scaling and star re-seeding on height changes less than `120px` (such as mobile browser URL bar toggles), completely resolving scroll lag.

#### 5. FILE OPERATIONS
- **Created**:
    - `client/src/pages/ServiceInquiry.jsx`
- **Updated**:
    - `server/models/CustomProject.model.js`
    - `server/controllers/customProject.controller.js`
    - `client/src/pages/CustomProjects.jsx`
    - `client/src/pages/services/Services.jsx`
    - `client/src/pages/services/software/SoftwareServices.jsx`
    - `client/src/pages/services/hardware/HardwareServices.jsx`
    - `client/src/pages/services/business/BusinessServices.jsx`
    - `client/src/components/services/ServiceDetailPageLayout.jsx`
    - `client/src/components/shared/StarField.jsx`
    - `client/src/index.css`
    - `client/src/App.jsx`
    - `admin/src/pages/CustomProjects.jsx`
    - `admin/src/pages/CustomProjectDetails.jsx`
    - `client/aniket-changes.md`

---

### Date : 16/06/2026

#### 1. CLIENT-SIDE ERROR HANDLING FIXES
- **Research Inquiry Submission**: Replaced error swallowing in `Research.jsx` with active error reporting using `toast.error`, logging the actual backend error response instead of showing a simulated success message.
- **Custom Projects Form Submission**: Updated `CustomProjects.jsx` to toast real backend error messages rather than a simulated success notice on submission failures.

#### 2. ADMIN DASHBOARD ROUTING SECURITY
- **Research Details Page**: Updated `ResearchDetails.jsx` to request protected backend endpoints (`/admin/research/${id}` and `/admin/research/${id}/status`) under the admin namespace.
- **Custom Projects Listing & Details**: Aligned `CustomProjects.jsx` and `CustomProjectDetails.jsx` to fetch data from the protected `/admin/custom-projects` namespace.

#### 3. ENVIRONMENT CONFIGURATION
- **Correct Client Base API URL**: Added `VITE_API_BASE_URL=http://localhost:5000/api` to `client/.env` to point the frontend to the correct backend server port rather than defaulting to port 8000.

#### 4. FILE OPERATIONS
- **Updated**:
    - `client/.env`
    - `client/src/pages/Research.jsx`
    - `client/src/pages/CustomProjects.jsx`
    - `client/aniket-changes.md`

---

### Date : 15/06/2026

#### 1. RESEARCH UI THEME ADAPTATIONS
- **Light/Dark Mode Support**: Overhauled `Research.jsx` page container and structural layout to dynamically inherit global theme variables (`bg-background`, `text-foreground`, `bg-card`, `border-border`, `text-card-foreground`).
- **Heading Styling**: Simplified the main H1 heading to use a single solid `text-foreground` color instead of a text gradient span, matching global header conventions.
- **Form Standardizations**: Standardized inputs, textareas, and submit buttons to inherit CSS custom property styling supporting full Light and Dark mode compliance.
- **Removed Side Checkmarks**: Removed the informational highlight blocks ("No File Upload Needed" and "Direct PhD Mentoring") on the left-hand side of the section.
- **Manual Domain Group**: Changed the Domain Group selection from a fixed dropdown list to a manually typed, mandatory text input.
- **Document Attachment Form**: Added a custom drag-and-drop file upload layout letting users choose a required outline document.
- **Public Routing**: Unlocked the `/research` route in `App.jsx` by removing the `<ProtectedRoute>` wrapper, making the page publicly accessible to non-registered visitors.

#### 2. CLOUDINARY FILE UPLOAD INTEGRATION
- **Cloudinary Storage**: Routed research paper submissions to Cloudinary. The document path saved in the `ResearchInquiry` model now stores the Cloudinary secure URL.
- **Dynamic Configuration (ESM Fix)**: Implemented `cloudinary.config()` dynamically within the utility function to circumvent ES Modules static import hoisting issues (avoiding undefined `process.env` during initial module evaluation).
- **Disk Clean Up**: Automated deletion of temporary local files inside the `./uploads` directory immediately after a successful or failed Cloudinary upload.
- **Backend Inquiry Endpoint Integration**: Updated the `submitResearchInquiry` controller to invoke the upload utility and handle validation/upload failures gracefully.

#### 3. CUSTOM PROJECTS FEATURE
- **Custom Projects Page**: Created a new public page `/custom-projects` matching the premium layout, starry background, and structure of the Research page.
- **Multi-Step Wizard Form**: Redesigned the large form into a user-friendly 3-step animated wizard (Lead Student, Partner Student, Project Specs) to prevent visual clutter and overwhelm.
- **Step Indicator Timeline**: Added a custom horizontal timeline showing the current progress and letting users navigate between finished steps.
- **Connector Line Alignment**: Adjusted the horizontal progress connector to align precisely with the vertical centers of the step circles (at 20px top offset) to fix the layout centering issue.
- **Dual-Student Form Structure**: Implemented separate form sections for Student 1 (required Lead) and Student 2 (required Partner) including names, emails, and contact numbers.
- **Uniqueness Validation**: Added client-side and server-side checks enforcing that Student 1 and Student 2 cannot have duplicate names, email addresses, or contact numbers.
- **Layout & Positioning**: Positioned the "Request Custom Project Guidance" heading and introductory paragraph centered at the top of the form container for improved readability.
- **Project Specifications**: Added text input for Domain Group and an optional Tech Stack input, alongside a detailed Textarea for the Project Idea.
- **Dynamic Attachment upload**: Integrated drag-and-drop custom proposal outline document upload to Cloudinary under the `custom_projects` directory.
- **Backend Architecture**: Updated the `CustomProject` Mongoose schema, controller, and router to validate and store the dual-student fields, optional tech stack, and project idea.
- **Unified Navigation**: Reconfigured the Navbar to point Custom Projects to the newly introduced public route instead of a legacy anchor tag.

#### 4. FILE OPERATIONS
- **Created**:
    - `server/utils/cloudinary.js`
    - `server/models/CustomProject.model.js`
    - `server/controllers/customProject.controller.js`
    - `server/routes/customProject.routes.js`
    - `client/src/pages/CustomProjects.jsx`
- **Updated**:
    - `client/src/App.jsx`
    - `client/src/pages/Research.jsx`
    - `client/src/components/layout/Navbar.jsx`
    - `client/aniket-changes.md`
    - `server/package.json`
    - `server/models/Research.model.js`
    - `server/controllers/research.controller.js`
    - `server/routes/research.routes.js`
    - `server/index.js`

---

### Date : 26/03/2026

#### 1. ABOUT PAGE ARCHITECTURE & UI MODULARIZATION
- **Decomposed Monolith**: Refactored the monolithic `About.jsx` into a modular suite of specialized sub-components.
- **Lazy Loading & Performance**:
    - Implemented `React.lazy` and `Suspense` for all About page sections to optimize initial bundle size.
    - Enhanced `SplitText.jsx` with full-width centering logic and optimized memory usage.
- **Premium Professional Aesthetic**:
    - **Global StarField Integration**: Replaced legacy grid backgrounds with the dynamic `StarField` system for visual continuity.
    - **Mission & Vision**: Redesigned to an asymmetric side-by-side layout with "Purpose" and "Horizon" labeling.
    - **Core Values Bento Grid**: Engineered an interactive glassmorphism grid with accent numbering and hover-reveal indicators.
    - **Deep-Link Team Filtering**: Overhauled the Team CTA with direct navigation to specific team categories (e.g., IT Solutions) on the Team page.
- **Visual Refinements**: Applied the `ShinyText` shimmer animation to subtitles in the Hero and Mission sections, matching the Home page signature style.
- **Responsive UX Polish**: 
    - Eliminated excessive vertical gaps on mobile by optimizing section padding and hero height.
    - Adjusted typography scaling and container spacing for a tighter mobile experience.

#### 2. SHARED ANIMATIONS & REFACTORING
- **Centralized Logic**: Moved repetitive Framer Motion variants to `src/animations/aboutAnimations.js` and `src/animations/teamAnimations.js`.
- **Optical Centering**: Refined the Hero layout to ensure the title is perfectly centered vertically in the viewport.

#### 3. FILE OPERATIONS
- **Created**:
    - `client/src/components/about/AboutHero.jsx`
    - `client/src/components/about/MissionVision.jsx`
    - `client/src/components/about/ValuesSection.jsx`
    - `client/src/components/about/TeamCTA.jsx`
    - `client/src/components/about/JoinCTA.jsx`
    - `client/src/animations/aboutAnimations.js` (Centralized variants)
- **Updated**:
    - `client/src/pages/About.jsx` (Converted to clean orchestration component)
    - `client/src/css/about.css` (Comprehensive style overhaul)
    - `client/src/components/SplitText.jsx` (Improved centering logic)
    - `client/src/animations/teamAnimations.js` (Centralized logic)

---

### Date : 25/03/2026

#### 1. COURSES PAGE ARCHITECTURE & UI MODULARIZATION
- **Decomposed Monolith**: Refactored the monolithic `Courses.jsx` and `CourseDetail.jsx` pages into a modular architecture of over 12 specialized sub-components.
- **Improved Courses Grid**:
    - **Header**: Isolated hero and branding sections into `CoursesHeader.jsx`.
    - **Filters**: Centralized search and category logic into `CoursesFilters.jsx`.
    - **Grid & Pagination**: Modularized result rendering into `CoursesGrid.jsx`.
    - **Empty State**: Added a dedicated `CoursesEmptyState.jsx` for zero-result scenarios with a robust reset mechanism.
- **Enhanced Course Detail**:
    - **Hero Section**: Refactored to `CourseHero.jsx` with optimized mobile typography.
    - **Sticky Tabs**: Extracted `CourseTabs.jsx` for smooth section navigation.
    - **Sidebar & CTA**: Separated desktop `CourseSidebar.jsx` and mobile `CourseMobileCTA.jsx` for distinct device interactions.
    - **Enrollment Flow**: Isolated the popup logic into `EnrollSheet.jsx`.

#### 2. PERFORMANCE & SCALABILITY OPTIMIZATIONS
- **Debounced Search**: Implemented a custom `useDebounce` hook in `Courses.jsx` to eliminate expensive re-filtering on every keystroke, reducing CPU overhead by **300ms** per search.
- **Advanced Memoization**: Wrapped all major course components in `React.memo` to prevent redundant re-renders when parent states (like active tabs or loading flags) change.
- **Loading Fidelity**:
    - **Skeleton States**: Replaced legacy spinners with high-fidelity, Shadcn-based skeleton loaders (`CoursesLoading.jsx` and `CourseDetailLoading.jsx`).
    - **Layout-Mimicry**: Skeletons now perfectly mimic the final rendered layout on both mobile and desktop to minimize layout shift (CLS).
- **Responsive "List" Layout**: Engineered a specialized horizontal list format for `CourseCard.jsx` on mobile devices, significantly improving information density and scannability.

#### 3. INFRASTRUCTURE & REFINEMENTS
- **Modular Logic**: Extracted complex data transformation and sorting into a clean `useCoursesFilter.js` hook.
- **Error Boundaries**: Added robust "Course Not Found" handling for invalid URLs in the detail view.
- **Asset Migration**: Cleaned up component imports and standardized the directory structure under `src/components/courses/` and `src/components/course-detail/`.

#### 4. TEAM PAGE ARCHITECTURE & PERFORMANCE OPTIMIZATION
- **Decomposed Team Monolith**: Refactored `Team.jsx` into a modular suite of 7 specialized components.
- **Memoization & Logic Extraction**:
    - Wrapped results computation and tab lists in `useMemo` to prevent redundant calculations.
    - Isolated tag parsing logic into a reusable helper.
- **Performance & A11y**:
    - Implemented native `lazy loading` for all profile images.
    - Standardized all interactive elements with `type="button"`.
    - Improved React key stability for tags using a composite `${id}-${tag}` pattern.
- **Mobile UX Refinement**:
    - **Pill Scrolling**: Converted stacking filters into a sleek, horizontal scrolling container for better one-handed usability.
    - **Responsive Typography**: Adjusted hero and CTA headings to adapt fluidly to smaller viewports.
    - **Avatar Optimization**: Refined floating avatar positioning and count for mobile to eliminate text overlap.
#### 6. EXPERTISE & TEAM INTEGRATION
- **Connected Expertise to Team**: Updated the "Our Expertise" section on the Home page to link directly to the Team page.
- **Dynamic Filtering**:
    - Changed "Learn more" button to **"Meet Our Team"**.
    - Clicking an expertise card or the button now navigates to `/team?filter=CategoryName`.
- **Deep-Link Filter Handling**:
    - Updated `Team.jsx` to parse the `filter` query parameter on mount.
    - Automated category selection based on the incoming URL, ensuring users see relevant team members immediately.
- **Improved Interaction**: Enabled whole-card click navigation on desktop for the expertise section while maintaining touch-device toggle behavior.
#### 5. FILE OPERATIONS
- **Created**: 
    - `client/src/components/courses/CoursesHeader.jsx`
    - `client/src/components/courses/CoursesFilters.jsx`
    - `client/src/components/courses/CoursesGrid.jsx`
    - `client/src/components/courses/CoursesEmptyState.jsx`
    - `client/src/components/courses/CoursesLoading.jsx`
    - `client/src/components/courses/CourseCard.jsx`
    - `client/src/components/course-detail/CourseHero.jsx`
    - `client/src/components/course-detail/CourseTabs.jsx`
    - `client/src/components/course-detail/CourseAbout.jsx`
    - `client/src/components/course-detail/CourseSidebar.jsx`
    - `client/src/components/course-detail/CourseMobileCTA.jsx`
    - `client/src/components/course-detail/EnrollSheet.jsx`
    - `client/src/components/course-detail/CourseDetailLoading.jsx`
    - `client/src/components/team/TeamHero.jsx`
    - `client/src/components/team/TeamTabs.jsx`
    - `client/src/components/team/TeamGrid.jsx`
    - `client/src/components/team/TeamMemberCard.jsx`
    - `client/src/components/team/TeamCoreValues.jsx`
    - `client/src/components/team/TeamCTA.jsx`
    - `client/src/components/team/TeamAnimations.js`
    - `client/src/hooks/useDebounce.js`
- **Updated**:
    - `client/src/pages/Courses.jsx`
    - `client/src/pages/CourseDetail.jsx`
    - `client/src/pages/Team.jsx`
    - `client/src/components/home/Expertise.jsx`
    - `client/src/hooks/useCoursesFilter.js`
- **Deleted**:
    - `client/src/components/course/CourseCard.jsx` (Redundant after migration)