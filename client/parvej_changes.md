# Changes Log - Parvej

## Libraries Used
- **Swiper.js** (`swiper`): Used for the carousel functionality, including continuous autoplay (`Autoplay` module) and manual scrolling (`FreeMode` module).
- **Lucide React** (`lucide-react`): Used for the Star icons in the testimonial cards.
- **React Icons** (`react-icons`): Used for social media and contact icons in the Footer.

## Files Created/Modified

### 1. `src/components/home/Testimonials.jsx` (New Component)
- **Functionality**:
    - Implemented the `Testimonials` section.
    - Integrated `Swiper` for the carousel effect.
    - Added **Manual Interaction Logic**:
        - Pauses auto-scrolling immediately when a user hovers or touches the carousel.
        - Resumes auto-scrolling automatically after a **3-second delay** once interaction stops.
- **Content**:
    - "What Our Users Say" Header.
    - Descriptive Subtitle ("Read trusted reviews...").
    - Testimonial data with Name, Quote, and 5-Star rating.

### 2. `src/components/home/Testimonials.css` (New Stylesheet)
- **Styling**:
    - **Card Design**: Dark/Glass-like styling with `var(--card)` background and border.
    - **Dynamic Sizing**: Cards use `width: fit-content` (min 300px, max 500px) to adapt to text length.
    - **Animation**: Customized Swiper transition to be linear for a smooth continuous flow (`transition-timing-function: linear`).
    - **Hover Effects**: Scales up the active card and adds shadow on hover.
    - **Typography**: Specific styles for `.testimonial-subtitle` (italic, muted foreground).

### 3. `src/index.css`
- *Note*: Initially added keyframe animations here, but moved specific styles to `Testimonials.css` for better modularity.

## Key Features Implemented
- **Continuous Marquee Scroll**: Testimonials move seamlessly from left to right.
- **Manual Control**: Users can drag/swipe to browse testimonials at their own pace.
- **Smart Resume**: The scrolling doesn't just restart instantly; it waits 3 seconds after you let go, providing a better user experience.
- **Responsive Layout**: Cards adjust their width based on content, avoiding large empty spaces.

### 4. `src/components/layout/Footer.jsx` (New/Modified Component)
- **Functionality**:
    - Comprehensive site footer with responsive grid layout (`grid-cols-1` to `lg:grid-cols-4`).
    - **Social Media Integration**: 
        - Uses `react-icons` (FaTwitter, FaLinkedinIn, etc.).
        - Icons display brand-specific colors (e.g., Twitter blue, Instagram pink).
        - Hover effects retain brand colors.
    - **Navigation & Services**: Organized lists of links with hover transitions.
    - **Contact Information**: Interactive elements for Email, Phone, and Location using `react-icons` (FiMail, FiPhone, FiMapPin).
- **Styling**:
    - Built primarily with **Tailwind CSS**.
    - **Interactivity**: 
        - Contact icons scale up on hover (`group-hover:scale-110`).
        - Links change color on hover.
    - **Theme**: Dark theme consistent with the tech/innovation aesthetic (`bg-[#0f172a]`).
- **Files**:
    - `src/components/layout/Footer.jsx`: Main logic and structure.
    - `src/components/layout/Footer.css`: Additional custom styles.
