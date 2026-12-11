import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import ProfileCard from './ProfileCard';
import LetterGlitch from './LetterGlitch';
import '../styles.css';

const projects = [
  { name: 'SKEDYUL', shortName: 'SKEDYUL', type: '01 / ACADEMIC SCHEDULING SYSTEM', description: 'A web and mobile academic scheduling system developed as a capstone for CTU CCICT, with dedicated portals for administrators, department chairs, deans, and faculty.', word: 'SKEDYUL', lineOne: 'Schedules', lineTwo: 'in sync.', tags: 'LARAVEL / PHP / MYSQL', year: 'CTU CCICT', image: '/images/skedyul-preview.png', url: 'https://skedyul-production-jblkxy.laravel.cloud/', stack: 'Laravel / PHP / MySQL', details: ['Built an interactive Schedule Plotter with per-section tabs, draft saving, undo and redo, and a live summary panel.', 'Created a Program-by-Section planning view with year, section, and semester filters.', 'Prepared technical documentation, including a risk management and monitoring plan.'] },
  { name: 'Obeso Medical Clinic Management System', shortName: 'Obeso Clinic', type: '02 / HEALTHCARE MANAGEMENT', description: 'A full-stack clinic management platform with role-restricted access, patient queue management, prescription PDFs, and an AI-powered prediction service.', word: 'OBESO', lineOne: 'Care,', lineTwo: 'coordinated.', tags: 'PHP / MYSQL / FLASK', year: 'CLINIC SYSTEM', stack: 'PHP / MySQL / Python (Flask) / Bootstrap 5', details: ['Implemented session-based access controls and a responsive interface.', 'Added real-time patient queue management and automated prescription PDF generation with dompdf.', 'Deployed an AI prediction service built with Flask on Render.'] },
  { name: 'BioBridge Medical Center', shortName: 'BioBridge', type: '03 / HOSPITAL MANAGEMENT & BOOKING', description: 'A co-developed hospital management and appointment booking system with separate patient, doctor, and staff portals.', word: 'BIOBRIDGE', lineOne: 'Better', lineTwo: 'connected care.', tags: 'PHP / MYSQL / JAVASCRIPT', year: 'GROUP PROJECT', stack: 'PHP / MySQL / Bootstrap 5 / Tailwind CSS / JavaScript', details: ['Built appointment booking with status tracking and doctor schedule management.', 'Added medical record handling for doctors and staff.', 'Implemented staff management for doctors, specializations, services, and payment methods and statuses; deployed on Heroku.'] },
];

const languages = [
  { name: 'HTML5', icon: 'html5', color: 'E34F26' },
  { name: 'CSS3', icon: 'css3', color: '1572B6' },
  { name: 'PHP', icon: 'php', color: '777BB4' },
  { name: 'TypeScript', icon: 'typescript', color: '3178C6' },
  { name: 'Python', icon: 'python', color: '3776AB' },
];

const skillGroups = [
  { title: 'Frameworks', items: [
    { name: 'React', icon: 'react', color: '61DAFB', mark: 'R' }, { name: 'Laravel', icon: 'laravel', color: 'FF2D20', mark: 'L' }, { name: 'Next.js', icon: 'nextdotjs', color: '111111', mark: 'N' }, { name: 'Livewire', icon: 'livewire', color: '4E56A6', mark: 'LW' }, { name: 'Express.js', icon: 'express', color: '555555', mark: 'EX' }, { name: 'Tailwind CSS', icon: 'tailwindcss', color: '06B6D4', mark: 'TW' },
  ] },
  { title: 'Backend & APIs', items: [
    { name: 'Node.js', icon: 'nodedotjs', color: '5FA04E', mark: 'N' }, { name: 'MVC', mark: 'MVC' }, { name: 'REST APIs', mark: 'API' }, { name: 'MySQL', icon: 'mysql', color: '4479A1', mark: 'SQL' }, { name: 'PostgreSQL', icon: 'postgresql', color: '4169E1', mark: 'PG' }, { name: 'NoSQL', mark: 'DB' }, { name: 'Prisma ORM', icon: 'prisma', color: '2D3748', mark: 'P' }, { name: 'JWT', mark: 'JWT' },
  ] },
  { title: 'Tools & platforms', items: [
    { name: 'Git', icon: 'git', color: 'F05032', mark: 'G' }, { name: 'Docker', icon: 'docker', color: '2496ED', mark: 'D' }, { name: 'NPM', icon: 'npm', color: 'CB3837', mark: 'npm' }, { name: 'Vercel', icon: 'vercel', color: '111111', mark: 'V' }, { name: 'Render', icon: 'render', color: '46E3B7', mark: 'R' }, { name: 'Supabase', icon: 'supabase', color: '3FCF8E', mark: 'S' }, { name: 'Cloudinary', icon: 'cloudinary', color: '3448C5', mark: 'C' }, { name: 'AWS', icon: 'amazonaws', color: 'FF9900', mark: 'AWS' }, { name: 'Google Cloud', icon: 'googlecloud', color: '4285F4', mark: 'GCP' },
  ] },
  { title: 'AI tools & workflows', items: [
    { name: 'Claude Code', icon: 'anthropic', color: '191919', mark: 'C' }, { name: 'OpenCode CLI', mark: 'OC' }, { name: 'Kiro CLI', mark: 'K' }, { name: 'OpenRouter', icon: 'openrouter', color: '6467F2', mark: 'OR' }, { name: 'OmniRoute', mark: 'OR' }, { name: '9route', mark: '9R' }, { name: 'AI Skills', mark: 'AI' }, { name: 'Agentic AI', mark: 'AG' }, { name: 'Antigravity', mark: 'A' },
  ] },
  { title: 'Developer approach', items: [
    { name: 'Script-driven', mark: '</>' }, { name: 'Test-driven', mark: 'TDD' }, { name: 'Requirements', mark: 'REQ' }, { name: 'SDLC', mark: 'SDLC' }, { name: 'Agile / Scrum', mark: 'A/S' }, { name: 'DevOps', mark: '∞' }, { name: 'CI / CD', mark: 'CI' }, { name: 'Documentation', mark: 'DOC' },
  ] },
];

const certifications = [
  { name: 'Networking Basics', issuer: 'Cisco Networking Academy', date: 'May 20, 2025', art: 'cisco', file: '/certificates/cisco-networking-basics.pdf', image: '/certificates/cisco-networking-basics.png' },
  { name: 'iLEAP Course on Intellectual Property', issuer: 'IPOPHL', date: 'May 8, 2024', art: 'ipophil', file: '/certificates/ileap-ip-course-certificate.pdf', image: '/certificates/ileap-ip-course-certificate.png' },
  { name: 'Introduction to Python', issuer: 'Coursera', date: 'Mar 25, 2024', art: 'coursera', file: '/certificates/coursera-introduction-to-python.pdf', image: '/certificates/coursera-introduction-to-python.png' },
];

const workshopLink = 'https://luma.com/watp40f7?fbclid=IwY2xjawVaT_ZleHRuA2FlbQIxMABwZG9mBWJyaWQRMVkxR2daNUFYS3hkeVdBM3RzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEf2WsI0-_0kQepfDTaKEMf_vseSVSbNW1H3lNJyASoqpjrIdf8qZU2mYj-UwE_aem_KTEPTvYfyN1w_vdA22Pvgw&tk=LFpEIZ&utm_id=97758_v0_s00_e0_tv2';

function ProjectVisual({ project, index }) {
  return <div className={`project-visual${project.image ? ' project-visual-image' : ''}`}>
    {project.image && <img className="project-screenshot" src={project.image} alt={`${project.name} faculty scheduling system homepage`} loading="lazy"/>}
    <div className="visual-top"><span>CASE STUDY / {String(index + 1).padStart(3, '0')}</span><span>{project.type.split(' / ')[1]}</span></div>
    {!project.image && <><div className="northstar-word">{project.word}<span>®</span></div><div className="northstar-copy">{project.lineOne}<br/><em>{project.lineTwo}</em></div><div className="northstar-sun"/></>}
    <div className="visual-foot"><span>{project.tags}</span><span>{project.year}</span></div>
  </div>;
}

function ContactLogo({ type }) {
  const logos = {
    facebook: 'https://cdn.simpleicons.org/facebook/0866FF',
    linkedin: 'https://cdn.simpleicons.org/linkedin/0A66C2',
    instagram: 'https://cdn.simpleicons.org/instagram/E4405F',
  };
  if (logos[type]) return <span className={`contact-logo contact-logo-${type}`} aria-hidden="true"><img src={logos[type]} alt="" loading="lazy"/></span>;
  return <span className={`contact-logo contact-logo-${type}`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{type === 'phone' ? <path d="M7 3h3l1.2 4-2 1.6a15 15 0 0 0 6.2 6.2l1.6-2 4 1.2v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 6a2 2 0 0 1 2-3Z"/> : <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>}</svg></span>;
}

function getCurrentPage() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/projects') return 'projects';
  if (path === '/about') return 'about';
  return 'home';
}

function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') ?? 'dark'; }
    catch { return 'light'; }
  });
  const [page, setPage] = useState(() => getCurrentPage());
  const [chatOpen, setChatOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const navigateTo = (event, path) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.pushState({}, '', path);
    setPage(getCurrentPage());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = (event) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof document.startViewTransition !== 'function') {
      setTheme(nextTheme);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));
    root.style.setProperty('--theme-cx', `${cx}px`);
    root.style.setProperty('--theme-cy', `${cy}px`);
    root.style.setProperty('--theme-r', `${radius}px`);
    root.dataset.themeAnim = '1';

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
    });
    transition.finished.finally(() => {
      delete root.dataset.themeAnim;
      root.style.removeProperty('--theme-cx');
      root.style.removeProperty('--theme-cy');
      root.style.removeProperty('--theme-r');
    });
  };

  useEffect(() => {
    const handlePopState = () => {
      setPage(getCurrentPage());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('#theme-color-meta')?.setAttribute('content', theme === 'dark' ? '#08090b' : '#f5f5f7');
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Theme still works for this session. */ }
  }, [theme]);

  useEffect(() => {
    const year = document.querySelector('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const targets = document.querySelectorAll('.section-heading, .featured-project, .about-content, .contact-row, .contact-details');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach((target) => {
      target.classList.add('scroll-reveal');
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, [page]);

  useEffect(() => {
    if (!chatOpen) return undefined;
    const handleEscape = (event) => { if (event.key === 'Escape') setChatOpen(false); };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [chatOpen]);

  const sendMessage = (event) => {
    event.preventDefault();
    const subject = `Portfolio message from ${senderName}`;
    const body = `Hi Tristan,\n\n${message}\n\nFrom: ${senderName}\nEmail: ${senderEmail}`;
    window.location.href = `mailto:tristanobeso@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return <>
    <div className="site-background" aria-hidden="true">
      <LetterGlitch
        glitchColors={theme === 'dark' ? ['#b6f36a', '#0a84ff'] : ['#527c32', '#0a84ff']}
        baseColor={theme === 'dark' ? '#d9e5dc' : '#52635a'}
        fontSize={14}
        spacing={0.6}
        density={0.48}
        baseOpacity={0.1}
        glitchAmount={0.3}
        speed={0.55}
        flow={0.5}
        edgeFade={0.18}
        centerFade={0.32}
        cursorRadius={140}
        dpr={1.25}
        clickEffect="none"
        intro
      />
    </div>
    <header className="topbar flex items-center">
      <a className="brand" href="/" onClick={(event) => navigateTo(event, '/')} aria-label="Tristan Obeso home"><span className="brand-mark">T<span>O</span></span><span className="brand-name">TRISTAN OBESO</span></a>
      <nav className="main-nav" aria-label="Main navigation"><a href="/" onClick={(event) => navigateTo(event, '/')} aria-current={page === 'home' ? 'page' : undefined}>Home</a><a href="/projects" onClick={(event) => navigateTo(event, '/projects')} aria-current={page === 'projects' ? 'page' : undefined}>Projects</a><a href="/about" onClick={(event) => navigateTo(event, '/about')} aria-current={page === 'about' ? 'page' : undefined}>About</a></nav>
      <div className="nav-actions flex items-center"><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'light'}><span className="theme-icon" aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span></button><button className="hire-button" type="button" onClick={() => setChatOpen(true)}>Let’s talk</button></div>
    </header>

    <main id="home">
      {page === 'home' && <section className="hero">
        <div className="hero-stage">
          <div className="hero-copy"><h1>Tristan</h1></div>
          <span className="hero-outline" aria-hidden="true">TRISTAN</span>
        </div>
      </section>}

      {page === 'about' && <>
        <section className="about section-wrap" id="about"><div className="about-profile-column"><ProfileCard
        className="about-profile-card"
        name="Tristan"
        title="Creative Developer"
        handle="tristanobeso"
        status=""
        contactText="Let’s talk"
        avatarUrl="/images/tristan-obeso.png"
        theme={theme}
        holo={0.55}
        glare={0.35}
        tiltStrength={9}
        parallax={6}
        radius={20}
        enableTilt
        intro
        onContactClick={() => setChatOpen(true)}
      /><div className="about-actions"><a className="primary-link" href="/projects" onClick={(event) => navigateTo(event, '/projects')}>Explore my work <span>&darr;</span></a><a className="resume-link" href="/Tristan_Obeso_Resume.pdf" download="Tristan_Obeso_Resume.pdf">Download resume <span>&darr;</span></a></div></div><div className="about-content"><h1>A little about <em>me.</em></h1><p className="about-full-name">Tristan Menver Neil E. Obeso</p><p>I am a Bachelor of Science in Information Systems student at Cebu Technological University Main Campus, graduating in 2027. I enjoy building practical software, from full-stack web platforms to mobile apps and AI-integrated systems. In team projects, I work across the development lifecycle, contribute to planning and documentation, and focus on delivering useful solutions.</p><p>Outside of development, I enjoy working out, playing games, hiking, jogging, and reading manhwa.</p></div></section>
<section className="skills-section section-wrap" id="skills">
        <div className="section-heading"><div><p className="eyebrow">TOOLS IN MY TOOLKIT</p><h2>Technical skills<span>.</span></h2></div><p className="section-note">Languages, frameworks,<br/>and ways I like to build.</p></div>
        <div className="skills-collection">
        <div className="language-grid" aria-label="Programming languages">
          {languages.map((language) => <article className="language-card" key={language.name}><div className="language-logo"><img src={`https://cdn.simpleicons.org/${language.icon}/${language.color}`} alt={`${language.name} logo`} loading="lazy"/></div><h3>{language.name}</h3></article>)}
        </div>
        <div className="skill-groups">{skillGroups.map((group) => <article className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-pills">{group.items.map((item) => <span className="skill-pill" key={item.name}><span className="skill-icon" aria-hidden="true"><span className="skill-icon-fallback">{item.mark}</span>{item.icon && <img className="skill-icon-image" src={`https://cdn.simpleicons.org/${item.icon}/${item.color}`} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; }}/>}</span><span>{item.name}</span></span>)}</div></article>)}</div>
        </div>
      </section>
        <section className="cert-section section-wrap" id="certifications">
        <div className="section-heading"><div><p className="eyebrow">LEARNING & RECOGNITION</p><h2>Certifications<span>.</span></h2></div><p className="section-note">Courses completed and<br/>community recognition.</p></div>
        <div className="certificate-grid">{certifications.map((certificate) => <article className="certificate-card" key={certificate.name}>
          <div className={`certificate-image certificate-${certificate.art}`}>{certificate.image ? <a className="certificate-preview-link" href={certificate.file} target="_blank" rel="noreferrer" aria-label={`Open ${certificate.name} certificate`}><img className="certificate-photo" src={certificate.image} alt={`${certificate.name} certificate`} loading="lazy"/></a> : <div className="certificate-frame"><span className="certificate-stamp">aws</span><span className="certificate-rule"/><span className="certificate-image-hint">Core team member badge</span></div>}</div>
          <div className="certificate-info"><p>{certificate.issuer} · {certificate.date}</p><h3>{certificate.name}</h3>{certificate.file && <a className="certificate-link" href={certificate.file} target="_blank" rel="noreferrer">View certificate <span aria-hidden="true">↗</span></a>}</div>
        </article>)}</div>
      </section>
        <section className="workshop-section section-wrap" id="workshops">
        <div className="section-heading"><div><p className="eyebrow">LEARNING & COMMUNITY</p><h2>Workshops<span>.</span></h2></div><p className="section-note">Explore the event<br/>details on Luma.</p></div>
        <article className="workshop-card"><div className="workshop-copy"><p className="eyebrow">FEATURED WORKSHOP</p><h3>Workshop</h3><p>Event details and registration are available on Luma.</p></div><a className="workshop-link" href={workshopLink} target="_blank" rel="noreferrer">Open event page <span aria-hidden="true">↗</span></a></article>
      </section>
      </>}

      {(page === 'home' || page === 'projects') && <section className={`work section-wrap ${page === 'projects' ? 'projects-page' : 'home-projects'}`} id="work">
        <div className="section-heading"><div><p className="eyebrow">SELECTED PROJECTS / 2024-26</p>{page === 'projects' ? <h1 className="section-page-title">Projects<span>.</span></h1> : <h2>Projects<span>.</span></h2>}</div><p className="section-note">Systems and concepts<br/>built with care and curiosity.</p></div>
        <div className="projects-grid">
          {projects.map((item, index) => <article className="featured-project project-grid-card" key={item.name}>
            <ProjectVisual project={item} index={index}/>
            <div className="project-info"><div className="project-copy"><p className="project-kicker">{item.type}</p><h3 className="project-title">{item.name}</h3><p className="project-description">{item.description}</p>{item.details && <ul className="project-details">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}{item.stack && <p className="project-stack"><strong>Built with</strong> {item.stack}</p>}</div><div className="project-actions">{item.url && <a className="project-live-link" href={item.url} target="_blank" rel="noreferrer">Visit live system <span aria-hidden="true">&rarr;</span></a>}<a className="project-arrow" href="#contact" aria-label={`Discuss ${item.name}`}>&rarr;</a></div></div>
          </article>)}
        </div>
      </section>}

      <section className="contact section-wrap" id="contact"><p className="eyebrow"><span className="live-dot"/> NEXT QUEST: COLLABORATION</p><div className="contact-row"><h2>Have a good<br/>one in <em>mind?</em></h2><button className="contact-link" type="button" onClick={() => setChatOpen(true)}>LET’S TALK</button></div><div className="contact-details"><a href="tel:+639225910755"><ContactLogo type="phone"/><span className="contact-detail-label">PHONE</span><strong>0922 591 0755</strong></a><a href="https://www.facebook.com/search/top/?q=Tristan%20Obeso" target="_blank" rel="noreferrer"><ContactLogo type="facebook"/><span className="contact-detail-label">FACEBOOK</span><strong>Tristan Obeso ↗</strong></a><a href="https://www.linkedin.com/search/results/people/?keywords=Tristan%20Obeso" target="_blank" rel="noreferrer"><ContactLogo type="linkedin"/><span className="contact-detail-label">LINKEDIN</span><strong>Tristan Obeso ↗</strong></a><a href="https://www.instagram.com/trstanobso/" target="_blank" rel="noreferrer"><ContactLogo type="instagram"/><span className="contact-detail-label">INSTAGRAM</span><strong>@trstanobso ↗</strong></a><a href="mailto:tristanobeso@gmail.com"><ContactLogo type="email"/><span className="contact-detail-label">EMAIL</span><strong>tristanobeso@gmail.com ↗</strong></a></div><div className="contact-foot"><span>TRISTAN OBESO © <span id="year">2026</span></span><span>BUILT WITH INTENTION · GMT+8</span><a href="#home">BACK TO TOP ↑</a></div></section>
    </main>
    {chatOpen && <div className="chat-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setChatOpen(false); }}><section className="chat-box" role="dialog" aria-modal="true" aria-labelledby="chat-title"><header className="chat-header"><div><span className="chat-avatar">TO</span><span><strong id="chat-title">Message Tristan</strong><small><i/> Usually replies by email</small></span></div><button type="button" className="chat-close" onClick={() => setChatOpen(false)} aria-label="Close message window">×</button></header><div className="chat-thread"><div className="chat-bubble">Hi! Thanks for stopping by. Leave me a message and it’ll be addressed to my Gmail.</div><span className="chat-time">TRISTAN · EMAIL</span></div><form className="chat-form" onSubmit={sendMessage}><label>Your name<input required autoComplete="name" value={senderName} onChange={(event) => setSenderName(event.target.value)} placeholder="Jane Smith"/></label><label>Your email<input required type="email" autoComplete="email" value={senderEmail} onChange={(event) => setSenderEmail(event.target.value)} placeholder="jane@example.com"/></label><label>Message<textarea required rows="3" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="What would you like to talk about?"/></label><button className="send-message" type="submit">Continue to email <span>↗</span></button><p>Your email app will open with your message ready to send.</p></form></section></div>}
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
