<div align="center">

# `sofyan.site`

**A central hub for Achmad Sofyan Pratama's work, professional profile, and digital presence.**

[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com/)
[![Motion](https://img.shields.io/badge/Motion-15-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)

</div>

---

## ✨ Overview

**sofyan.site** is a minimalist, dark-first personal landing hub built with React, TypeScript, and modern motion libraries. It pairs kinetic typography on the welcome screen with a smooth GSAP-powered circular reveal profile card and quick links to social profiles and portfolio work.

## 🚀 Key Features

- **Kinetic Welcome Screen** — Word-by-word staggered entrance animation powered by `motion/react` with a spring-animated highlight hover trigger (`connect`).
- **Animated Profile Card** — Interactive dual-layer card using GSAP `clip-path` circular reveal transitions on hover and focus.
- **Matching Portfolio CTA** — Pill button (`PortfolioLinkButton`) featuring synchronized GSAP circular reveal animations and directional micro-interactions.
- **Seamless View Transitions** — Fluid switching between the intro screen and profile dashboard using `AnimatePresence`.
- **Dark-First Design System** — Built with Tailwind CSS v4, Radix UI primitives, `next-themes`, and crisp monospace typography.
- **Fast Linting & Bundling** — Powered by Vite 8 and Oxlint for rapid development and builds.

## 🛠️ Tech Stack

| Category | Technology |
| --- | --- |
| **Framework** | React 19, TypeScript |
| **Build Tool** | Vite 8 (`@vitejs/plugin-react`) |
| **Styling** | Tailwind CSS v4, `class-variance-authority`, `clsx`, `tailwind-merge` |
| **Animations** | GSAP (`@gsap/react`), Motion (`motion/react`) |
| **UI & Icons** | Radix UI Avatar, Lucide React, `next-themes` |
| **Linting** | Oxlint |

## 📁 Project Structure

```text
sofyan-site/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── profile.jpeg
│   ├── components/
│   │   ├── ui/
│   │   │   ├── animated-profile-card.tsx   # GSAP circular-reveal profile card
│   │   │   ├── avatar.tsx                  # Radix UI avatar primitive
│   │   │   ├── card.tsx                    # Base card primitives
│   │   │   ├── hover-link-animation.tsx    # Spring underline-to-fill hover link
│   │   │   └── portfolio-link-button.tsx   # GSAP circular-reveal pill CTA
│   │   ├── dashboard.tsx                   # Profile card, socials & portfolio view
│   │   └── demo.tsx                        # Animated welcome intro screen
│   ├── lib/
│   │   └── utils.ts                        # Class name merge helper (cn)
│   ├── App.tsx                             # Theme provider & view transitions
│   ├── index.css                           # Tailwind v4 & design tokens
│   └── main.tsx                            # Application entry point
├── index.html
├── package.json
└── vite.config.ts
```

## 💻 Getting Started

### Prerequisites

- **Node.js** `>= 20`
- **npm** (or compatible package manager)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Sofyanfyan/sofyan-site.git
cd sofyan-site

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the project |

## 🎨 Customization

- **Profile details, social links, & portfolio URL:** Edit `PORTFOLIO_URL` and `cardData` in [`src/components/dashboard.tsx`](src/components/dashboard.tsx).
- **Welcome message & accent color:** Update `message` and highlight colors in [`src/components/demo.tsx`](src/components/demo.tsx).
- **Profile photo:** Replace [`src/assets/images/profile.jpeg`](src/assets/images/profile.jpeg).

## 👤 Author

**Achmad Sofyan Pratama** — Software Engineer · Web Developer · Open Source Enthusiast  
📍 Gresik, Indonesia

[![GitHub](https://img.shields.io/badge/GitHub-Sofyanfyan-181717?style=flat-square&logo=github)](https://github.com/Sofyanfyan)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Achmad_Sofyan_Pratama-0A66C2?style=flat-square&logo=linkedin)](https://linkedin.com/in/achmad-sofyan-pratama)
[![Instagram](https://img.shields.io/badge/Instagram-@fyanssssss-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://instagram.com/fyanssssss)
[![Chess.com](https://img.shields.io/badge/Chess.com-AchmdSofyan-769656?style=flat-square&logo=chessdotcom&logoColor=white)](https://www.chess.com/member/AchmdSofyan)
