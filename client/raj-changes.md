### RAJ BRANCH - PROJECT ENHANCEMENTS SUMMARY

---

### **Date : 20/06/2026**

#### 1. COURSES MODULE OVERHAUL
**Database Schema Restructuring**
- **Objectives Array**: Dropped the single string `tagline` field in favor of an `objectives` array to support multiple course objectives.
- **Syllabus Hierarchy**: Replaced the legacy `week` & `topics` structure with a more robust `order`, `title`, and `subtopics` (array of strings) hierarchy.
- **Advanced Pricing**: Added `basePrice` and `discountedPrice` fields to replace the single `price` field, aligning the course pricing model with student projects.
- **Data Integrity**: Executed a Node script to delete all legacy course entries to ensure strict adherence to the new schema.

**Course Form Redesign (`CourseForm.jsx`)**
- **Dynamic Objectives Input**: Replaced the single "objective" text box with a `TagInput` interface, allowing admins to add multiple objectives dynamically.
- **Granular Syllabus Builder**: Completely refactored the subtopic entry system; replaced the generic tag input with a dedicated "Add Subtopic" button that generates individual, manageable text input fields for each subtopic.
- **Pricing Configuration Engine**: Integrated the advanced pricing UI featuring a Base Price input, a Discount configuration tool (Flat/Percent Off), and real-time calculation of the final price.

**Admin UI Enhancements (`Courses.jsx`)**
- **Action Clarity**: Updated the Course "Preview" button icon to a `BookOpen` icon, clearly distinguishing it from the `Eye`/`EyeOff` Publish toggle.
- **Pricing Display**: Updated the desktop Data Table and mobile Card Views to prominently show the `discountedPrice` with the `basePrice` neatly crossed out alongside it when discounts are active.

**Course Preview Polish (`CoursePreview.jsx`)**
- **Objectives Layout**: Rendered the new `objectives` array as a clean, bulleted list exactly matching the "What You'll Learn" section.
- **Responsive Descriptions**: Fixed horizontal scrolling bugs in the course description container by applying proper text-wrapping utilities (`whitespace-pre-wrap break-words`).
- **Discount Presentation**: Implemented the dual-pricing display (discounted price + strikethrough base price) within the preview modal.

---

### **Date : 17/06/2026**

#### 1. NEW FEATURES
**Custom Projects Page (Admin)**
- **Full-Stack Implementation**: Created `CustomProjects.jsx` admin page with backend controller, model (`CustomProject.model.js`), and routes (`/admin/custom-projects`).
- **Dual Layout**: Premium glassmorphic table view on desktop + responsive 2-column card grid on mobile.
- **Detail Drawer**: Slide-out drawer with full project details and status management (Pending / Contacted / Discarded).

**Student Projects Page (Admin)**
- **New Module**: Created `Projects.jsx` with `StudentProject` backend model, controller, and API routes.
- **Sliding Filter Drawer**: Collapsible category/subcategory drill-down filter panel with animated transitions.
- **Project Cards**: Rich card design with poster images, pricing (base + document add-on), domain badges, and tag chips.
- **Responsive Grid**: 3-column layout when filters hidden, 2-column when open; 2-column on mobile.

#### 2. ADMIN DASHBOARD OVERHAUL
- **Removed Static/Fake Data**: Eliminated hardcoded chart data (Recharts AreaChart, PieChart) and static activity feed ("Atharva P.", "System backup complete") that served no real purpose.
- **Dynamic Widgets**: Replaced with live "New Initiates" (recent registered users) and "Latest Deployments" (recent projects) widgets pulling real data from the API.
- **Stats Grid**: Changed from single-column on mobile to `grid-cols-2` for compact, premium stat cards.
- **Heading Consistency**: Unified dashboard heading style to match all other admin pages (`text-3xl font-bold tracking-tight`).

#### 3. MOBILE RESPONSIVE CARD VIEWS
- **Users Page**: Added 2-column mobile card grid with avatar initials, profession badge, status badge, and "Manage" CTA.
- **Internships Page**: Desktop table hidden on mobile; replaced with 2-column cards showing poster, role, company, domain/type badges, and edit/delete actions.
- **Courses Page**: Same dual-layout pattern — desktop table + mobile 2-column cards with poster, title, level badge, price, enrollment count.
- **Research Page**: Optimized existing mobile cards — reduced padding, replaced `truncate` with `break-words`, scaled fonts for 2-column fit.
- **Custom Projects Page**: Cards show student name, status badge, domain, project idea preview, contact info, and date.
- **Text Overflow Fixes**: Replaced aggressive `truncate` / `line-clamp` with `break-words` and `break-all` across all card views so names, emails, and phone numbers display fully.

#### 4. SETTINGS PAGE REVAMP
- **Content Management Hub**: Transformed from a generic placeholder into a functional "Content & Settings" control panel.
- **Website Module Cards**: Added management cards for Testimonials, Insta Updates, Hero Banners, and Contact Info — reflecting actual client-side sections the admin needs to control.
- **Platform Status Widget**: Live API/Database connection status indicator with "Run Diagnostics" action.
- **Security & Alerts**: Redesigned Security card with visual strength meter; Alert Preferences card for notification configuration.

#### 5. LAYOUT & NAVIGATION
- **Admin Footer**: Added a global footer to `AdminLayout.jsx` with copyright, Privacy Policy, System Logs, and Support Center links — visible across all admin pages.
- **Sidebar Navigation**: Added "Student Projects" and "Custom Projects" entries to `AdminSidebar.jsx`.
- **Topbar Breadcrumb**: Fixed dynamic breadcrumb to update per-page instead of always showing "Dashboard".

#### 6. BACKEND CHANGES
- **New Routes**: `studentProject.routes.js`, custom project admin routes in `admin.routes.js`.
- **New Controllers**: `studentProject.controller.js`, custom project methods in `admin.controller.js`.
- **New Model**: `StudentProject.model.js` with category/subcategory/pricing/document schema.

#### 7. MODIFIED FILES
- `admin/src/App.jsx` — Added routes for Projects & Custom Projects
- `admin/src/components/layout/AdminLayout.jsx` — Added global footer
- `admin/src/components/layout/AdminSidebar.jsx` — Added new nav items
- `admin/src/components/layout/AdminTopbar.jsx` — Fixed breadcrumb
- `admin/src/pages/Dashboard.jsx` — Complete overhaul
- `admin/src/pages/Users.jsx` — Mobile card grid
- `admin/src/pages/Internships.jsx` — Mobile card grid
- `admin/src/pages/Courses.jsx` — Mobile card grid
- `admin/src/pages/Research.jsx` — Mobile card optimization
- `admin/src/pages/CustomProjects.jsx` — New page + mobile cards
- `admin/src/pages/Settings.jsx` — Full revamp
- `admin/src/styles/index.css` — New utility classes
- `server/controllers/admin.controller.js` — Custom project endpoints
- `server/index.js` — New route mounts
- `server/routes/admin.routes.js` — Custom project routes

#### 8. ADDED FILES
- `admin/src/pages/Projects.jsx`
- `admin/src/components/projects/ProjectForm.jsx`
- `server/controllers/studentProject.controller.js`
- `server/models/StudentProject.model.js`
- `server/routes/studentProject.routes.js`

---

### **Date : 18/02/2026**

#### 1. COMPONENT UPDATES
**Testimonials Section**
- **Layout Stabilization**: Fixed an issue where cards moved out of their horizontal track on hover.
- **Continuous Scroll**: Refined Swiper linear continuous scroll for a smoother, premium feel.
- **Card Sizing**: Standardized card dimensions (`420px x 300px`) for consistent display across all slides.

**InstaUpdates Section**
- **Compact Cards**: Reduced card dimensions and gap between items for a denser, more modern look.
- **Interaction Refinement**: Optimized `framer-motion` loop points and drag constraints to match the new item sizes.
- **Visual Polish**: Scaled 3D effects and hover glow animations for the smaller card format.

---

### **Date : 17/02/2026**

#### 1. COMPONENT UPDATES
**WhyChooseUs Section**
- **Desktop Refinement**: Significantly reduced card sizes (min-height `320px` -> `260px`, padding `p-10` -> `p-8`) for a cleaner, more proportional look on high-res screens.
- **Ultra-Compact Mobile Layout**: Implemented a **2-column grid** on mobile, significantly reducing font sizes, paddings, and card heights to minimize vertical scrolling.
- **Static Grid Layout**: Refactored from a scroll-stack to a stable 2nd column response for better usability.
- **Heading Optimization**: Refined heading colors and animations to match Hero section (All white in dark mode).
- **Premium Hover Effect**: Implemented a GSAP-style "reveal-fill" circle expansion hover effect on feature cards.
- **Light Mode Refinement**: Feature cards in light mode now default to the premium gradient with white text.
- **Border Refinement**: Implemented **permanent 2px borders** (`border-primary/60`) for better definition.

#### 2. ADDED FILES
- `client/src/css/why-choose-us.css`: Premium animations and responsive styles for the section.

---

### **Date : 16/02/2026**

#### 1. INITIAL INTEGRATION
**WhyChooseUs Section**
- **ScrollStack Integration**: Initial implementation of the stacking card effect.
- **Content**: Added 6 key features with descriptions and icons.
- **Theme Support**: Initial implementation of semantic CSS variables for Light/Dark mode.

#### 2. ADDED FILES
- `raj-changes.md`: Changelog file to track daily progress.
- `client/src/components/ScrollStack.jsx`: Added via ReactBits/npx for future advanced scroll effects.

#### 3. PACKAGE UPDATES
- **lenis**: Added to support smooth scrolling physics.

---
