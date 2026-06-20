### **Date : 19/06/2026**
- Course component and its details page updated with dynamic data fetching, instead dummy data.
- View details page updated

### **Date : 18/06/2026**
- Updated StudentProjects component to fetch projects from the API with filtering options for category, subcategory, and search.
- Introduced StudentProjectFilterBar component for better filter management.
- Enhanced StudentProjectCard component for improved UI and UX.
- Added loading state and handling for no matching projects.
- Updated server-side logic to support filtering and searching of projects.
- Created new route for fetching a single project by ID.

### **Date : 17/06/2026**
enhance student projects functionality with dynamic routing and API integration



### **Date : 15/06/2026**
#### 1. MiniProject Implementation
- **Created using dummy data of mini projects for now, with images and other details,
also added filter bars, to search for specific projects based on different filters.


### **Date : 04/04/2026**

#### 1. INTERNSHIP FILTER EVOLUTION
- **Unified Hamburger Toggle**: Replaced the previous desktop toggle with a high-visibility, persistent **Three-dash (hamburger)** menu at the top-left of the discovery section. This unifies the trigger experience across all device sizes.
- **Dynamic Content Compacting**: 
    - Refined the desktop layout so that opening the filter bar **compacts the internship cards** instead of overlaying them. 
    - Implemented smooth Framer Motion width transitions (0 to 360px) to provide a fluid, premium layout shift.
- **Mobile Width Optimization**: Adjusted the mobile filter drawer width to **75% (max 300px)**, ensuring it doesn't overwhelm the screen and allows a clear view of the underlying content.
- **No-Blur Clarity**: Completely removed backdrop blur effects as requested, ensuring the internship cards in the background remain sharp and visible while filtering.
- **Full-Height Sidebar**: Optimized the filter sidebar to occupy the full viewport height with a dedicated scroll area, preventing layout breaks on smaller desktop screens.
- **Automatic Adjustments**: Ensured that applying filters (Domain, Type, Stipend, etc.) triggers instantaneous, animated recalculations of the card list for immediate feedback.

---

### **Date : 26/03/2026**

#### 1. MOBILE EXPERIENCE REFINEMENT
- **Hamburger Filter Drawer**: Replaced the desktop-style filter sidebar with a sleek "Three-dash" (hamburger) menu in mobile view. Clicking this opens a smooth, half-screen slide-over drawer for intuitive filtering on small screens.
- **Centering & Balance**: 
    - **Discovery Page**: Perfectly centered the "Find Your Internship" heading for mobile.
    - **Detail Page**: Centered all hero metadata (Role, Company, Stats) to ensure a premium, balanced look on vertical viewports.
- **Back Navigation**: Added a minimalist, high-contrast `<` back button to the top left of the **Internship Detail Hero**, providing a clear path back to discovery without cluttering the UI.
- **Heading Optimization**: Reduced hero heading font sizes on mobile to ensure long role titles fit elegantly within 2 lines.

#### 2. STABILITY & PERFORMANCE
- **Search Focus Stabilizer**: Fixed a critical mobile bug where searching would cause the page to "jump" to the footer. Implemented a forced minimum layout height (`min-h-[70vh]`) and optimized search input properties (`type="search"`, `autoComplete="off"`) to anchor the viewport during typing.
- **Filter Fixes**: Resolved a `ReferenceError` occurring during empty filter states in the `resetFilters` function.

#### 3. ARCHITECTURE & CSS CLEANUP
- **Modular Style System**: Reorganized the `src/css/` directory into feature-specific folders:
    - `src/css/courses/`: Centralized all course-related style sheets.
    - `src/css/internships/`: Created dedicated `Internships.css` and `InternshipCard.css` for clean internship styling.
- **Import Refactoring**: Updated all JSX component imports to follow the new modular CSS directory structure, improving codebase maintainability.

---

### **Date : 25/03/2026**
 
#### 1. INTERNSHIP MODULE OVERHAUL
- **Discovery Page (`Internships.jsx`)**: 
    - Expanded the layout to a premium **1500px maximum width**.
    - Widened the **FilterBar sidebar** to 360px with increased padding (`p-10`) and rounded corners (`3rem`).
    - Scaled up **Internship Cards**: Increased thumbnail width to `w-96`, title sizes, and internal spacing for a high-impact discovery experience.
    - Added **Role Descriptions** directly below keywords for better immediate context.
    - Removed all legacy **purple/violet accents**, replaced with a professional **blue/indigo** palette.
    - Optimized **Mobile Responsiveness**: Scaled down images, padding, and headings for seamless vertical reading on phones.

- **Detail Page (`InternshipDetail.jsx`)**: 
    - Implemented a responsive **Split-Hero layout** (Image on top/side depending on breakpoint).
    - **Sticky Apply Card**: Added a prominent sidebar for stipend info and quick action buttons on desktop.
    - **Mobile-Fixed Bar**: Created a persistent bottom CTA bar for "Apply Now" accessibility on mobile devices.
    - **Explore Similar Roles**: Refined the related internships section into a clean vertical card grid.

#### 2. PREMIUM APPLICATION FLOW
- **Application Drawer (`ApplyModal.jsx`)**:
    - Created a sleek, slide-in **Sheet** (drawer) instead of a standard modal.
    - **Clerk Integration**: Automatically pre-fills the applicant's Name and Email for a zero-friction experience.
    - **Motivation Letter**: Added a `Textarea` with a live **200-character minimum** validator (with success/warning coloring).
    - **Auth Guard**: Users are automatically redirected to `/sign-in` (with a return redirect) if they try to apply while signed out.

#### 3. NEW PACKAGE INSTALLATIONS
- **`react-dropzone`**: Powering the resume upload field with strict PDF-only validation and a **2MB file size limit**.
- **`sonner`**: Integrated modern, animated **Toast Notifications** globally to provide instant feedback on application success or errors.

#### 4. TYPOGRAPHIC POLISH
- **Visual Weight Balancing**: Lowered major role headings and section titles from `font-black` (900) to **`font-bold` (700)** to achieve a more elegant and readable typographic hierarchy.

---

### **Date : 24/03/2026**

#### 1. FOLDER REORGANIZATION
- **Dedicated Course Modules**: Created new subdirectories for better separation of concerns:
    - `src/components/course/`: Contains `Courses.jsx` and `CourseCard.jsx`.
    - `src/components/course-detail/`: Contains `CourseDetail.jsx`.
    - `src/assets/course/`: Centralized storage for course-specific images.
- **Relocation**: Moved `Courses.jsx` and `CourseDetail.jsx` from `src/pages/` to their new component directories to streamline the component-based architecture.

#### 2. ASSET & DATA MANAGEMENT
- **Vite Asset Workflow**: Relocated 6 course images from `public/` to `src/assets/course/`.
- **Import Strategy**: Updated `src/data/courses.js` to use `import` statements for these images, enabling Vite's optimization (hashing/bundling).
- **Favicon Maintenance**: Restored Gemini-generated images to `public/` and corrected the `index.html` favicon link for proper cross-browser tab icon display.

#### 3. UI/UX REFINEMENT
- **Enroll Button Alignment**: Standardized the "Enroll Now" button styles in both `CourseCard.jsx` and `CourseDetail.jsx`.
- **Theme Consistency**: Applied the original `bg-primary` logic to all enrollment buttons, ensuring they respond correctly to dark mode (`dark:bg-white dark:text-black`) across all pages.

---

### **Date : 23/03/2026**

#### COURSES & COURSE DETAILS IMPLEMENTATION
- **Data & Assets**: Updated `courses.js` with structured data (domains, syllabus, stats). Integrated 6 unique Gemini-generated poster images.
- **Courses Listing Page (`Courses.jsx`)**:
  - Built a Client-Side Search feature filtering by Course Title and Tagline.
  - Added Filters (Domain, Level, Price: Free/Paid) and Sorting logic (Newest, Rating, Duration).
  - Upgraded Grid Layout: Shifted from 4-column to 3-column (`lg:grid-cols-3`) to emphasize larger, bolder course cards.
- **Course Card (`CourseCard.jsx`)**:
  - Encapsulated entire card as a clickable structural link to drastically improve UX.
  - Re-themed badges, price tags, and footer.
  - Integrated `framer-motion`: Configured `initial={{opacity:0, y:30}}` alongside `whileInView`, and an explicitly requested interactive hover `whileHover={{ y:-4, boxShadow:'0 12px 40px rgba(91,33,182,0.2)' }}` to establish a premium interaction.
  - Adjusted "Enroll Now" button to halt default navigation and correctly pipe an `?enroll=true` redirect state directly into CourseDetail.
- **Course Detail Page (`CourseDetail.jsx`)**:
  - Conceptually and structurally overhauled the page to mimic **Coursera's** flagship aesthetic and scrollable layout.
  - **Left-Aligned Hero Banner**: Showcases stats, instructor previews, and a prominent 'Enroll Now' CTA upon a dark, cinematic background.
  - **Scrollspy Navigation**: Abandoned standard state-tabs for an anchored scrolling header that intelligently tracks sequence pacing as users read through sections linearly.
  - Highlighted main sectional titles (`<h3>`) using dynamic bottom borders (`border-b-4 border-primary pb-2`).
  - **Syllabus Accordion**: Leveraged the `shadcn/ui/accordion` utility to render crisp week-by-week curriculum dropdowns.
  - **Fluid Reviews**: Relocated the `Testimonials.jsx` (which utilized `swiper`) out from the strict grid formatting to a full-screen bleed, unleashing its sweeping carousel animations efficiently. Added a `reviews-gradient-mask` (CSS Mask Image) to the container to create smooth edge-fade transitions identical to the `InstaUpdates` gallery.
  - **Sticky Sidebar Enrollment**: Integrated a persistent right-aligned pricing and checkout sidebar mirroring high-conversion education platforms.
- **Authentication Checkouts via Clerk**:
  - Wired `handleEnrollClick()` functions to actively poll `isSignedIn()` directly from the `@clerk/clerk-react` hook.
  - Unauthorized access forcefully redirects the user centrally to `/sign-in`.
  - Authorized users instantiate a Shadcn `Sheet` overlay, simulating pricing checkouts, a 1.2s API loading sequence, and a satisfying "You are enrolled!" success modal.
- **Isolated CSS Engineering**: 
  - Offloaded auxiliary class overwriting to purely descriptive modules (`CourseCard.css`, `Courses.css`, `CourseDetail.css`), adding strategic utility classes like `.hide-scrollbar` to streamline UI consistency across mobile boundaries.
- **Theme Awareness & Consistency**:
  - Replaced hardcoded Coursera-style dark hero colors with semantic Tailwind classes.
  - In **Dark Mode**, the hero background now perfectly matches the application's root `bg-background` for a seamless "everywhere same" look.
  - In **Light Mode**, the section utilizes a subtle `bg-muted/30` tint with high-contrast `text-foreground` typography for maximum readability.
  - Updated all hero stats and subtext components to use theme-aware `text-muted-foreground` variables.

---

### **Date : 20/02/2026**

Updated index.js title and logo to "11 planets" and logo based on 11 Planets theme

#### Hero.jsx Updates
- Updated the `OrbitImages` component in the Hero section to make the square photos perfectly rounded, ensuring they resemble planets.

#### Footer.jsx Updates
- Adjusted the layout of the footer to ensure all sections are perfectly centered horizontally.
- Updated the ambient background effects and bottom bar alignment for a balanced and professional appearance.

---

### **Date : 17/02/2026**

#### Summary of Changes in InstaUpdates.jsx
We have updated the Instagram Updates section to make it look modern and work smoothly. Here is what we did in simple words:

1. NEW LOOK (STYLING):
   - Changed the colors to match the rest of the website.
   - It now looks great in both Light Mode and Dark Mode.
   - Added rounded corners to the cards and better spacing (padding) all around.
   - Added background glow effects to make the section feel premium.

2. SMOOTH ANIMATIONS:
   - We used a tool called "Framer Motion".
   - This makes the post cards slide up nicely when you scroll down to them.
   - When you hover your mouse over a post, it lifts up slightly and shows the likes, comments, and title.

3. BETTER SCROLLING:
   - We added "Lenis" for smooth scrolling. This makes the whole page feel more fluid when you move up and down.

4. ICONS:
   - We added beautiful icons for Instagram, Hearts (likes), and Comments using "React Icons".

5. UPDATED CONTENT:
   - Added new, high-quality images for the posts.
   - Each post now has a title and a count for likes and comments.

6. TOOLS USED (DEPENDENCIES):
   - React: The main library building the component.
   - Framer Motion: For all the smooth animations.
   - Lenis: For the smooth scrolling effect.
   - React Icons: For the small icons like the heart and Instagram logo.
   - Tailwind CSS: For the styling and layout.

Everything is now neat, responsive (works on mobile and desktop), and follows a premium design.

#### Contact section + CSS-split — Implementation steps
- Replaced the placeholder `Contact.jsx` with a fully styled, responsive contact section (left info cards + right contact form).
- Added `src/css/contact.css` for contact-specific styles and form animations (shimmer, input focus lift, animated paper-plane).
- Split InstaUpdates styles into `src/css/instaupdates.css` and added entrance/hover animations for the cards.
- Imported the new CSS files in the components: `Contact.jsx` and `InstaUpdates.jsx`.
- Files added: `src/css/contact.css`, `src/css/instaupdates.css`.
- Files modified: `src/components/home/Contact.jsx`, `src/components/home/InstaUpdates.jsx`.
- The UI is theme-aware (uses existing light/dark tokens) and respects `prefers-reduced-motion` for accessibility.
 
#### Unique Contact Form Upgrade
- **Modern Design**: Redesigned the contact form to be unique while using the project's core color palette (Light & Dark theme compatible).
- **Staggered Animations**: Implemented `framer-motion` for smooth, staggered entrance animations for the contact info cards and form elements.
- **Premium Styling**: Aligned input fields and buttons with the styling found in the Sign-In and Sign-Up pages for UI consistency.
- **Interactive Elements**:
  - Added "italic-labels" that animate on focus.
  - Included a subtle background glow and backdrop-blur effects for a "glassmorphism" feel.
  - Enhanced the "Send Message" button with a hover scale effect and animated paper-plane icon.
- **Visual Feedback**: Added internal form glows that respond to focus events.
- **Refined Aesthetics**: 
  - **Static Branding Labels**: Converted the interactive labels into a static branding element. ALL labels now permanently feature the cyan background (`#22D3EE/15`), italic styling, and vertical accent bar for a consistent "always-on" tech aesthetic.
  - Increased placeholder text opacity (text-muted-foreground/80) to ensure readability.
  - **Lottie-Style Native Animation**: Replicated the "form registration" Lottie behavior using native Framer Motion and CSS. Implemented a springy "overshoot" entrance (scale 0.8 to 1) for the entire form and a staggered, sequential reveal for all input rows.
  - **Dynamic Repeat Animations**: Configured all form animations to re-trigger every time the component enters the viewport (using `whileInView` with a scroll margin), ensuring a consistent experience on every scroll.
  - **Breathing Cyber Borders**: Refined the CSS drawing effect into a pulsing, infinite "breathing" cyan glow.
  - **Light Mode Style Sync**: Synchronized the contact form with the info cards by applying the `unified-card` class. In light mode, the form now features the established blue gradient background and white text tokens, ensuring 1:1 visual parity with the Email, Phone, and Location components.
  - **Balanced Depth**: Maintained `shadow-md` for light mode and `dark:shadow-2xl` for dark mode to ensure proper layering across themes.
  - **Refined Interaction**: 
    - **Balanced Button Sizing**: Adjusted the "Send Message" button to a centered, "normal" width (`w-fit`) with increased vertical padding (`py-9`) for a more premium feel.
    - **Interactive Field Feedback**: Restored the dynamic cyan focus states (`#22D3EE` highlight) for input fields, ensuring the form provides clear visual feedback during typing while keeping the premium tech-branding.
- **Accessibility**: Ensured animations respect `prefers-reduced-motion`.