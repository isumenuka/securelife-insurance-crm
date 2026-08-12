# SecureLife Insurance PLC — CRM & Public Portal

A modern, responsive web application combining a public-facing quote portal and an internal Customer Relationship Management (CRM) system for **SecureLife Insurance PLC**.

![GitHub repo size](https://img.shields.io/github/repo-size/isumenuka/securelife-insurance-crm)
![GitHub license](https://img.shields.io/github/license/isumenuka/securelife-insurance-crm)

---

## 🌟 Overview

SecureLife Insurance PLC offers individual and family life coverage, savings-linked policies, and critical illness plans. This repository contains the complete CRM solution and public portal designed to:
- Present insurance plan tiers (**Basic**, **Gold**, **Premium**) to visitors.
- Capture prospective policyholder quotes directly into the CRM pipeline.
- Allow advisors and administrators to track leads, assign staff, and match policies based on age, term, and coverage criteria.

---

## ✨ Features

### Public Website & Portal
- **Hero & Landing Page**: Modern glassmorphism UI with smooth animations.
- **Insurance Plans Page**: Compare plan benefits, monthly premiums, maximum coverage, eligibility ages, and policy terms.
- **Interactive Lead Quote Form**: Seamless "Get a Free Quote" modal connected directly to the CRM sheet.

### CRM Management System
- **Lead Sheet**: Real-time table displaying applicant details, age, coverage goals, interested plan, assigned advisor, and stage.
- **Advisor Tracking**: Assign advisors to incoming leads to maintain accountability.
- **Plan Tier Matching**: Automatic plan recommendations based on customer eligibility criteria.
- **Dashboard Analytics**: Top-level metrics overview for total pipeline coverage, active advisors, and leads.

---

## 🚀 Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 💻 Local Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` or `yarn`

### Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/isumenuka/securelife-insurance-crm.git
   cd securelife-insurance-crm
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

4. **Build for Production**
   ```bash
   npm run build
   ```

---

## 📁 Repository Structure

```
securelife-insurance-crm/
├── docs/
│   ├── IT Internship Assignment.md  # Original assignment requirements
│   └── PROMPTS.md                   # Master prompt & prompt documentation log
├── public/
│   └── shield.svg                   # Brand favicon & assets
├── src/
│   ├── data/                        # Mock seed dataset (plans, leads, advisors)
│   ├── types/                       # TypeScript interfaces & types
│   ├── App.tsx                      # Main app shell & router switcher
│   ├── index.css                    # Tailwind CSS & custom design system
│   └── main.tsx                     # Entry point
├── index.html                       # HTML root document
├── package.json                     # Project dependencies & scripts
├── tsconfig.json                    # TypeScript configuration
└── README.md                        # Documentation & setup guide
```

---

## 📑 Prompt Documentation

Detailed logs of the Master Prompt and iterative prompt specifications used during development can be found in [`docs/PROMPTS.md`](./docs/PROMPTS.md).

---

## 📜 License

This project is created for the **IT Internship Assignment** for SecureLife Insurance PLC. All rights reserved.
