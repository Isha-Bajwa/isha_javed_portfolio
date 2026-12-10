# Isha Javed — Personal Portfolio

> **Live Portfolio:** [https://ishajaved-portfolio.netlify.app/](https://ishajaved-portfolio.netlify.app/)

A modern, responsive static portfolio built for **Isha Javed** — a B.S. Computer Science student at Mehran University of Engineering and Technology (MUET) and an **Aspiring AI & Cybersecurity Professional**.

Designed around a cosmic-purple (`#110720`) frosted-glass aesthetic with `Poppins` typography, custom SVG project architecture previews, smooth scroll-spy navigation, and zero external build dependencies.

---

## Highlights & Sections

- **Hero & Profile (`#home`)**: Circular framed portrait, intro statement (*"I am an Aspiring AI & Cybersecurity Professional"*), B.S. Computer Science degree overview, and direct links to CV, Certificates, GitHub, and LinkedIn.
- **Work Experience & Focus (`#experience`)**: Highlights from **TechBiz Security Academy** (SOC Analyst Intern — With Distinction, `CERT-2026-00198`), **Boston Consulting Group (BCG)** GenAI Virtual Experience, **MUET B.S. Computer Science**, and hackathon engineering.
- **Skills Ecosystem (`#about`)**: Custom orbital skills visualization (`images/skills-orbit.svg`) paired with categorized skill groups across *Security & Operations*, *Cloud & DevSecOps*, *AI, ML & Data*, and *Languages & CS*.
- **Featured Projects (`#projects`)**: Alternating frosted-glass showcases with bespoke SVG UI/architecture previews for:
  - **AEGIS** — AI Cyber Threat Intelligence Platform ([Live App](https://ckyx4g6cwqv7qvcpuqgxph.streamlit.app/) · [Demo Video](https://docs.google.com/videos/d/16Muzp9ZarKJLBW6aLC2FG-q2khWGambrHiFM_78xRhc/play?usp=sharing) · [Repo](https://github.com/Isha-Bajwa/Aegis))
  - **Automated Security Scanning CI/CD Pipeline** ([Repo](https://github.com/Isha-Bajwa/automated-security-pipeline))
  - **SmartMail** — Privacy-First AI Email Agent
  - Filterable archive for **DecodeLabs AI/ML & CV Suite**, **PyFlow**, **Listo**, and **KeySprint**.
- **Certifications & Distinctions (`#certifications`)**: Verified credentials from TechBiz Security Academy, NCEAC–HEC, HP LIFE, BCG X, Google, Harvard CS50x, and Stanford Code in Place.
- **Contact & Direct Email (`#contact`)**: One-click email copy (`ishabajwa001@gmail.com`) and an interactive message composer supporting both Gmail Web and local email clients.

---

## Project Structure

```text
isha_javed_portfolio/
├── css/
│   ├── style.css                  # Design tokens, layout, glassmorphism & responsive rules
│   └── interactive.css            # Selection & toast notification styles
├── images/
│   ├── profile.jpg                # Hero portrait
│   ├── favicon.svg                # Custom IJ monogram icon
│   ├── skills-orbit.svg           # Custom skills ecosystem graphic
│   ├── figma/                     # Visual accents (glow, arrow, circle, 3D cards)
│   └── projects/                  # Custom project previews (AEGIS, CI/CD, SmartMail)
├── js/
│   └── script.js                  # Scroll-spy, progress bar, project filters & contact form
├── index.html                     # Single-page portfolio entry point
├── .gitignore                     # Deployment & local IDE exclusions
└── README.md                      # Project documentation
```

---

## Tech Stack

- **Markup & Styling**: Semantic HTML5, CSS3 (Custom Properties, Grid, Flexbox, Backdrop Blur)
- **Interactivity**: Vanilla ES6+ JavaScript (`IntersectionObserver` scroll-reveal & scroll-spy)
- **Typography & Icons**: Google Fonts (`Poppins`), Font Awesome 6, custom inline & standalone SVGs

---

## Local Preview & Deployment

No build step or package manager is required.

### Run Locally
```bash
python -m http.server 8080
```
Then open `http://localhost:8080/index.html`.

### Deploy
- **Netlify**: Connect this repository with build command left blank and publish directory `.` (live at [ishajaved-portfolio.netlify.app](https://ishajaved-portfolio.netlify.app/)).
- **GitHub Pages / Vercel**: Serve directly from the `main` branch root (`.`).

---

## Connect

- **Live Portfolio**: [ishajaved-portfolio.netlify.app](https://ishajaved-portfolio.netlify.app/)
- **GitHub**: [github.com/Isha-Bajwa](https://github.com/Isha-Bajwa)
- **LinkedIn**: [linkedin.com/in/isha-javed-675735387](https://www.linkedin.com/in/isha-javed-675735387/)
- **CV / Resume**: [View on Google Drive](https://drive.google.com/file/d/1D8G_C4IUxmQCAVu00biIcN0ieT9omW17/view?usp=sharing)
- **Certificates**: [View Certificate Archive](https://drive.google.com/file/d/19Qi5_CVrnrokSFlBoUHmQojytIT5xGJV/view?usp=sharing)
- **Email**: `ishabajwa001@gmail.com`
