# FXCoder Academy Website - Codebase Audit Findings

## Current Architecture Overview

### Technology Stack
- **Framework**: Next.js 16.2.9 with React 19.2.4
- **Styling**: Tailwind CSS 4 with custom CSS variables
- **Typography**: Bebas Neue + Poppins fonts
- **Animation**: Framer Motion 12.40.0
- **Icons**: Lucide React 1.21.0
- **Utilities**: clsx, tailwind-merge for class management

### Existing Branding Elements (TO PRESERVE)
✅ **Visual Identity**:
- Primary color: #FFC107 (gold/yellow)
- Background: Black (#000000)
- Typography: Bebas Neue (headers) + Poppins (body)
- Glass-card design system with backdrop blur effects
- Premium aesthetic with gold gradient text effects

✅ **Animations**:
- Framer Motion throughout all sections
- Smooth scroll behavior
- Hover effects on cards and buttons
- Staggered reveal animations
- Pulse animations for visual elements

✅ **Design Patterns**:
- `container-lux` class for consistent spacing
- `ux-label`, `ux-headline`, `ux-body` typography classes
- `glass-card` component design system
- `lux-button` styling for CTAs

## Current Issues Identified

### 1. Course Section Issues ❌
**Current Problems**:
- **Missing detailed course information**: Cards lack skills, projects, duration, outcomes
- **Incorrect pricing**: Shows ₦25,000, ₦20,000, ₦30,000 instead of spec pricing (₦5,000/₦15,000 launch vs regular)
- **No pricing differentiation**: Missing launch vs regular pricing display
- **All CTAs redirect to WhatsApp**: No "Learn More" informational CTAs
- **Generic descriptions**: Need authentic curriculum content

**Files requiring modification**:
- `src/components/sections/Courses.tsx` - Complete redesign needed
- Need new `CourseCard` component
- Need new `LearnMoreModal` component

### 2. CTA Strategy Issues ❌
**Current Problems**:
- **All CTAs are Community_CTAs**: Every button redirects to WhatsApp
- **No informational CTAs**: No "Learn More" modals or expandable content
- **No visual differentiation**: All buttons use same styling
- **Project CTAs redirect wrongly**: "See What You'll Build" links to WhatsApp

**Files requiring modification**:
- `src/components/sections/Courses.tsx` - Add informational CTAs
- `src/components/sections/Projects.tsx` - Fix project action CTAs
- `src/components/ui/Button.tsx` - Add CTA differentiation variants

### 3. Projects Section Issues ❌
**Current Problems**:
- **Generic project names**: "VILLA ROYALE", "QUANTUM TRADE" instead of authentic content
- **Fabricated student names**: Using fake student stories
- **All project CTAs redirect to WhatsApp**: Should show local project details
- **Badge inconsistency**: Mixed messaging about project types

**Files requiring modification**:
- `src/components/sections/Projects.tsx` - Authentic content strategy needed
- Need new `ProjectDetailModal` component

### 4. Missing Founder Section ❌
**Current Status**: 
- **No founder section exists**: Need to create entirely new section
- **Missing trust-building element**: No founder story, mission, vision
- **No founder branding**: Missing personal connection element

**Files to create**:
- New `FounderSection` component
- `FounderProfile` component
- `MissionVision` component

### 5. Testimonials Issues ❌
**Current Problems**:
- **Only 2 testimonials**: Limited social proof
- **Potentially fabricated**: May need authentic "Founding Cohort" messaging instead
- **Structure is good**: Current format works well, just needs content update

**Files requiring modification**:
- `src/components/sections/Testimonials.tsx` - Content strategy update

### 6. Mobile Optimization Concerns ⚠️
**Requires Testing**:
- Need to verify 320px-768px viewport functionality
- Check horizontal scrolling issues
- Validate touch target sizes
- Test typography readability on mobile

## Files Requiring Modification

### Major Updates Required:
1. **`src/components/sections/Courses.tsx`** - Complete redesign with authentic content
2. **`src/components/sections/Projects.tsx`** - Authentic project showcase strategy  
3. **`src/components/sections/Testimonials.tsx`** - Founding cohort messaging
4. **`src/app/page.tsx`** - Add founder section integration

### New Components to Create:
1. **`src/components/sections/FounderSection.tsx`** - New founder section
2. **`src/components/ui/CourseCard.tsx`** - Enhanced course cards
3. **`src/components/ui/LearnMoreModal.tsx`** - Informational modals
4. **`src/components/ui/ProjectDetailModal.tsx`** - Project detail modals
5. **`src/types/index.ts`** - Type definitions for new data models

### Data Models to Create:
1. **Course data model** with authentic curriculum content
2. **Project showcase data model** with authentic content strategy
3. **Founder profile data model** with real academy information
4. **Pricing model** with launch vs regular pricing structure

## Preserved Elements ✅
- All existing branding and visual identity
- Framer Motion animations and transitions
- Glass-card design system
- Typography hierarchy (ux-label, ux-headline, ux-body)
- Container system (container-lux)
- Color palette and gold gradient effects
- Navigation structure and mobile menu functionality

## Implementation Priority
1. **Phase 1**: Create data models and type definitions
2. **Phase 2**: Redesign courses section with proper CTAs
3. **Phase 3**: Fix projects section with authentic content
4. **Phase 4**: Create and integrate founder section
5. **Phase 5**: Update testimonials with founding cohort messaging
6. **Phase 6**: Mobile optimization and testing
7. **Phase 7**: Integration testing and deployment preparation