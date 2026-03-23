Summary of Changes in InstaUpdates.jsx
======================================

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

Contact section + CSS-split — Implementation steps
-------------------------------------------------
- Replaced the placeholder `Contact.jsx` with a fully styled, responsive contact section (left info cards + right contact form).
- Added `src/css/contact.css` for contact-specific styles and form animations (shimmer, input focus lift, animated paper-plane).
- Split InstaUpdates styles into `src/css/instaupdates.css` and added entrance/hover animations for the cards.
- Imported the new CSS files in the components: `Contact.jsx` and `InstaUpdates.jsx`.
- Files added: `src/css/contact.css`, `src/css/instaupdates.css`.
- Files modified: `src/components/home/Contact.jsx`, `src/components/home/InstaUpdates.jsx`.
- The UI is theme-aware (uses existing light/dark tokens) and respects `prefers-reduced-motion` for accessibility.

### Unique Contact Form Upgrade
-------------------------------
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


Updated index.js title and logo to "11 planets" and logo based on 11 Planets theme

### Hero.jsx Updates
- Updated the `OrbitImages` component in the Hero section to make the square photos perfectly rounded, ensuring they resemble planets.

### Footer.jsx Updates
- Adjusted the layout of the footer to ensure all sections are perfectly centered horizontally.
- Updated the ambient background effects and bottom bar alignment for a balanced and professional appearance.h