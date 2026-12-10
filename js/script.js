document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initScrollProgressAndTop();
    initScrollSpy();
    renderMoreProjects();
    initProjectFilters();
    initCopyButtons();
    initContactForm();
    setupScrollReveal();
});

/* ==========================================================================
   Project Archive Data (More Projects Grid + Projects Page)
   ========================================================================== */
const archiveProjects = [
    {
        id: 'aegis',
        title: 'AEGIS — AI Cyber Threat Intelligence Platform',
        category: 'security',
        categoryLabel: 'Cybersecurity & AI',
        context: 'Build City Hackathon · 2026',
        featured: true,
        description:
            'Explainable threat investigation platform combining VirusTotal, URLhaus, and AbuseIPDB with a 21-feature RandomForest phishing classifier, NetworkX Threat Graph, MITRE ATT&CK mapping, and STIX 2.1 / PDF exports.',
        concepts: ['Python', 'FastAPI', 'Streamlit', 'scikit-learn', 'MITRE ATT&CK'],
        links: [
            { label: 'Live App', url: 'https://ckyx4g6cwqv7qvcpuqgxph.streamlit.app/', icon: 'fa-solid fa-arrow-up-right-from-square' },
            { label: 'Demo Video', url: 'https://docs.google.com/videos/d/16Muzp9ZarKJLBW6aLC2FG-q2khWGambrHiFM_78xRhc/play?usp=sharing', icon: 'fa-solid fa-play' },
            { label: 'GitHub', url: 'https://github.com/Isha-Bajwa/Aegis', icon: 'fa-brands fa-github' }
        ]
    },
    {
        id: 'security-pipeline',
        title: 'Automated Security Scanning CI/CD Pipeline',
        category: 'security',
        categoryLabel: 'DevSecOps & Cloud',
        context: 'Hacktoberfest · 2026',
        featured: true,
        description:
            'Automated DevSecOps workflow running Semgrep (SAST), Trivy (SCA & container), and Gitleaks on every commit with a Python policy gate and keyless AWS OIDC deployment to ECR, Inspector, and S3.',
        concepts: ['GitHub Actions', 'Semgrep', 'Trivy', 'Gitleaks', 'AWS OIDC'],
        links: [
            { label: 'GitHub', url: 'https://github.com/Isha-Bajwa/automated-security-pipeline', icon: 'fa-brands fa-github' }
        ]
    },
    {
        id: 'smartmail',
        title: 'SmartMail — AI Email Agent',
        category: 'ai',
        categoryLabel: 'AI & Privacy',
        context: 'AI Engineering',
        featured: true,
        description:
            'Privacy-first Gmail client over IMAP/SMTP that categorizes threads, summarizes messages, and drafts replies with Gemini 2.5 Flash while keeping credentials local in .env.',
        concepts: ['Python', 'Streamlit', 'Gemini 2.5 Flash', 'IMAP/SMTP'],
        links: [
            { label: 'GitHub Profile', url: 'https://github.com/Isha-Bajwa', icon: 'fa-brands fa-github' }
        ]
    },
    {
        id: 'decodelabs',
        title: 'DecodeLabs AI, ML & Computer Vision Suite',
        category: 'ai',
        categoryLabel: 'AI, ML & CV',
        context: 'DecodeLabs Internship',
        featured: false,
        description:
            'Four Python systems spanning RuleWise (pure-Python rule chatbot), Iris ML classification (96.67% KNN), Career Compass (TF-IDF + Cosine Similarity), and a Tesseract OCR + OpenCV Haar Cascade pipeline.',
        concepts: ['Python', 'scikit-learn', 'TF-IDF', 'OpenCV', 'Tesseract OCR'],
        links: [
            { label: 'GitHub', url: 'https://github.com/Isha-Bajwa/decodelabs_tasks', icon: 'fa-brands fa-github' }
        ]
    },
    {
        id: 'pyflow',
        title: 'PyFlow — Code Editor & Flowchart Visualizer',
        category: 'software',
        categoryLabel: 'Software & EdTech',
        context: 'Flask Web App',
        featured: false,
        description:
            'Interactive teaching tool that executes Python code server-side and converts execution logic into color-coded control-flow flowcharts for learners.',
        concepts: ['Python', 'Flask', 'JavaScript'],
        links: [
            { label: 'GitHub Profile', url: 'https://github.com/Isha-Bajwa', icon: 'fa-brands fa-github' }
        ]
    },
    {
        id: 'listo',
        title: 'Listo — Modern To-Do Web App',
        category: 'software',
        categoryLabel: 'Frontend & UX',
        context: 'Vercel Live',
        featured: false,
        description:
            'Glassmorphic task manager built with Vanilla ES6+ JavaScript and Vite featuring inline editing, smart filtering (All/Active/Completed), live progress tracking, and persistent localStorage.',
        concepts: ['HTML5', 'CSS3', 'JavaScript', 'Vite'],
        links: [
            { label: 'Live Demo', url: 'https://listo-application.vercel.app/', icon: 'fa-solid fa-arrow-up-right-from-square' },
            { label: 'GitHub', url: 'https://github.com/Isha-Bajwa/Listo_application', icon: 'fa-brands fa-github' }
        ]
    },
    {
        id: 'keysprint',
        title: 'KeySprint — Typing Speed & Accuracy Tester',
        category: 'software',
        categoryLabel: 'Python GUI',
        context: 'Stanford Code in Place',
        featured: false,
        description:
            'Stanford Code in Place final project that measures live typing speed (WPM) and character-by-character accuracy with instant performance ratings.',
        concepts: ['Python', 'graphics.py', 'GUI'],
        links: [
            { label: 'GitHub', url: 'https://github.com/Isha-Bajwa/KeySprint', icon: 'fa-brands fa-github' }
        ]
    }
];

function renderMoreProjects(filter = 'all') {
    const container = document.querySelector('.projects-grid');
    if (!container) return;

    const showAll = container.dataset.includeFeatured === 'true';
    const baseList = showAll ? archiveProjects : archiveProjects.filter(p => !p.featured);
    const filtered = filter === 'all' ? baseList : baseList.filter(p => p.category === filter);

    container.innerHTML = filtered.map(project => `
        <article class="project-card reveal">
            <div class="project-card-top">
                <span>${escapeHTML(project.categoryLabel)}</span>
                <span>${escapeHTML(project.context)}</span>
            </div>
            <h3>${escapeHTML(project.title)}</h3>
            <p>${escapeHTML(project.description)}</p>
            <div class="project-tech-row">
                ${project.concepts.map(c => `<span class="project-tech-chip">${escapeHTML(c)}</span>`).join('')}
            </div>
            <div class="project-card-links">
                ${project.links.map(link => `
                    <a href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer">
                        <i class="${escapeHTML(link.icon)}"></i> ${escapeHTML(link.label)}
                    </a>
                `).join('')}
            </div>
        </article>
    `).join('');

    setupScrollReveal();
}

function initProjectFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    if (!buttons.length) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMoreProjects(btn.getAttribute('data-filter') || 'all');
        });
    });
}

/* ==========================================================================
   Mobile Navigation
   ========================================================================== */
function initMobileNav() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('header nav');
    if (!toggle || !nav) return;

    const closeNav = () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        const icon = toggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
    };

    toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        const icon = toggle.querySelector('i');
        if (icon) icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });

    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('open')) closeNav();
    });
}

/* ==========================================================================
   Scroll Reveal
   ========================================================================== */
function setupScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
        items.forEach(el => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    items.forEach(el => observer.observe(el));
}

/* ==========================================================================
   Copy Email & Toast
   ========================================================================== */
function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy');
            if (!value) return;
            try {
                await navigator.clipboard.writeText(value);
                showToast(`Copied: ${value}`);
            } catch {
                showToast(`Email: ${value}`);
            }
        });
    });
}

/* ==========================================================================
   Scroll Progress Bar & Back to Top
   ========================================================================== */
function initScrollProgressAndTop() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.prepend(bar);

    const topBtn = document.querySelector('.back-to-top');

    const update = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        bar.style.width = `${pct.toFixed(2)}%`;

        if (topBtn) {
            if (window.scrollY > 420) {
                topBtn.classList.add('show');
            } else {
                topBtn.classList.remove('show');
            }
        }
    };

    if (topBtn) {
        topBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
}

/* ==========================================================================
   Scroll-Spy Active Navbar Highlighting
   ========================================================================== */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('header nav a[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    const setActive = (id) => {
        navLinks.forEach(link => {
            const match = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', match);
        });
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActive(entry.target.id);
                }
            });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(sec => observer.observe(sec));
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const status = document.getElementById('form-status');
    const gmailLink = document.getElementById('gmail-compose-link');
    const mailtoLink = document.getElementById('mailto-compose-link');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = (form.querySelector('#contact-name')?.value || '').trim();
        const email = (form.querySelector('#contact-email')?.value || '').trim();
        const subject = (form.querySelector('#contact-subject')?.value || '').trim() || 'Portfolio Inquiry';
        const message = (form.querySelector('#contact-message')?.value || '').trim();

        if (!name || !email || !message) {
            showToast('Please fill in your name, email, and message.');
            return;
        }

        const body = `Hi Isha,\n\n${message}\n\nBest regards,\n${name} (${email})`;
        const mailtoURL = `mailto:ishabajwa001@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=ishabajwa001@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        if (gmailLink) gmailLink.href = gmailURL;
        if (mailtoLink) mailtoLink.href = mailtoURL;
        if (status) status.classList.add('show');

        showToast('Message draft ready!');
        window.location.href = mailtoURL;
    });
}

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
