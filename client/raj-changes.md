### RAJ BRANCH - PROJECT ENHANCEMENTS SUMMARY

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
