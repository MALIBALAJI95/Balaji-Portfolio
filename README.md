# 🎬 Cinematic Streaming-Style Developer Portfolio

> **A high-impact, open-source developer portfolio template inspired by modern streaming platforms.**  
> Built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-E50914?style=for-the-badge&logo=githubpages&logoColor=white)](https://malibalaji95.github.io/netflix-style-portfolio/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

---

## ✨ Why This Template?

Forget boring static resumes. Present your engineering journey, technical systems, and work history as an **interactive streaming series**:

- **🎬 Cinematic Intro Sequence:** Animated typographic reveal with `Escape` skip and session persistence (respects `prefers-reduced-motion`).
- **👤 "Who's Exploring?" Profile Picker:** Tailored viewer modes (*Recruiter*, *Developer*, *Explorer*) that adapt focus without fake logins.
- **🎞️ 3D Perspective Project Carousel:** Smooth horizontal drag/scroll rail featuring glowing radial color themes (Amber, Cyan, Crimson, Purple, Emerald), custom SVG vector illustrations, and floating hover badges.
- **🔍 Deep-Dive Architecture Modals:** Keyboard-accessible project overlays detailing Problem Statements, Proposed Solutions, System Architecture, and GitHub links.
- **📺 Seasons & Episodes Timeline:** Chronological career storytelling structured into episodic Seasons.
- **⚡ Technical Arsenal & Experience:** Clean categorized tech stack (no arbitrary percentage bars) paired with measurable production impact.
- **📄 Built-in Printable CV:** High-density resume modal with one-click Print / Save PDF support.
- **🚀 Zero-Config Auto-Deploy:** Ready out of the box for **GitHub Pages** (via included GitHub Actions workflow) and **Vercel**.

---

## 🛠️ Fork & Customize in 5 Minutes

Anyone can fork this repository and launch their own streaming-style portfolio:

### Step 1: Fork & Clone
Click the **Fork** button at the top-right of this repository, then clone your fork locally:
```bash
git clone https://github.com/<your-username>/netflix-style-portfolio.git
cd netflix-style-portfolio
npm install
```

### Step 2: Update Your Data (Single File!)
All personal information, projects, experience, skills, and achievements live in **one centralized file**:
👉 [`src/data/portfolio.ts`](src/data/portfolio.ts)

Open `src/data/portfolio.ts` and customize:
- `PERSONAL_INFO`: Your name, title, bio, email, GitHub, LinkedIn, and education.
- `FEATURED_PROJECTS`: Your projects, color themes (`amber`, `cyan`, `red`, `purple`, `emerald`, etc.), custom `iconType`, tech stack, and links.
- `JOURNEY_SEASONS`: Your career milestones broken into Seasons and Episodes.
- `WORK_EXPERIENCE`, `SKILL_GROUPS`, and `ACHIEVEMENTS`.

### Step 3: Preview Locally
```bash
npm run dev
```
Open `http://localhost:3000` to see your customized portfolio live.

### Step 4: Deploy for Free
- **GitHub Pages (Automatic):** Simply go to your forked repo's **Settings → Pages → Source: GitHub Actions**. Every push to `main` automatically builds and publishes your site!
- **Vercel:** Import your forked repository on [vercel.com/new](https://vercel.com/new) and click **Deploy**.

---

## 📂 Project Structure

```
├── .github/workflows/deploy.yml  # Automated GitHub Pages deployment
├── src/
│   ├── components/
│   │   ├── intro/                # Cinematic opening sequence
│   │   ├── profiles/             # "Who's exploring?" viewer selector
│   │   ├── navigation/           # Sticky glassmorphism navbar
│   │   ├── hero/                 # Billboard hero section
│   │   ├── projects/             # 3D carousel, SVG graphics & detail modals
│   │   ├── journey/              # Seasons & Episodes career timeline
│   │   ├── skills/               # Categorized technical arsenal
│   │   ├── experience/           # Production experience cards
│   │   ├── achievements/         # Milestones & leadership
│   │   ├── resume/               # Printable CV modal
│   │   └── contact/              # Contact console & footer
│   ├── data/portfolio.ts         # 👈 Edit this file to customize everything!
│   ├── types/index.ts            # TypeScript interfaces
│   └── App.tsx                   # Main orchestrator
├── LICENSE                       # Open-source MIT License
├── vercel.json                   # SPA routing rules for Vercel
└── vite.config.ts                # Configured with relative base paths
```

---

## 🤝 Contributing

Contributions, new card SVG illustrations, and visual enhancements are always welcome! Feel free to open an issue or submit a pull request.

---

## 📄 License

This project is open source under the **MIT License**. See [LICENSE](./LICENSE) for details.  
*(If you use this template, a ⭐ star on the repository is appreciated!)*
