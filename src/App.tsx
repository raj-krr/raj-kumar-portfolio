import React, { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { projectsData, educationData, awardsData, profileLinks, experienceData } from './data/index';
import { Project } from './types';
import ThreeDWireframe from './components/ThreeDWireframe';
import BackgroundShader from './components/BackgroundShader';
import ProjectModal from './components/ProjectModal';
import ProjectCard from './components/ProjectCard';
import ProfileCard from './components/ProfileCard';
import ArsenalSection from './components/ArsenalSection';
import ContactForm from './components/ContactForm';
import { Mail, Globe, ArrowUpRight, Award, GraduationCap, Code2, HelpCircle, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Animation variants for unified staggered load in hero section
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 14,
    }
  }
};

// Navigation sections mapping for the vertical floating dock
const navSections = [
  { id: 'hero-section', label: 'INTRO', index: '00' },
  { id: 'summary', label: 'SUMMARY', index: '01' },
  { id: 'arsenal', label: 'ARSENAL', index: '02' },
  { id: 'projects', label: 'PROJECTS', index: '03' },
  { id: 'experience', label: 'EXPERIENCE', index: '04' },
  { id: 'qualifications-block', label: 'STUDIES', index: '05' },
  { id: 'contact', label: 'CONTACT', index: '06' }
];

const renderProfileIcon = (iconName: string) => {
  switch (iconName) {
    case 'leetcode':
      return (
        <svg className="w-5 h-5 text-[#FFA116]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.87 9.863a1.374 1.374 0 0 0-.002 1.939l1.94 1.94a1.374 1.374 0 0 0 1.939-.002l9.862-9.869a1.374 1.374 0 0 0-.002-1.94l-1.94-1.94a1.374 1.374 0 0 0-.961-.414zm4.27 5.183a1.374 1.374 0 0 0-.961.414l-9.87 9.863a1.374 1.374 0 0 0-.002 1.939l1.94 1.94a1.374 1.374 0 0 0 1.939-.002l9.862-9.869a1.374 1.374 0 0 0-.002-1.94l-1.94-1.94a1.374 1.374 0 0 0-.961-.414zM22.378 12.013c-.223-.465-.72-.79-1.285-.79h-4.32a1.375 1.375 0 0 0-1.375 1.375v4.32c0 .565.325 1.062.79 1.285.465.223 1.01.127 1.375-.238l3.577-3.577c.365-.365.461-.91.238-1.375z" />
        </svg>
      );
    case 'codeforces':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <rect x="2" y="10" width="4" height="12" rx="1" fill="#3B82F6" />
          <rect x="10" y="2" width="4" height="20" rx="1" fill="#EF4444" />
          <rect x="18" y="6" width="4" height="16" rx="1" fill="#F59E0B" />
        </svg>
      );
    case 'codechef':
      return (
        <svg className="w-5 h-5 text-[#5B4636]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3c-2.76 0-5 2.24-5 5c0 .34.04.67.11.99C5.46 9.53 4 10.82 4 12.5c0 1.66 1.34 3 3 3h10c1.66 0 3-1.34 3-3c0-1.68-1.46-2.97-3.11-3.51.07-.32.11-.65.11-.99c0-2.76-2.24-5-5-5zM6 18c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-1c0-.55-.45-1-1-1H6z" />
        </svg>
      );
    case 'github':
      return (
        <svg className="w-5 h-5 text-zinc-800 dark:text-zinc-200" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577v-2.234c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.22.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg className="w-5 h-5 text-[#0A66C2]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.43c-1.14 0-2.06-.92-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.14-.92 2.06-2.06 2.06zm15.11 13.02h-3.56v-5.6c0-1.34-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.7H9.33V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29z" />
        </svg>
      );
    case 'geeksforgeeks':
      return (
        <svg className="w-5 h-5 text-[#2F8D46]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1" />
          <path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
        </svg>
      );
    default:
      return (
        <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </svg>
      );
  }
};

export default function App() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeExpIndex, setActiveExpIndex] = useState(0);

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const doc = document as any;
    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsDarkMode((prev) => {
        const next = !prev;
        localStorage.setItem('theme', next ? 'dark' : 'light');
        return next;
      });
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    // Create dynamic style block to bypass CSS variable inheritance bugs in pseudo-elements
    const styleEl = document.createElement('style');
    styleEl.innerHTML = `
      ::view-transition-old(root) {
        animation: none;
        mix-blend-mode: normal;
        opacity: 1;
      }
      ::view-transition-new(root) {
        animation: 450ms cubic-bezier(0.4, 0, 0.2, 1) both theme-reveal;
        mix-blend-mode: normal;
      }
      @keyframes theme-reveal {
        from {
          clip-path: circle(0px at ${x}px ${y}px);
        }
        to {
          clip-path: circle(${endRadius}px at ${x}px ${y}px);
        }
      }
    `;
    document.head.appendChild(styleEl);

    const nextMode = !isDarkMode;

    const transition = doc.startViewTransition(() => {
      // Toggle dark class synchronously for accurate snapshot capturing
      document.documentElement.classList.toggle('dark', nextMode);
      localStorage.setItem('theme', nextMode ? 'dark' : 'light');

      flushSync(() => {
        setIsDarkMode(nextMode);
      });
    });

    transition.finished.then(() => {
      styleEl.remove();
    });
  };



  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver to auto-update active nav index during scrolling
  useEffect(() => {
    const observers = navSections.map((sec, index) => {
      const el = document.getElementById(sec.id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(index);
          }
        },
        {
          rootMargin: '-35% 0px -55% 0px' // triggers when section is in active view
        }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach(obs => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);


  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  // Helper matching function mapping skills to related engineering projects
  const matchProjectToSkill = (projectId: string, skill: string | null): boolean => {
    if (!skill) return true;
    const s = skill.toLowerCase();

    if (projectId === 'agentdesk') {
      return ['next.js', 'hono', 'typescript', 'groq', 'prisma', 'postgresql', 'pgvector', 'ai sdk', 'vercel ai sdk', 'turborepo', 'react', 'tailwind css', 'docker', 'aws', 'javascript'].some(
        t => s.includes(t) || t.includes(s)
      );
    }

    if (projectId === 'chitchat') {
      return ['react', 'node.js', 'socket.io', 'mongodb', 'javascript', 'typescript', 'webrtc', 'cloudinary', 'express', 'groq', 'rest & graphql', 'node.js / express', 'react / next.js'].some(
        t => s.includes(t) || t.includes(s)
      );
    }

    if (projectId === 'vow') {
      return ['express', 'node.js', 'socket.io', 'mongodb', 'typescript', 'webrtc', 'cloudinary', 'gemini', 'javascript', 'rest & graphql', 'node.js / express', 'react / next.js'].some(
        t => s.includes(t) || t.includes(s)
      );
    }

    return false;
  };

  return (
    <div className="relative min-h-screen text-on-surface selection:bg-primary/20 selection:text-primary overflow-hidden" id="viewport-root">
      {/* Grid Pattern and radial glow shader background */}
      <BackgroundShader />

      {/* Floating Action Header (Top Right Corner) */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        {/* Resume Download Button */}
        <motion.a
          href="https://drive.google.com/file/d/1k5wtw3HWncwEEpzAiFHDIDZb-3gYa9Gj/view?usp=drivesdk"
          target="_blank"
          rel="noreferrer"
          className="p-2.5 rounded-full glass-badge hover:bg-primary/5 transition-all shadow-sm flex items-center justify-center cursor-pointer select-none text-primary"
          whileHover={{ scale: 1.1, y: -1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Download Resume"
          id="resume-download-btn"
        >
          {/* Aesthetic Doc Download Symbol */}
          <svg className="w-5 h-5 fill-none stroke-current stroke-2 stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24">
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a1 1 0 0 0 1 1h4" />
            <path d="M12 18v-6" />
            <path d="m9 15 3 3 3-3" />
          </svg>
        </motion.a>

        {/* Theme Toggle Button */}
        <motion.button
          onClick={toggleTheme}
          className="p-2.5 rounded-full glass-badge hover:bg-primary/5 transition-all shadow-sm flex items-center justify-center cursor-pointer select-none text-primary"
          whileHover={{ scale: 1.1, rotate: 15 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle Dark Mode"
          id="theme-toggle-btn"
        >
          {isDarkMode ? (
            <motion.div
              key="sun-icon"
              initial={{ scale: 0.6, rotate: -90, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 12 }}
            >
              {/* Sun Icon (light theme mode) */}
              <svg className="w-5 h-5 fill-none stroke-current stroke-2 stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            </motion.div>
          ) : (
            <motion.div
              key="moon-icon"
              initial={{ scale: 0.6, rotate: 90, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 12 }}
            >
              {/* Moon Icon (dark theme mode) */}
              <svg className="w-5 h-5 fill-none stroke-current stroke-2 stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </motion.div>
          )}
        </motion.button>
      </div>

      {/* Floating Vertical Navigation Dock (Desktop & Tablet) */}
      <motion.nav
        initial={{ opacity: 0, x: -30, width: 48, borderRadius: 24 }}
        animate={{
          opacity: 1,
          x: 0,
          width: isExpanded ? 180 : 48,
          borderRadius: isExpanded ? 16 : 24
        }}
        transition={{
          type: "spring",
          stiffness: 190,
          damping: 24,
          opacity: { delay: 0.4, duration: 0.8 },
          x: { delay: 0.4, duration: 0.8 }
        }}
        className="fixed left-5 lg:left-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col rounded-[24px] dock-nav-bg p-2 select-none cursor-pointer"
        style={{ originX: 0 }}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <div className="flex flex-col gap-3 py-2 items-start justify-center w-full relative">
          {navSections.map((sec, idx) => {
            const isActive = activeSection === idx;
            return (
              <div
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                className="relative flex items-center w-full h-8 px-2 rounded-full transition-all group"
              >
                {/* Sliding Active Outline Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeDockPill"
                    className="absolute inset-0 dock-pill-active rounded-full"
                    transition={{ type: "spring", stiffness: 190, damping: 22 }}
                  />
                )}

                {/* Index & Section Details */}
                <div className="flex items-center gap-2.5 z-10 w-full font-mono text-[11px] tracking-wide">
                  <span className={`w-6 text-center font-bold transition-colors ${isActive ? 'text-primary' : 'text-zinc-600 group-hover:text-zinc-900'
                    }`}>
                    {sec.index}
                  </span>

                  {isExpanded && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 0.4, width: 16 }}
                      exit={{ opacity: 0, width: 0 }}
                      className="h-[1px] bg-primary/45"
                    />
                  )}

                  {isExpanded && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`font-display text-[8px] uppercase font-bold tracking-[0.25em] transition-colors ${isActive ? 'text-zinc-900' : 'text-zinc-500 group-hover:text-zinc-900'
                        }`}
                    >
                      {sec.label}
                    </motion.span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </motion.nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 md:pt-14 pb-12 md:pb-16 space-y-16 md:space-y-32 relative z-10">

        {/* Hero Section */}
        <section className="min-h-[85vh] flex flex-col justify-center relative pt-6 sm:pt-12 pb-5" id="hero-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">

            {/* Display Text Left */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-7 space-y-8 relative z-20 flex flex-col justify-center"
            >
              {/* Interactive Status Badge */}
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-badge text-[10px] sm:text-xs font-mono uppercase tracking-wider text-primary max-w-fit select-none"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-slow" />
                <span>Available for Internships & Projects</span>
              </motion.div>

              <div className="flex items-center gap-4">
                <span className="vertical-text hidden lg:block font-mono text-[10px] uppercase tracking-[0.4em] opacity-45 text-on-surface select-none">
                  Portfolio 2024 / Software Dev
                </span>

                <motion.h1
                  variants={itemVariants}
                  className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tighter leading-[0.88] uppercase text-on-surface select-none"
                >
                  Raj<br />
                  <span className="text-gradient-primary">Kumar</span>
                </motion.h1>
              </div>

              <div className="max-w-xl pl-2 space-y-8">
                <motion.p
                  variants={itemVariants}
                  className="font-display text-xl sm:text-2xl font-light text-on-surface-variant leading-snug"
                >
                  Building modern web applications, real-time communication tools, and smart AI systems.
                </motion.p>

                {/* Micro social pills */}
                <motion.div
                  variants={itemVariants}
                  className="flex flex-wrap gap-4 pt-2"
                >
                  <motion.a
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    href="mailto:mr.rajkumar3579@gmail.com"
                    className="font-mono text-[11px] uppercase tracking-wider text-on-surface hover:text-primary transition-colors flex items-center gap-2.5 group px-4 py-2 rounded-full border border-primary/10 bg-white/40 backdrop-blur-sm shadow-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-150 transition-transform duration-300" />
                    <span>Email</span>
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://linkedin.com/in/raj-krr"
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[11px] uppercase tracking-wider text-on-surface hover:text-primary transition-colors flex items-center gap-2.5 group px-4 py-2 rounded-full border border-primary/10 bg-white/40 backdrop-blur-sm shadow-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-150 transition-transform duration-300" />
                    <span>LinkedIn</span>
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://github.com/raj-krr"
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[11px] uppercase tracking-wider text-on-surface hover:text-primary transition-colors flex items-center gap-2.5 group px-4 py-2 rounded-full border border-primary/10 bg-white/40 backdrop-blur-sm shadow-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-150 transition-transform duration-300" />
                    <span>GitHub</span>
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>

            {/* 3D Wireframe canvas: floats in background on mobile/tablet, fits side-by-side on desktop */}
            <div
              className="absolute inset-0 lg:relative lg:col-span-5 h-full lg:h-[500px] w-full z-0 lg:z-20 opacity-20 sm:opacity-30 lg:opacity-100 pointer-events-none lg:pointer-events-auto flex items-center justify-center overflow-hidden"
              id="hero-3d-stage"
            >
              <div className="w-full max-w-[360px] sm:max-w-[480px] aspect-square lg:w-full lg:h-full transform translate-y-10 lg:translate-y-0 scale-95 sm:scale-100">
                <ThreeDWireframe />
              </div>
            </div>

          </div>

          {/* Infinite Horizontal Coding Profile Marquee */}
          <div className="mt-16 w-full overflow-hidden relative py-4 border-y border-primary/10 bg-white/10 dark:bg-zinc-900/10 backdrop-blur-sm rounded-xl select-none">
            {/* Fade overlays */}
            <div
              className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to right, var(--bg-color), transparent)' }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to left, var(--bg-color), transparent)' }}
            />

            <div className="flex animate-marquee-right gap-6 items-center">
              {/* First block of links */}
              {profileLinks.map((profile, index) => (
                <motion.a
                  key={`marquee-1-${index}`}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3.5 px-5 py-3 rounded-xl border border-primary/10 bg-white dark:bg-zinc-900 transition-all duration-300 group shrink-0 shadow-[0_2px_8px_rgba(43,89,195,0.02)] hover-glow-${profile.iconName}`}
                  whileHover={{ y: -3, scale: 1.02 }}
                >
                  <div className="p-2 rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors text-primary flex items-center justify-center">
                    {renderProfileIcon(profile.iconName)}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="font-display text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                      {profile.name}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-on-surface-variant/80 font-medium">
                      {profile.label}
                    </span>
                  </div>
                </motion.a>
              ))}
              {/* Duplicated block of links for seamless scrolling */}
              {profileLinks.map((profile, index) => (
                <motion.a
                  key={`marquee-2-${index}`}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3.5 px-5 py-3 rounded-xl border border-primary/10 bg-white dark:bg-zinc-900 transition-all duration-300 group shrink-0 shadow-[0_2px_8px_rgba(43,89,195,0.02)] hover-glow-${profile.iconName}`}
                  whileHover={{ y: -3, scale: 1.02 }}
                >
                  <div className="p-2 rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors text-primary flex items-center justify-center">
                    {renderProfileIcon(profile.iconName)}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="font-display text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                      {profile.name}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-on-surface-variant/80 font-medium">
                      {profile.label}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Summary Intro Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 80, damping: 16 }}
          className="scroll-mt-24"
          id="summary"
        >
          <div className="space-y-6">
            {/* Header row */}
            <div className="flex items-center gap-3 border-b border-primary/10 pb-4">
              <span className="w-8 h-[1.5px] bg-primary block shrink-0" />
              <h2 className="font-display text-2xl font-black uppercase tracking-tight text-on-surface">
                Intro
              </h2>
            </div>
            {/* Content split grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-2">
              {/* Profile Card Column (Left) */}
              <div className="md:col-span-4 flex items-center justify-center">
                <ProfileCard isDarkMode={isDarkMode} />
              </div>
              {/* Content Column (Right) */}
              <div className="md:col-span-8 space-y-6">
                <p className="font-display text-lg sm:text-xl font-semibold leading-relaxed text-on-surface">
                  I am a Computer Science student at Ajay Kumar Garg Engineering College, passionate about crafting <span className="text-primary italic font-semibold underline decoration-primary/20 decoration-2 decoration-skip-ink">modern full-stack web applications and AI-driven platforms</span> that solve real-world challenges.
                </p>
                <div className="font-body text-base text-on-surface-variant leading-relaxed space-y-4">
                  <p>
                    I love bringing creative ideas to life on the web—whether that means building real-time messaging platforms with voice and video calls, automated customer support assistants powered by AI, or interactive 2D virtual workspaces where remote teams can connect naturally.
                  </p>
                  <p>
                    Beyond building web applications, I have a strong foundation in data structures, algorithms, and problem-solving, actively practicing on platforms like LeetCode and Codeforces. I enjoy designing architectures that run smoothly, load fast, and feel effortless for users on any device.
                  </p>
                  <p>
                    Honored nationwide as a <span className="text-primary font-semibold">Reliance Foundation Undergraduate Scholar</span>, I prioritize writing clean code, collaborating with teams, and turning complex ideas into polished, deployed digital products.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Arsenal Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: "spring", stiffness: 80, damping: 16 }}
          className="scroll-mt-24 space-y-8"
          id="arsenal"
        >
          <div className="border-b border-primary/10 pb-4">
            <span className="font-mono text-[10px] text-primary uppercase tracking-widest font-semibold">02_ SYSTEM_INTEGRATION</span>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-on-surface">
              Arsenal
            </h2>
          </div>
          <ArsenalSection />
        </motion.section>

        {/* Work / Projects Section */}
        <section className="scroll-mt-24 space-y-8" id="projects">
          {/* Header row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-between items-end border-b border-primary/10 pb-4"
          >
            <div className="space-y-1">
              <span className="font-mono text-[10px] text-primary uppercase tracking-widest font-semibold">03_ SELECTED_WORK</span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-on-surface">
                Work
              </h2>
            </div>
            <div className="text-right hidden sm:block">
              <span className="font-mono text-[10px] hover:text-primary transition-colors text-on-surface-variant uppercase tracking-[0.2em]">
                Selected_Studies // 003
              </span>
            </div>
          </motion.div>
 
          {/* Slices list */}
          <div className="flex flex-col gap-6 items-center w-full">
            {projectsData.map((project) => {
              const matchesFilter = matchProjectToSkill(project.id, selectedSkill);

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  selectedSkill={selectedSkill}
                  matchesFilter={matchesFilter}
                  setActiveProject={setActiveProject}
                />
              );
            })}
          </div>
        </section>

        {/* Experience Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: "spring", stiffness: 80, damping: 16 }}
          className="scroll-mt-24 space-y-8"
          id="experience"
        >
          {/* Header row */}
          <div className="border-b border-primary/10 pb-4">
            <span className="font-mono text-[10px] text-primary uppercase tracking-widest font-semibold">04_ CAREER_TIMELINE</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-on-surface">
              Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-2">
            {/* Tab Buttons Column */}
            <div className="md:col-span-4 flex md:flex-col overflow-x-auto md:overflow-x-visible pb-3 md:pb-0 gap-2 scrollbar-none border-b border-primary/10 md:border-b-0 md:border-l md:border-primary/10 md:pl-2">
              {experienceData.map((exp, idx) => {
                const isActive = activeExpIndex === idx;
                const isPresent = exp.period.toUpperCase().includes('PRESENT');
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveExpIndex(idx)}
                    className={`relative px-5 py-3.5 rounded-lg transition-all duration-300 flex flex-col items-start text-left gap-1 shrink-0 cursor-pointer select-none w-full min-w-[170px] md:min-w-0 ${
                      isActive
                        ? 'text-primary bg-primary/5'
                        : 'text-on-surface-variant/80 hover:text-on-surface hover:bg-on-surface/[0.02]'
                    }`}
                  >
                    {/* Animated Sliding Background / Indicator line */}
                    {isActive && (
                      <motion.div
                        layoutId="activeExperienceTab"
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary hidden md:block"
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      />
                    )}
                    {isActive && (
                      <motion.div
                        layoutId="activeExperienceTabMobile"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary md:hidden"
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      />
                    )}
                    <span className="font-display text-sm font-bold truncate flex items-center gap-1.5">
                      {isPresent && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
                      <span>{exp.company}</span>
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider opacity-75">
                      {exp.period}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content Column */}
            <div className="md:col-span-8 w-full">
              <AnimatePresence mode="wait">
                {experienceData.map((exp, idx) => {
                  if (idx !== activeExpIndex) return null;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="space-y-5 bg-white dark:bg-zinc-950 p-6 md:p-8 rounded-xl border border-primary/10 shadow-sm relative w-full"
                    >
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <h3 className="font-display text-xl font-extrabold text-on-surface">
                            {exp.role} <span className="text-primary font-bold">@ {exp.company}</span>
                          </h3>
                        </div>

                        <p className="font-body text-xs text-on-surface-variant leading-relaxed opacity-90">
                          {exp.details}
                        </p>
                      </div>

                      {/* Backend tech tags */}
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-primary/5">
                        {exp.company.toLowerCase().includes('collegepur') ? (
                          ['Node.js', 'PostgreSQL', 'Express.js', 'TypeScript', 'Query Optimization'].map((tag) => (
                            <span key={tag} className="font-mono text-[8px] uppercase tracking-wider text-primary bg-primary/5 border border-primary/10 px-2 py-0.5 rounded">
                              {tag}
                            </span>
                          ))
                        ) : (
                          ['Node.js', 'AWS Lambda', 'REST APIs', 'Serverless', 'Authentication'].map((tag) => (
                            <span key={tag} className="font-mono text-[8px] uppercase tracking-wider text-primary bg-primary/5 border border-primary/10 px-2 py-0.5 rounded">
                              {tag}
                            </span>
                          ))
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </motion.section>

        {/* Education & Achievements grids */}
        <motion.section
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: "spring", stiffness: 75, damping: 15 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 pr-1 pt-4 border-t border-primary/10"
          id="qualifications-block"
        >

          {/* Education column */}
          <div className="space-y-6">
            <h3 className="font-display text-lg md:text-xl font-bold uppercase tracking-wide text-on-surface flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              <span>Education</span>
              <span className="h-[1px] flex-grow bg-primary/15 ml-2" />
            </h3>

            <div className="relative border-l border-primary/15 ml-3 pl-6 space-y-8 py-2">
              {educationData.map((edu, idx) => {
                const isPresent = edu.period.toUpperCase().includes('PRESENT');

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 100, damping: 15, delay: idx * 0.1 }}
                    className="relative group"
                  >
                    {/* Timeline bullet node */}
                    <div className="absolute left-[-30px] top-2 flex items-center justify-center">
                      {isPresent ? (
                        <div className="relative flex h-4 w-4 items-center justify-center">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/30 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                        </div>
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-on-surface-variant/40 border border-primary/20 bg-white dark:bg-zinc-950 group-hover:bg-primary group-hover:border-primary transition-all duration-300" />
                      )}
                    </div>

                    <motion.div
                      whileHover={{ x: 5, y: -1, boxShadow: "0 8px 20px rgba(43, 89, 195, 0.03)", borderColor: "rgba(43, 89, 195, 0.2)" }}
                      className="space-y-2 bg-white dark:bg-zinc-950 p-5 rounded-xl border border-primary/10 shadow-sm relative transition-all duration-300"
                    >
                      <span className="font-mono text-[9px] font-bold text-primary bg-primary/10 border border-primary/15 px-2 py-0.5 rounded uppercase inline-flex items-center gap-1">
                        {isPresent && <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />}
                        {edu.period}
                      </span>
                      <h4 className="font-display text-base font-extrabold text-on-surface pt-1 group-hover:text-primary transition-colors">
                        {edu.institution}
                      </h4>
                      <p className="font-body text-xs font-semibold text-primary">
                        {edu.degree}
                      </p>
                      {edu.details && (
                        <p className="font-body text-xs text-on-surface-variant leading-relaxed pt-1.5 opacity-90">
                          {edu.details}
                        </p>
                      )}
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Awards/Achievements Column */}
          <div className="space-y-6">
            <h3 className="font-display text-lg md:text-xl font-bold uppercase tracking-wide text-on-surface flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              <span>Awards</span>
              <span className="h-[1px] flex-grow bg-primary/15 ml-2" />
            </h3>

            <div className="relative border-l border-primary/15 ml-3 pl-6 space-y-8 py-2">
              {awardsData.map((award, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 100, damping: 15, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline bullet node */}
                  <div className="absolute left-[-30px] top-2 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-on-surface-variant/40 border border-primary/20 bg-white dark:bg-zinc-950 group-hover:bg-primary group-hover:border-primary transition-all duration-300" />
                  </div>

                  <motion.div
                    whileHover={{ x: 5, y: -1, boxShadow: "0 8px 20px rgba(43, 89, 195, 0.03)", borderColor: "rgba(43, 89, 195, 0.2)" }}
                    className="space-y-2 bg-white dark:bg-zinc-950 p-5 rounded-xl border border-primary/10 shadow-sm relative transition-all duration-300"
                  >
                    <h4 className="font-display text-base font-extrabold text-on-surface group-hover:text-primary transition-colors">
                      {award.title}
                    </h4>
                    <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                      {award.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Contact/Inquiries Section */}
        <motion.section
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: "spring", stiffness: 75, damping: 15 }}
          className="scroll-mt-24 space-y-8"
          id="contact"
        >
          <div className="border-b border-primary/10 pb-4">
            <span className="font-mono text-[10px] text-primary uppercase tracking-widest font-semibold">05_ SECURE_CHANNEL</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-on-surface">
              Contact
            </h2>
          </div>
          <ContactForm />
        </motion.section>

      </main>

      {/* Footer block */}
      <footer className="py-16 md:py-20 border-t border-primary/10 bg-white/70 backdrop-blur-md relative z-10 overflow-hidden" id="section-footer">
        {/* Blueprint Grid overlay */}
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[linear-gradient(#2b59c3_1px,transparent_1px),linear-gradient(90deg,#2b59c3_1px,transparent_1px)] bg-[size:30px_30px]" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-primary/10 dark:border-primary/5">
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <span className="font-display font-black text-2xl uppercase tracking-tight text-on-surface block">
                Raj Kumar
              </span>
              <p className="font-body text-xs text-on-surface-variant/80 leading-relaxed max-w-sm">
                Computer Science Undergraduate & Backend Engineer. Designing production-grade full-stack architectures, high-concurrency database schemas, and optimized communication APIs.
              </p>
              <div className="flex items-center gap-2 font-mono text-[9px] text-primary/80 uppercase tracking-widest font-semibold pt-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>SYSTEM STATUS: OPERATIONAL // 2026</span>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface">
                // Index
              </h4>
              <ul className="grid grid-cols-2 gap-2 text-xs font-mono text-on-surface-variant">
                {navSections.map((sec) => (
                  <li key={sec.id}>
                    <button
                      onClick={() => scrollToSection(sec.id)}
                      className="hover:text-primary transition-colors cursor-pointer text-left uppercase text-[9px] tracking-wider font-semibold"
                    >
                      {sec.index}_ {sec.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect Column */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface">
                // Connect Nodes
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {profileLinks.map((profile) => (
                  <a
                    key={profile.name}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-on-surface/[0.03] border border-primary/5 hover:border-primary/25 hover:bg-primary/5 hover:text-primary transition-all duration-300 flex items-center justify-center shadow-sm relative group cursor-pointer"
                    title={profile.name}
                  >
                    {renderProfileIcon(profile.iconName)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Copyright bar */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left font-mono text-[9px] text-on-surface-variant uppercase tracking-widest">
            <span>© 2026 / Blueprint Architecture Portfolio</span>
            <span className="opacity-65">SECURE CONNECTION HANDSHAKE</span>
          </div>
        </div>
      </footer>

      {/* Project Case Study modal popup */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      {/* Floating Bottom Navigation Bar (Mobile & Tablet only) */}
      <motion.nav
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 md:hidden flex items-center gap-1.5 p-1.5 rounded-full bg-white/70 backdrop-blur-lg border border-primary/10 shadow-lg max-w-[92vw] select-none"
      >
        {navSections.map((sec, idx) => {
          const isActive = activeSection === idx;
          return (
            <button
              key={`mob-nav-${sec.id}`}
              onClick={() => scrollToSection(sec.id)}
              className={`relative px-3 py-1.5 rounded-full font-mono text-[10px] tracking-wider transition-all duration-300 ${isActive
                ? 'text-primary font-bold bg-primary/10 border border-primary/15'
                : 'text-on-surface-variant hover:text-primary'
                }`}
            >
              {sec.index}
            </button>
          );
        })}
      </motion.nav>

      {/* Dynamic Back to top anchor */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-primary text-white border border-primary/10 shadow-lg hover:bg-primary/90 transition-all z-40 animate-bounce"
          aria-label="Back to top"
          id="scroll-to-top-btn"
        >
          <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
            <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  );
}
