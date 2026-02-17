### RAJ BRANCH - PROJECT ENHANCEMENTS SUMMARY

---
### Date : 16/02/2026

#### 1. COMPONENT UPDATES

**WhyChooseUs Section**
- **Static Grid Layout**: Refactored to a stable 2-column, 3-row layout (Total 6 cards) to maximize screen real estate and eliminate scroll-lag/trembling.
- **Heading**: Refined heading to match Hero section aesthetics (High-impact font, all white in dark mode).
- **Premium Hover Effect**: Implemented a GSAP-style "reveal-fill" circle expansion hover effect on feature cards.
- **Light Mode Refinement**: Feature cards in light mode now default to the premium gradient with white text for a high-impact, professional appearance.
- **Border Refinement**: Implemented **permanent 2px borders** (`border-primary/60`) to ensure cards are always clearly defined against the background.
- **Added CSS**: Created `why-choose-us.css` to manage premium animations and theme-specific styling.
- **Theme Support**: Full Light/Dark mode compatibility using semantic CSS variables.
- **Spacing**: Optimized vertical margins and padding for better section flow.

#### 2. ADDED FILES
- `raj-changes.md`: Changelog file to track daily progress and updates.
- `client/src/css/why-choose-us.css`: Premium animations for the section.
- `client/src/components/ScrollStack.jsx`: Added via ReactBits/npx for future advanced scroll effects.

#### 3. PACKAGE UPDATES
- **lenis**: Added (via ReactBits npx) to support smooth scrolling and physics for the `ScrollStack` component.

---
