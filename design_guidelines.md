# Time Snack Runner - Design Guidelines

## Design Approach: Retro Gaming Aesthetic
This is a **retro-style arcade game** with a nostalgic 8-bit/16-bit gaming vibe combined with modern gradient aesthetics and emoji-based graphics.

## Typography
- **Primary Font**: "Press Start 2P" (Google Fonts) for all headings and game titles
- **Headings**: 
  - Main title: 5xl-6xl, bold, yellow-300 with drop shadow
  - Section titles: 4xl, bold, yellow-300
  - Labels/UI text: xl-2xl, bold
- **Body Text**: System font, base-lg sizes for descriptions
- **Hierarchy**: All caps for emphasis, consistent bold weights throughout

## Layout & Spacing
Use Tailwind spacing units: **2, 4, 6, 8** for consistent rhythm
- Padding: p-4 for containers, p-6 for cards
- Gaps: gap-4 for buttons, gap-3 for lists
- Margins: mb-4, mb-6, mt-8 for vertical spacing
- Full viewport layouts: w-full h-full for all main screens

## Color Palette

**Era-Specific Gradients** (background transitions):
- Stone Age: from-orange-300 to-yellow-200
- Middle Ages: from-slate-400 to-gray-500
- 1980s: from-purple-500 to-pink-500
- Future: from-cyan-500 to-blue-700

**UI Colors**:
- Backgrounds: gray-800, gray-900 with purple/blue gradients (from-blue-900 to-purple-900)
- Accent: yellow-300, yellow-400 for highlights and success
- Buttons: green-500, blue-500, yellow-500, cyan-500, red-600, gray-500/600
- Text: white primary, gray-200-400 for secondary
- Overlays: black with 30-80% opacity

## Component Library

**Buttons**:
- Large primary: px-8 py-4, text-2xl, rounded-lg, shadow-lg with hover:scale-105
- Secondary: px-6 py-3, text-xl, rounded-lg
- States: Disabled uses gray-600/700, active states use brighter variants
- Colors match action type: green (start/confirm), red (danger/quit), blue (general), yellow (special)

**Cards & Panels**:
- Background: black/30 or gray-800 with opacity, rounded-lg
- Borders: 2px solid yellow-400 for emphasis
- Padding: p-3 to p-6 depending on content density

**Game HUD**:
- Fixed top bar: bg-black/30, flex justify-between
- Score/Lives left-aligned, Era centered, Lives/Pause right-aligned
- Compact on mobile, expands on desktop

**Modals/Overlays**:
- Full screen overlay: bg-black/70-80, z-index 20-50
- Centered content card with border-2 border-yellow-400

## Visual Elements

**Emoji Graphics**: All game objects use emoji characters at 4xl-6xl sizes for a playful, accessible aesthetic

**Animations** (CSS keyframes already defined):
- Pulse effects for achievements and power-ups
- Shake for damage feedback
- Laser beams for shooter enemies
- Shield pulse for protection state
- Fade/shrink for collected items
- Era-specific: clouds (Stone Age), neon lines (1980s), scan lines (Future)

**Visual Feedback**:
- Hit flash: red overlay with fade-out
- Speed up indicator: yellow text with animated slide
- Combo multiplier: yellow-300, bold, displayed prominently
- Invincibility: visual pulsing effect

## Screen-Specific Layouts

**Start Screen**: Vertical centering, stacked buttons, daily missions card above CTAs

**Game Screen**: Full viewport with HUD overlay, dynamic background based on era

**Character Select**: 2-column grid (grid-cols-2) for outfit cards, centered layout

**Achievements/Settings**: Vertical list layouts with full-width items, scrollable

**Tutorial**: Centered modal with step indicators (dots), large emoji, sequential navigation

**Pause/Confirm**: Centered overlay with clear action buttons

## Responsive Behavior
- Mobile-first: Single column, touch-friendly hit targets
- Desktop: Maintains aspect ratio, larger text (md: prefixes)
- Controls: Arrow keys (desktop), tap-and-hold (mobile)
- No multi-column grids on mobile (stack to single column)

## Design Principles
- **High Contrast**: Dark backgrounds with bright accents for arcade feel
- **Immediate Clarity**: Large, clear typography and emoji make gameplay instantly readable
- **Reward Celebration**: Achievement unlocks and mission completions use vibrant colors and animations
- **Progressive Disclosure**: Tutorial guides first-time users, settings are accessible but not intrusive
- **Consistent Theming**: Yellow accents throughout create cohesive brand identity