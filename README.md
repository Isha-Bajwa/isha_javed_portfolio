# Isha Javed — Computer Science Portfolio

A responsive, zero-dependency static portfolio built for **Isha Javed**, a B.S. Computer Science student at Mehran University of Engineering and Technology (MUET). Adapted from the `#110720` Figma cosmic-purple template with custom project architecture/UI previews, scroll-spy navigation, and category filtering.

## Project Structure

```text
isha_javed_portfolio-main/
├── css/
│   ├── style.css          # Core #110720 Figma design system & responsive rules
│   └── interactive.css    # Selection & toast notification styles
├── images/
│   ├── profile.jpg        # Hero profile portrait
│   ├── favicon.svg        # Custom IJ monogram favicon
│   ├── skills-orbit.svg   # Custom skills ecosystem orbit
│   ├── figma/             # Visual accents (glow, arrow, circle, 3D cards)
│   └── projects/          # Custom project UI previews (AEGIS, CI/CD, SmartMail)
├── js/
│   └── script.js          # Scroll-spy, progress bar, project filters, copy toast
├── index.html             # Complete single-page portfolio
├── .gitignore             # Clean deployment exclusions
└── README.md
```

## Deploy (Zero Build Step)

Because this is a pure static HTML/CSS/JS site with relative asset paths, it deploys directly with no build command required:

- **GitHub Pages**: Push to a GitHub repository → *Settings → Pages → Deploy from branch (`main` / root)*.
- **Netlify**: Drag and drop the folder or connect the repository (Publish directory: `.`, Build command: *(leave blank)*).
- **Vercel**: Import the repository as *Other / Static* (Output directory: `.`).

### Local Preview

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/index.html`.

## Connect

- **GitHub**: [github.com/Isha-Bajwa](https://github.com/Isha-Bajwa)
- **LinkedIn**: [linkedin.com/in/isha-javed-675735387](https://www.linkedin.com/in/isha-javed-675735387/)
- **CV / Resume**: [View CV on Google Drive](https://drive.google.com/file/d/1D8G_C4IUxmQCAVu00biIcN0ieT9omW17/view?usp=sharing)
- **Certificates**: [View Certificate Archive](https://drive.google.com/file/d/19Qi5_CVrnrokSFlBoUHmQojytIT5xGJV/view?usp=sharing)
- **Email**: `ishabajwa001@gmail.com`
