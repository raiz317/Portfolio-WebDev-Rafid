# Rafid Faiz Putra — Developer Portfolio

Portfolio website built with **React + Vite + Tailwind CSS v4**. Includes responsive desktop/mobile navigation, Indonesian/English content, persistent light/dark themes, section-aware active navigation, typewriter hero text, scroll reveal animations, and local image fallbacks.

## Requirements

- Node.js `20.19+` or `22.12+`
- npm (comes with Node.js)

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Add your images

Put the following files in `public/images/` (filenames are case-sensitive):

| Filename | Used for |
| --- | --- |
| `MyFoto.png` | Hero profile photo |
| `Instockflow.png` | Inventory management project |
| `homepage.png` | Property sales project |
| `books.png` | Library catalog project |
| `budget.png` | Expense & budget project |
| `nusantaracare.png` | NusantaraCare project |

A neutral `placeholder.svg` is included and is shown automatically when one of these files is unavailable.

## Customize content and links

All portfolio content is centralized in `src/data/portfolio.js`. Text intended for translation uses `{ id, en }` objects. Update both language values when editing bilingual content.

- Resume URL: `portfolio.header.resumeUrl`
- Profile and GitHub: `portfolio.home`
- Education and biography: `portfolio.about`
- Internship: `portfolio.experience`
- Skills: `portfolio.skills`
- Project details and image names: `portfolio.projects`
- Contact and social links: `portfolio.contact`

**WhatsApp:** the supplied URL did not include a phone number, so the project currently uses `https://wa.me/` as a placeholder. Replace it with `https://wa.me/<country-code><phone-number>` (digits only; for Indonesia use `62`, without the leading zero) to open a direct chat.

## Preferences and motion

Theme and language preferences are stored in `localStorage` under `rafid-theme` and `rafid-language`. The initial theme is applied in `index.html` before React renders to prevent a theme flash. Scroll reveal and typewriter motion respect the browser's `prefers-reduced-motion` setting.

## Project structure

```text
rafid-portfolio/
├── public/
│   └── images/
│       ├── placeholder.svg
│       └── README.md
├── src/
│   ├── components/
│   │   ├── ImageWithFallback.jsx
│   │   ├── Navbar.jsx
│   │   ├── Reveal.jsx
│   │   └── SectionHeading.jsx
│   ├── context/
│   │   └── PortfolioContext.jsx
│   ├── data/
│   │   └── portfolio.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useTypewriter.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```
