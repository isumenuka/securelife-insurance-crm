# Prompt Documentation — SecureLife Insurance CRM System

This document logs the Master Prompt and key development prompts used during the architectural design, initial commit setup, component modularization, and feature implementation of the **SecureLife Insurance PLC — CRM System**.

---

## 1. Master Prompt

```text
Build a modern web-based CRM system for SecureLife Insurance PLC with an integrated public website.

Key Requirements:
- Public Website with responsive design, attractive UI, glassmorphism, and smooth animations.
- Insurance Plans Page displaying Basic, Gold, and Premium plans with benefits, coverage, and eligibility criteria.
- Lead Generation Form ("Get a Free Quote" / "Talk to an Advisor") connected directly to the CRM pipeline.
- CRM Features:
  * Lead Management (Lead Sheet)
  * Advisor assignment and tracking for each lead
  * Insurance Plan Management with tier eligibility matching
  * User Management (Admin, Advisor, Customer roles)
  * Dashboard with analytics and status overviews
- Full TypeScript & React support with clean modular structure.
- Deployment readiness & GitHub repository setup with comprehensive README and documentation.
```

---

## 2. Development Iteration Prompts

### Iteration 1: Initial Repository & Baseline Setup (First Commit)
```text
Initialize git repository, setup Vite + React + TypeScript baseline, create GitHub repository 'securelife-insurance-crm', and perform the first commit with initial project structure and documentation.
```

### Iteration 2: Component Modularization & Enterprise Features (Second Commit)
```text
Refactor application into modular component architecture:
1. Navbar with active view mode switching (Public Website vs. CRM Suite) and user role simulation dropdown (Admin, Advisor, Customer).
2. Hero section with interactive CTA buttons, trust badges, and feature highlight banner.
3. PlanCalculator component enabling visitors to test age and desired coverage criteria against policy eligibility safeguards in real time.
4. PlansGrid component displaying tiered plans (Basic, Gold, Premium) with monthly/annual billing cycle toggle and feature comparison.
5. QuoteModal component with real-time age and coverage eligibility validation, advisor assignment recommendation, and instant CRM lead creation.
6. CRM Dashboard displaying pipeline value totals, lead status distribution progress bars, and advisor workload metrics.
7. CRM Lead Management sheet with live search, status filtering, advisor reassignment, stage progression dropdowns, lead profile detail modals, and lead deletion.
8. CRM Plan Management allowing administrators to create, edit, or remove policy tiers and adjust eligibility parameters.
9. CRM User Management directory showing team members, role badges, and active lead counts.
10. LocalStorage state persistence for leads and plans.
```

### Iteration 3: UI Design System & Final Overhaul (Third Commit)
```text
Complete UI redesign using a professional corporate design system for all React components:

Design System Applied:
- Colors: Trust Blue (#0F2E5A / #003874), Secure Teal (#006b5d / #E9F7F5), Surface Gray (#F8FAFC), full Material color token set.
- Typography: Manrope (headings, 600–700 weight) + Inter (body text, 400–600 weight).
- Layout: Fixed 260px sidebar (trust-blue-deep) for CRM, max-1280px centered container for public site.
- Shadows: Soft ambient (rgba(15,46,90,0.05)) + interactive (rgba(0,0,0,0.08)).
- Shapes: 16px cards, 8px inputs/buttons, pill badges for status chips.

Components Updated:
- tailwind.config.js: Full design token set (colors, fonts, spacing, shadows)
- index.html: Manrope + Inter + Material Symbols Google Fonts
- src/index.css: Custom utility classes (badge-*, input-field, card, nav-item, shadow-ambient)
- App.tsx: Sidebar CRM layout (260px fixed nav, mobile bottom tab bar)
- Navbar.tsx: White sticky header, Trust Blue brand, mobile hamburger menu
- Hero.tsx: Light surface bg, teal gradient, Manrope headline, floating badges, stats bar
- PlansGrid.tsx: White cards, teal border on Gold/recommended, Material icons
- QuoteModal.tsx: White card form, labeled inputs, success state, blue bottom strip
- PlanCalculator.tsx: White card, teal sliders, teal match result card
- CrmDashboard.tsx: Metric cards, funnel pipeline, advisor leaderboard
- LeadManagement.tsx: Data table, pill status dropdowns, hover-reveal actions
- PlanManagement.tsx: Bento grid, plan cards, sticky create/edit form
- UserManagement.tsx: Stats cards, team table, advisor performance cards

Cleanup:
- Added .agents and .agent to .gitignore
```

---

## 3. Deployment Prompt

```text
Deploy the SecureLife Insurance CRM application to a live URL.
Requirements:
- Build passes with zero TypeScript errors (npm run build)
- Environment variables set for production
- Live URL shared in README.md
- GitHub repository URL included in footer
```

