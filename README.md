# BALAJI — THE ENGINEERING SERIES
> A Premium Cinematic Developer Portfolio Inspired by a Streaming Platform

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.11-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)

Designed and architected for **Balaji Jyotiram Mali** — AI Engineer, Applied Machine Learning Specialist, Generative AI Researcher, and Software Developer based in Bengaluru, India.

- **LinkedIn:** [linkedin.com/in/balaji-mali0905](https://www.linkedin.com/in/balaji-mali0905/)
- **GitHub:** [github.com/MALIBALAJI95](https://github.com/MALIBALAJI95)
- **Portfolio:** [balaji-mali095.lovable.app](https://balaji-mali095.lovable.app/)

---

## 🎬 Concept & Cinematic Architecture

This portfolio breaks away from conventional developer resumes by structuring Balaji’s journey, technical capabilities, and project footprint as an original **Netflix-style streaming series**:

- **Cinematic Intro:** Typographic title reveal (*"BALAJI — THE ENGINEERING SERIES"*), skippable with `Escape`, session-cached, and respecting `prefers-reduced-motion`.
- **"Who's Exploring?" Profile Picker:** Audience-tailored perspectives (Recruiter, Developer, Explorer) that highlight relevant sections and focus areas without requiring accounts.
- **Billboard Hero:** Full-bleed streaming billboard featuring live badges (*99% Match, 4 Seasons, 4K Ultra HD*), location coordinate (*Bengaluru, India*), and fast-action CTAs.
- **Cinema-Grade Horizontal Carousel Rail:** 3D perspective scrollable rail featuring glowing custom vector illustrations (Payment Gateway credit cards, Multi-Tenant app grids, Cyber AI shields, RAG query graphs), vibrant ambient theme colors (Amber, Cyan, Red, Purple, Emerald), and hover cursor badge ("VIEW").
- **Featured Systems:**
  - **Payment Gateway System:** Full-stack UPI & card payment gateway built around a strict deterministic state machine with Redis distributed mutex locks.
  - **Multi-Tenant SaaS Platform:** Shared-database multi-tenancy with strict PostgreSQL Row-Level Security (RLS) tenant isolation and 4-tier JWT/RBAC.
  - **Sentinel AI — Intrusion Detection:** Deep learning threat detection engine identifying network flow anomalies in real time.
  - **VeriWeave — Grounded RAG:** Adaptive multi-path retrieval engine with hybrid vector/BM25 indexing and citation verification.
  - **ClinicalBERT — Medical ICD Coding:** Domain-adapted transformer classifier automating ICD medical code prediction from clinical summaries.
  - **PropSeekr Matching Engine:** Real-time property-broker matchmaking engine running on AWS ECS with automated CI/CD slashing deployment overhead by 80%.
  - **Ganit-Mitra (गणित-मित्र):** 100% offline, voice-first Marathi mathematics learning application for rural students.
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
│   │   ├── projects/         # 3D horizontal carousel, card graphics & modals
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

### 1. Installation
```bash
npm install
```

### 2. Local Development
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 3. Production Build
```bash
npm run build
```

---

## 🌐 Vercel Deployment
The repository includes `vercel.json` configured for SPA routing. Connect the repository in Vercel with framework preset **Vite** and deploy directly.
