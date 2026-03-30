# Heni Tailor — Frontend Developer Portfolio

A production-ready, responsive portfolio website built with **React** to showcase frontend development skills.

## 🚀 Live Demo
> Open `portfolio.html` directly in any browser — zero dependencies needed.

## ✨ Features

| Feature | Details |
|---|---|
| ⚛️ React 18 | Functional components + Hooks |
| 🎨 Dark editorial theme | Deep navy + orange accent |
| ✍️ Typewriter effect | Custom `useTypewriter` hook |
| 🎯 Scroll reveal | `IntersectionObserver`-based `useScrollReveal` |
| 📊 Animated skill bars | CSS + IO-triggered transitions |
| 📱 Fully responsive | Mobile hamburger menu, fluid grids |
| 🧩 Reusable components | `SectionHeader`, `SkillBar`, `Navbar`, etc. |
| 📬 Contact form | With loading state + success feedback |
| 🏎️ Fast | No build step — runs directly in browser |

## 📁 Project Structure

```
portfolio/
├── portfolio.html           # ← Standalone demo (open in browser)
│
└── src/                     # ← Vite project source files
    ├── App.jsx
    ├── data/
    │   └── portfolioData.js
    ├── hooks/
    │   ├── useTypewriter.js
    │   ├── useScrollReveal.js
    │   └── useActiveSection.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Experience.jsx
        ├── Projects.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## 🔧 Convert to Vite Project

```bash
# 1. Scaffold a Vite + React project
npm create vite@latest heni-portfolio -- --template react
cd heni-portfolio

# 2. Install Tailwind (optional — portfolio uses inline styles + CSS vars)
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 3. Install React Router if needed
npm install react-router-dom

# 4. Copy component files from src/ into your new project
# 5. Run the dev server
npm run dev
```

## 🎨 Design Decisions

- **Color palette:** `#080810` bg · `#F97316` accent · `#F1F5F9` text
- **Typography:** Bebas Neue (display) + Plus Jakarta Sans (body)
- **Animations:** Pure CSS keyframes + IntersectionObserver — no animation libraries needed
- **Layout:** CSS Grid with `auto-fit / minmax` for natural responsiveness

## 📝 Customise

1. Edit the `DATA` section at the top of `portfolio.html` (or `src/data/portfolioData.js`)
2. Replace `#` hrefs in `PROJECTS` with real GitHub/live URLs
3. Update LinkedIn/GitHub URLs in `SOCIAL`
4. Add a real resume PDF and link the "Download Resume" button

## 🌐 Deploy

| Platform | Command |
|---|---|
| **GitHub Pages** | Push `portfolio.html` → enable Pages in Settings |
| **Netlify** | Drag & drop the file at netlify.com/drop |
| **Vercel** | `vercel --prod` from the Vite project root |

---

Built with ❤️ by **Heni Tailor** · Pickering, Ontario 🍁
