<div align="center">

# Aditi Khandu Sasane — Developer Portfolio

**Computer Engineering Student | Aspiring Software Developer | Technology Enthusiast**

Personal developer portfolio showcasing my technical skills, featured projects, educational journey, verified certificates, and ways to connect with me.

[![React](https://img.shields.io/badge/React-19-8B5CF6?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-06B6D4?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-8B5CF6?style=for-the-badge&logo=javascript&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Custom-06B6D4?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-8B5CF6?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

</div>

---

## About Me

I'm a Second-Year Computer Engineering student at **Smt. Indira Gandhi College of Engineering**, passionate about programming, software development, and exploring new technologies.

My technical interests include **C, Python, JavaScript, HTML, CSS, and full-stack development**. I enjoy building practical projects, solving problems through code, and continuously improving my technical knowledge.

---

## Portfolio Features

- **Dark Futuristic Interface:** Deep navy and near-black surfaces (`#03050B`, `#050711`, `#0A0D19`) paired with electric purple (`#8B5CF6`) and cyan (`#06B6D4`) accents.
- **Animated Hero Section:** Interactive `LetterGlitch` background, sequential `TrueFocus` name reveal, developer workspace illustration, social links, and scroll indicator.
- **About Section:** Concise personal introduction with `BlurText` animated heading reveal.
- **Education & Journey Timeline:** Vertical timeline highlighting Computer Engineering, Higher Secondary Education (HSC), and Secondary School Education (SSC) with `SpotlightCard` effects.
- **Technical Skills Showcase:** Categorized stack covering Programming Languages, Frontend Development, Backend Development, Databases, Development Tools, and Core Concepts.
- **Featured Projects:** Alternating showcase for **CivicLens AI** and **VenueVault**, including project previews and an accessible project details modal.
- **Certificates Section:** Verified certificates (**Deloitte Data Analytics Job Simulation** and **Next-Gen AI Architect: Mastering LLMs, RAG and Agentic Workflows**) with **View Certificate** links opening the PDFs in a new tab.
- **Contact & Footer:** Clean two-column connect section with direct **Email**, **GitHub**, and **LinkedIn** links, plus a minimal footer with a **Back to Top** button.
- **Custom Browser Branding:** Custom `Aditi Khandu Sasane | Portfolio` tab title and matching dark-purple `AS` SVG/PNG favicons.
- **Accessibility & Responsiveness:** Responsive layouts for desktop, tablet, and mobile, touch-adapted animations, semantic landmarks, and a navbar motion toggle (`prefers-reduced-motion` support).

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend** | React 19, JavaScript (ES6+), HTML5, Custom CSS3 |
| **Build Tool** | Vite 8 (`@vitejs/plugin-react`) |
| **Animations & Effects** | Motion (`motion`), React Bits (`LetterGlitch`, `TrueFocus`, `BlurText`, `Magnet`, `SpotlightCard`) |
| **Icons & Code Quality** | Lucide React (`lucide-react`), Oxlint (`oxlint`) |
| **Version Control & Hosting** | Git, GitHub, Vercel (deployment target) |

---

## Featured Projects

### CivicLens AI
An AI-powered civic issue reporting platform that helps citizens report local problems, track complaints, and improve transparency through intelligent categorization and analytics.

- **Repository:** [github.com/adiii-design/CivicLens-ai](https://github.com/adiii-design/CivicLens-ai)

### VenueVault
A smart venue and ticketing platform designed to simplify event discovery, venue management, and ticket booking through an intuitive digital experience.

- **Repository:** [github.com/adiii-design/VenueVault](https://github.com/adiii-design/VenueVault)

---

## Project Structure

```text
Aditi-Portfolio/
├── public/
│   ├── documents/          # Certificate PDFs served directly in the browser
│   ├── images/             # Hero laptop illustration and project preview images
│   ├── favicon.png         # 192x192 PNG AS favicon & Apple touch icon
│   ├── favicon.svg         # Scalable SVG AS favicon
│   ├── robots.txt          # Search crawler rules
│   └── sitemap.xml         # Sitemap metadata
├── src/
│   ├── components/
│   │   ├── LetterGlitch/   # Animated character glitch canvas background
│   │   ├── TrueFocus/      # Sequential word focus animation
│   │   ├── reactbits/      # React Bits UI animation primitives
│   │   ├── Button.jsx      # Reusable button component
│   │   ├── Footer.jsx      # Minimal footer with Back to Top control
│   │   ├── Navbar.jsx      # Top navigation bar, menu drawer & motion toggle
│   │   ├── ProjectCard.jsx # Project showcase card & preview
│   │   ├── ProjectModal.jsx# Accessible project details modal
│   │   ├── SkillCard.jsx   # Categorized skill card with icons
│   │   └── SocialIcons.jsx # GitHub and LinkedIn SVG icons
│   ├── context/
│   │   └── MotionContext.jsx # Reduced-motion & touch-device preference provider
│   ├── data/
│   │   ├── education.js    # Education timeline & certificates data
│   │   ├── projects.js     # Featured projects data
│   │   └── skills.js       # Categorized technical skills data
│   ├── sections/
│   │   ├── Hero.jsx        # Landing hero section
│   │   ├── About.jsx       # About Me section
│   │   ├── Journey.jsx     # Education & journey timeline
│   │   ├── Skills.jsx      # Technical skills section
│   │   ├── Projects.jsx    # Featured projects showcase
│   │   ├── Milestones.jsx  # Certificates & recognition section
│   │   └── Contact.jsx     # Two-column connect section
│   ├── styles/             # Modular CSS stylesheets for layout, sections & motion
│   ├── App.jsx             # Root application component
│   └── main.jsx            # Application entry point
├── .gitignore              # Git ignore rules
├── .oxlintrc.json          # Oxlint configuration
├── index.html              # HTML entry point, meta tags & favicon links
├── package.json            # Project metadata, scripts & dependencies
└── vite.config.js          # Vite configuration
```

---

## Installation & Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/adiii-design/Aditi-Portfolio.git
   ```
2. Navigate into the project directory:
   ```bash
   cd Aditi-Portfolio
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Open the local URL shown in your terminal (typically `http://localhost:5173/`) in your browser.

---

## Production Build

Generate an optimized production bundle inside the `dist/` folder:

```bash
npm run build
```

Preview the production build locally before deploying:

```bash
npm run preview
```

---

## Deployment

This portfolio is configured as a static React + Vite single-page application and can be deployed directly on [Vercel](https://vercel.com/):

1. Push the repository to GitHub.
2. Import the `Aditi-Portfolio` repository in [Vercel](https://vercel.com/).
3. Use the default **Vite** framework preset:
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy to receive your live production URL (currently `https://portfolio-iota-sable-1zsywz5j8p.vercel.app/`).

### Google Search Console Sitemap Submission

1. Open [Google Search Console](https://search.google.com/search-console) and add a **URL prefix** property for `https://portfolio-iota-sable-1zsywz5j8p.vercel.app/`.
2. Complete site ownership verification using the HTML tag or DNS method provided by Google Search Console.
3. In the left sidebar, open **Sitemaps**, enter `sitemap.xml` (full URL: `https://portfolio-iota-sable-1zsywz5j8p.vercel.app/sitemap.xml`), and click **Submit**.

---

## Connect With Me

- **Name:** Aditi Khandu Sasane
- **GitHub:** [github.com/adiii-design](https://github.com/adiii-design)
- **LinkedIn:** [linkedin.com/in/aditi-sasane](https://www.linkedin.com/in/aditi-sasane/)
- **Email:** [aditi.ksasane@gmail.com](mailto:aditi.ksasane@gmail.com)
