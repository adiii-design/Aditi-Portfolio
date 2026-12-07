# Aditi Khandu Sasane — Developer Portfolio

Personal developer portfolio showcasing my projects, technical skills, education, and journey as a Computer Engineering student.

## Portfolio Features

- **Responsive Navigation Bar:** Sticky header with active section tracking, smooth scrolling, resume link, and accessible mobile drawer.
- **Hero Section:** Availability indicator, personal introduction, technology interest badges, CTA buttons, social links, and an adaptive profile/abstract developer visual.
- **About Me:** Personal background, four highlight cards (Education, Technical Interests, Growth Mindset, My Vision), and a Beyond Coding subsection.
- **Skills & Technologies:** Categorized technical stack covering Programming Languages, Frontend Development, Backend Development, Databases, Developer Tools, and Core Concepts.
- **Featured Projects Showcase:** Asymmetric gallery highlighting **CivicLens AI**, **VenueVault**, and **Accessora AI**, complete with an accessible project details modal (`Escape` and backdrop close).
- **Education & Certifications:** Vertical education timeline (`Computer Engineering`, `HSC`, `SSC`) and a Certifications subsection.
- **Contact & Footer:** Direct email (`mailto:aditi.ksasane@gmail.com`), GitHub and LinkedIn cards, validated contact form that prepares a pre-filled email draft, and a responsive footer with a Back to Top button.
- **Accessibility & Motion:** Semantic HTML, keyboard-accessible controls, and `prefers-reduced-motion` support across all animations.

## Technologies Used

- **Frontend:** React 19, Vite, JavaScript (ES6+), HTML5, Custom CSS3 (CSS variables, Grid/Flexbox)
- **Icons:** Lucide React & custom inline SVG technology icons
- **Linting:** Oxlint

## Project Structure

```text
Aditi-Portfolio/
├── public/
│   ├── documents/          # Resume & certificate PDFs
│   ├── images/projects/    # Project screenshots
│   ├── favicon.png
│   └── favicon.svg
├── src/
│   ├── components/         # Reusable UI components (Button, Navbar, Footer, SkillCard, ProjectCard, ProjectModal, etc.)
│   ├── data/               # Structured portfolio data (skills.js, projects.js, education.js)
│   ├── sections/           # Page sections (Hero, About, Skills, Projects, Education, Contact)
│   ├── styles/             # Modular CSS stylesheets
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/adiii-design/Aditi-Portfolio.git
   cd Aditi-Portfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Local Development

Start the Vite development server:

```bash
npm run dev
```

Open `http://localhost:5173/` in your browser.

## Production Build

Create an optimized production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment (Vercel)

This project is a single-page Vite + React application (hash-based section navigation, no client-side router needed).

- **Framework Preset:** `Vite`
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

## Author

**Aditi Khandu Sasane**
- GitHub: [https://github.com/adiii-design](https://github.com/adiii-design)
- LinkedIn: [https://www.linkedin.com/in/aditi-sasane/](https://www.linkedin.com/in/aditi-sasane/)
