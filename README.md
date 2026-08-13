# SecureLife Insurance PLC: CRM & Customer Portal

Full-stack CRM system and public web application for SecureLife Insurance PLC, built with React, TypeScript, Vercel Serverless Functions, and a Supabase PostgreSQL database.

- **Live Production Website**: [https://securelife.isumenuka.me/](https://securelife.isumenuka.me/)
- **GitHub Repository**: [isumenuka/securelife-insurance-crm](https://github.com/isumenuka/securelife-insurance-crm)

---

## Overview

SecureLife Insurance PLC provides individual and family life coverage, savings-linked policies, and critical illness plans. This repository contains the complete CRM solution and public portal:
- **Public Portal**: Visitors can explore insurance plan tiers (Basic, Gold, Premium), calculate estimated coverage costs, and submit quote requests at [https://securelife.isumenuka.me/](https://securelife.isumenuka.me/).
- **Protected CRM Portal**: Internal workspace for advisors and administrators to track customer leads, assign staff, manage policy offerings, and analyze pipeline performance.

---

## Architecture & System Features

### Public Portal
- **Plan Comparison**: Interactive view displaying policy coverage, eligibility parameters, monthly premiums, and feature breakdowns.
- **Rate Calculator**: Real-time eligibility calculator matching age and desired coverage against policy requirements.
- **Quote Intake**: Customer quote request modal persisting applicant submissions directly to the database via `/api/quote`.

### Protected CRM System
- **Lead Audit & Pipeline Management**: Real-time management table for tracking client lead stages (New, Contacted, Quote Sent, Underwriting, Enrolled, Closed Lost).
- **Real-Time Staff Assignment**: Dynamic advisor assignment persisted to Supabase, accessible by both Admin and Advisor roles.
- **Policy Management**: Executive interface for creating, editing, and deleting policy tiers.
- **Staff Directory**: Team directory and performance tracking with staff member creation capabilities.
- **Pipeline Analytics**: Overview dashboard tracking active pipeline value, conversion rates, and status distributions.
- **Role-Based Access Control (RBAC)**: Enforces Admin vs Advisor privileges across navigation, dashboards, and modification capabilities.

---

## Obfuscated Internal Portals & Test Credentials

Public visitors browsing the root site (`https://securelife.isumenuka.me/`) see zero staff login links. Standard administrative routes like `/admin`, `/advisor`, or `/crm` are blocked with a **404 Security Error** to protect against automated scanners. Internal CRM panels are isolated on long, un-guessable secret URL paths:

### Executive Admin Portal (Obfuscated Secret Route)
- **Live Production URL**: `https://securelife.isumenuka.me/secure-sys-admin-portal-key-9482701a`
- **Local Dev URL**: `http://localhost:5173/secure-sys-admin-portal-key-9482701a`
- **Email**: `sarah.j@securelife.com`
- **Password**: `admin123`
- **2FA Security PIN**: `123456`
- **Privileges**: Executive sales dashboard, policy configuration (CRUD), staff creation, and real-time advisor lead assignment.

### Advisor Workspace Portal (Obfuscated Secret Route)
- **Live Production URL**: `https://securelife.isumenuka.me/advisor-workforce-portal-key-38419b`
- **Local Dev URL**: `http://localhost:5173/advisor-workforce-portal-key-38419b`
- **Email**: `david.m@securelife.com`
- **Password**: `advisor123`
- **Privileges**: Personal advisor dashboard, assigned lead pipeline execution (Contact, Send Quote, Underwrite, Enroll), and read-only plan reference.

### Threat Protection & Security System
- **Path Obfuscation**: Common administrative paths (`/admin`, `/advisor`, `/crm`, `/login`) return 404 Access Denied.
- **Brute-Force Lockout**: 3 failed login attempts trigger an automatic 30-second security lockout.
- **Multi-Factor Authentication (2FA)**: Executive Admin portal enforces two-factor authentication PIN verification (`123456`).
- **Session Tokens**: Authenticated user sessions generate 256-bit session tokens stored in `sessionStorage` (auto-cleared on logout or browser close).
- **Brand Design System**: Login and CRM interfaces strictly adhere to the corporate SecureLife brand palette (`#0F2E5A` Trust Blue, light surface containers, zero generic AI visual tropes).

---

## Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Motion**: Framer Motion
- **Icons**: Iconify

### Backend & Storage
- **Database**: Supabase PostgreSQL (`insurance_plans`, `crm_users`, `leads`)
- **API**: Vercel Serverless Functions (`/api/plans`, `/api/leads`, `/api/users`, `/api/quote`, `/api/health`)
- **Database Client**: `@supabase/supabase-js`

---

## REST API Endpoints

| Endpoint | Method | Description | Payload / Query |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | API health check & Supabase connection test | None |
| `/api/plans` | `GET`, `POST`, `PUT`, `DELETE` | Insurance plan CRUD operations | `InsurancePlan` object |
| `/api/leads` | `GET`, `POST`, `PUT`, `DELETE` | Lead tracking, status updates, and advisor assignments | `Lead` object / `status` / `assignedAdvisorId` |
| `/api/users` | `GET`, `POST` | CRM staff directory and staff member creation | `User` object |
| `/api/quote` | `POST` | Public quote intake endpoint | Applicant contact details & plan ID |

---

## Database Schema (Supabase PostgreSQL)

The backend database utilizes 3 primary tables defined in [`docs/schema.sql`](./docs/schema.sql):

### 1. `insurance_plans`
- `id` (text, Primary Key)
- `name` (text)
- `tier` (text: 'Basic', 'Gold', 'Premium')
- `tagline` (text)
- `monthly_premium` (numeric)
- `max_coverage` (numeric)
- `min_age` (integer)
- `max_age` (integer)
- `term_years` (integer)
- `popular` (boolean)
- `features` (text[])

### 2. `crm_users`
- `id` (text, Primary Key)
- `name` (text)
- `email` (text, Unique)
- `role` (text: 'Admin', 'Advisor', 'Customer')
- `avatar_url` (text)

### 3. `leads`
- `id` (text, Primary Key)
- `full_name` (text)
- `email` (text)
- `phone` (text)
- `age` (integer)
- `desired_coverage` (numeric)
- `interested_plan_id` (text, Foreign Key -> `insurance_plans.id`)
- `assigned_advisor_id` (text, Foreign Key -> `crm_users.id`)
- `status` (text: 'New', 'Contacted', 'Quote Sent', 'Underwriting', 'Enrolled', 'Closed Lost')
- `created_at` (timestamp)

---

## Setup & Installation

### Prerequisites
- Node.js 18+
- npm or yarn

### Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/isumenuka/securelife-insurance-crm.git
   cd securelife-insurance-crm
   ```

2. **Environment Configuration**
   Create `.env` in the root directory:
   ```env
   VITE_SUPABASE_URL=https://your-supabase-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Run Locally**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:5173`.

5. **Build for Production**
   ```bash
   npm run build
   ```

---

## Project Structure

```
securelife-insurance-crm/
├── api/                             # Vercel Serverless API Functions
│   ├── health.ts                    # Health check endpoint
│   ├── leads.ts                     # Leads API handler
│   ├── plans.ts                     # Plans API handler
│   ├── quote.ts                     # Public quote submission handler
│   └── users.ts                     # Staff management API handler
├── docs/
│   ├── IT Internship Assignment.md  # Assignment specification
│   ├── PROMPTS.md                   # Development prompt log
│   └── schema.sql                   # Supabase PostgreSQL schema script
├── public/
│   └── shield.svg                   # Assets
├── src/
│   ├── components/                  # React UI components
│   │   ├── auth/                    # PortalAuth 2FA security component
│   │   ├── crm/                     # Dashboard, Lead, Plan, User views
│   │   ├── Hero.tsx                 # Public Hero section
│   │   ├── Navbar.tsx               # Header navigation
│   │   ├── PlanCalculator.tsx       # Rate calculator
│   │   ├── PlansGrid.tsx            # Plans display grid
│   │   └── QuoteModal.tsx           # Public quote form modal
│   ├── data/                        # Seed dataset
│   ├── lib/                         # Supabase & API client bindings
│   ├── types/                       # TypeScript interfaces
│   ├── App.tsx                      # Main router & app container
│   ├── index.css                    # Design tokens & styling
│   └── main.tsx                     # React DOM entry point
├── .env                             # Active environment variables
├── index.html                       # HTML document
├── package.json                     # Project dependencies & scripts
├── README.md                        # Complete technical documentation
└── vercel.json                      # Vercel deployment & API rewrite rules
```

---

## Documentation

Master prompt logs and development iteration details are available in [`docs/PROMPTS.md`](./docs/PROMPTS.md).
