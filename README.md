# BALAJI — THE ENGINEERING SERIES
> A Premium Cinematic Developer Portfolio Inspired by a Streaming Platform

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.11-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)

Designed and architected for **Balaji Jyotiram Mali** — AI Engineer, Applied Machine Learning Specialist, Generative AI Researcher, and Software Developer based in Bengaluru, India.

---

## 🎬 Concept & Cinematic Architecture

This portfolio breaks away from conventional developer resumes by structuring Balaji’s journey, technical capabilities, and project footprint as an original **Netflix-style streaming series**:

- **Cinematic Intro:** Typographic title reveal (*"BALAJI — THE ENGINEERING SERIES"*), skippable with `Escape`, session-cached, and respecting `prefers-reduced-motion`.
- **"Who's Exploring?" Profile Picker:** Audience-tailored perspectives (Recruiter, Developer, Explorer) that highlight relevant sections and focus areas without requiring accounts.
- **Billboard Hero:** Full-bleed streaming billboard featuring live badges (*99% Match, 4 Seasons, 4K Ultra HD*), location coordinate (*Bengaluru, India*), and fast-action CTAs.
- **Horizontal Project Carousels:** Categorized rows (*Core AI & Deep Learning*, *Cloud & Distributed Systems*, *Social Impact & Accessible EdTech*) with hover zoom, poster badges, and interactive specs.
- **Project Detail Overlays:** Keyboard-accessible modal with in-depth problem statements, proposed solutions, architecture flows, tech stacks, and quantifiable benchmarks.
- **My Journey (Seasons & Episodes):** 4 episodic seasons spanning university foundations (Season 1), medical transformer NLP (Season 2), AWS production systems (Season 3), and multi-path grounded RAG (Season 4).
- **Technical Arsenal:** Filterable engineering capability matrix categorized cleanly without fake percentage bars.
- **Experience Timeline:** Production credits timeline detailing roles at PropSeekr, RV University, ThriveTogether, and Dhee Center.
- **Curriculum Vitae / Printable Resume:** Complete, printable, high-density CV modal with direct print and PDF export capabilities.
- **Contact Console:** *"LET'S BUILD SOMETHING INTELLIGENT"* direct communication hub with one-click clipboard copying and dispatch transmission form.

---

## 🛠️ Tech Stack

- **Framework:** React 18 + TypeScript
- **Bundler & Build Tool:** Vite
- **Styling:** Tailwind CSS (Custom streaming tokens: `#080808`, `#141414`, `#1C1C1C`, `#E50914`)
- **Typography:** Bebas Neue (Cinematic titles), Space Grotesk (Brand headers), Inter (Body)
- **Animations:** Framer Motion
- **Icons:** Lucide React

---

## 📂 Project Structure

```
Balaji-Portfolio/
├── public/
│   └── (static assets & icons)
├── src/
│   ├── components/
│   │   ├── common/           # Footer & shared utilities
│   │   ├── navigation/       # Glassmorphism navbar with mobile drawer
│   │   ├── intro/            # Cinematic typographic intro sequence
│   │   ├── profiles/         # "Who's exploring?" profile selector
│   │   ├── hero/             # Billboard hero with live streaming badges
│   │   ├── projects/         # Horizontal carousels & detail modals
│   │   ├── journey/          # 4-Season episodic career timeline
│   │   ├── skills/           # Categorized technical arsenal
│   │   ├── experience/       # Production experience timeline
│   │   ├── achievements/     # Verified awards & appointments
│   │   ├── resume/           # Printable curriculum vitae sheet
│   │   └── contact/          # Direct outreach & dispatch console
│   ├── data/
│   │   └── portfolio.ts      # Centralized source of truth
│   ├── types/
│   │   └── index.ts          # Strictly typed data interfaces
│   ├── utils/
│   │   └── index.ts          # Style merging and motion helpers
│   ├── App.tsx               # Orchestrator component
│   ├── index.css             # Tailwind base & custom scrollbars
│   └── main.tsx              # Application entry point
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json               # SPA routing configuration
└── vite.config.ts
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v22.23.3)
- npm 9+

### 1. Installation
```bash
npm install
```

### 2. Local Development
Start the local development server:
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 3. Production Build
Compile and bundle static assets for production:
```bash
npm run build
```
The output will be placed in the `dist/` directory.

### 4. Production Preview
Preview the production build locally:
```bash
npm run preview
```

---

## 🌐 Vercel Deployment

This project is 100% static and pre-configured for instant deployment on Vercel:

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: complete Balaji - The Engineering Series cinematic portfolio"
   git branch -M main
   git remote add origin https://github.com/MALIBALAJI95/<repo-name>.git
   git push -u origin main
   ```
2. Import the repository in [Vercel](https://vercel.com).
3. Framework Preset: **Vite**.
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click **Deploy**.

The included `vercel.json` ensures all client-side routes and deep links resolve smoothly without 404s.

---

## 🔒 Source Integrity & Clean-Room Assurance
All biographical details, academic records (RV University B.Sc. Hons. Data Science 2023–2027), work experience (PropSeekr, ThriveTogether, Dhee Center), and project technical details (VeriWeave, ClinicalBERT, PropSeekr, CropRadar, Ganit-Mitra, GI Connect) have been verified directly from Balaji's authentic portfolio (`balaji-mali095.lovable.app`) and public developer profiles. No external proprietary code was copied.
