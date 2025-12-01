# Design Guidelines: Hardest 150 Math for DSAT

## Design Approach
**Reference-Based**: Bluebook Digital SAT Testing Interface (College Board's official testing platform)
- Clean, minimalist Apple-style aesthetic
- Professional testing environment feel
- Zero distractions during practice

## Core Design Principles
1. **Clarity & Focus**: White backgrounds, ample breathing room, single-question focus
2. **Professional Testing Environment**: Mirror actual DSAT Bluebook interface for familiarity
3. **Efficiency**: Instant feedback, quick navigation, persistent progress

---

## Layout System

### Spacing
Use Tailwind units: **2, 4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Navigation bar padding: `p-4` to `p-6`
- Question container: `p-8` to `p-12`
- Button spacing: `gap-4`
- Section margins: `mb-8` to `mb-12`

### Container Structure
- Max-width for questions: `max-w-4xl mx-auto`
- Full-width navigation bar
- Centered content with responsive padding: `px-4 md:px-8`

---

## Typography

### Font Family
- Primary: `font-sans` (system font stack for clean readability)
- Math expressions: Rendered via LaTeX library

### Hierarchy
- Page titles (Home): `text-4xl md:text-5xl font-bold`
- Question text: `text-xl md:text-2xl font-normal leading-relaxed`
- Navigation elements: `text-sm font-medium`
- Answer options: `text-lg font-normal`
- Button text: `text-base font-medium`

---

## Component Library

### Navigation Bar (Top)
**Layout**: Fixed top bar, full-width, white background with subtle border-bottom
**Elements**:
- Directions button (left)
- Timer display (center-left)
- Calculator button
- Reference button
- Fullscreen toggle (right)
- Question counter: "12 of 150" (center)

**Styling**: Rounded buttons with border, hover states, icon + text combinations

### Question Display Area
**Container**: White card-style container with generous padding
**Math Rendering**: LaTeX-rendered expressions inline with text
**Images**: Center-aligned, responsive width (when questions include diagrams)

### MCQ Interface
**Option Buttons**:
- 4 rounded rectangle buttons (A, B, C, D)
- Border style with white fill (unselected)
- Full-width layout, stacked vertically
- Each button: padding `p-4`, rounded `rounded-lg`, border `border-2`

**Elimination Tool**:
- Small ✖ icon beside each option (right side)
- Click to grey out and make semi-transparent
- Visual state: `opacity-40` for eliminated options

**States**:
- Unselected: white with border
- Selected: highlighted with border emphasis
- Correct (after check): green border
- Incorrect (after check): red border

### Free Response Interface
**Input Box**:
- Grey background input field
- Rounded corners `rounded-lg`
- Padding `p-4`
- Font size `text-lg`
- Placeholder: "Enter your answer"

### Check Button
- Prominent call-to-action styling
- Position: Bottom of question area, centered
- Padding: `px-8 py-3`
- Rounded: `rounded-lg`

### Navigation Controls
**Bottom Navigation Bar**:
- Previous button (left)
- Next button (right)
- Quick Jump button (opens drawer)

**Quick Jump Panel**:
- Drawer/modal overlay
- Grid of question numbers (1-150)
- Visual indicators: completed, current, unanswered
- Clickable numbers to jump to any question

### Home Page
**Hero Section**:
- Centered layout
- Title: "Hardest 150 Math for DSAT" (large, bold)
- Subtitle: "Practice Now" (medium weight)
- Start Quiz button (large, prominent)
- Progress bar (if previously started)

**Design**: Clean, minimal, focused on getting started quickly

---

## Animations
Use **Framer Motion** sparingly:
- Page transitions: Smooth fade-in when changing questions
- Button feedback: Subtle scale on click
- Auto-scroll: Smooth scroll to top on question change
- Drawer open/close: Slide animation for Quick Jump panel

**Duration**: Keep animations fast (150-250ms) for testing environment feel

---

## Responsive Behavior
**Mobile (< 768px)**:
- Stack all navigation buttons vertically when needed
- Reduce padding and font sizes slightly
- Maintain touch-friendly button sizes (min 44px height)
- Full-width option buttons

**Desktop (≥ 768px)**:
- Horizontal navigation layout
- Larger padding and spacing
- Side-by-side elements where appropriate

---

## Visual States

### Answer Checking Feedback
- **Correct**: Green border (`border-green-500`), success message below
- **Incorrect**: Red border (`border-red-500`), error message below
- Message styling: `text-sm font-medium` with matching color

### Progress Indicators
- Completed questions: Filled indicator
- Current question: Highlighted
- Unanswered: Empty/outline style

---

## Images
**When Present**: Math diagrams/graphs from JSON
- Placement: Centered within question area
- Max-width: `max-w-lg`
- Margin: `my-8` for separation from text

**Home Page**: No hero image required - focus on clean typography and strong CTA

---

## Accessibility
- Keyboard navigation support for all interactive elements
- Focus states on all buttons and inputs
- Proper contrast ratios for text
- Screen reader labels for icon buttons