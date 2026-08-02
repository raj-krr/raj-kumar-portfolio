import { useEffect, useState } from 'react';
import { Project } from '../types';
import {
  X,
  Database,
  Workflow,
  Terminal,
  Server,
  Globe,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Layers,
  ExternalLink,
  Code2,
  Copy,
  Check,
  Zap,
  ShieldCheck,
  FolderGit2,
  Cpu,
  Radio,
  Activity,
  ArrowDown,
  Share2,
  Lock,
  HardDrive,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

type TabType = 'overview' | 'problems' | 'features' | 'architecture' | 'links';

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [copiedCode, setCopiedCode] = useState(false);

  // Prevent background scrolling when modal is active and reset tab
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      setActiveTab('overview');
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project) return null;

  const handleCopyCode = () => {
    if (project?.architecture.codeSnippet) {
      navigator.clipboard.writeText(project.architecture.codeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const navTabs: { id: TabType; label: string; icon: any }[] = [
    { id: 'overview', label: 'OVERVIEW', icon: Sparkles },
    { id: 'problems', label: 'PROBLEM SOLVED', icon: ShieldCheck },
    { id: 'features', label: 'FEATURES', icon: Zap },
    { id: 'architecture', label: 'ARCHITECTURE', icon: Layers },
    { id: 'links', label: 'REPOSITORIES', icon: FolderGit2 }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6" id="project-modal-container">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-zinc-950/80 backdrop-blur-md"
          id="project-modal-backdrop"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative bg-white dark:bg-zinc-900 w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl border border-primary/20 flex flex-col z-10 text-on-surface"
          id="project-modal"
        >
          {/* Header with Navigation Bar */}
          <div className="bg-white dark:bg-zinc-900 border-b border-primary/10 px-5 py-4 sm:px-6 sm:py-5 flex flex-col gap-4 shrink-0 shadow-sm z-20">
            {/* Top Row: Title & Close */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-primary font-black bg-primary/10 px-2.5 py-1 rounded border border-primary/20 select-none">
                  {project.number}
                </span>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <h3 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-on-surface" id="modal-title">
                    {project.title}
                  </h3>
                  <span className="text-xs font-mono text-primary uppercase font-bold tracking-wider opacity-80">
                    // SYSTEM BLUEPRINTS & SPECIFICATION
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-on-surface-variant hover:bg-primary/10 hover:text-primary transition-all cursor-pointer"
                aria-label="Close modal"
                id="close-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Sectioned Navbar (Tabs) */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-t border-primary/10 pt-3">
              {navTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-lg font-mono text-[11px] uppercase tracking-wider font-bold transition-all duration-200 flex items-center gap-2 shrink-0 cursor-pointer select-none ${
                      isActive
                        ? 'bg-primary text-white shadow-md shadow-primary/25'
                        : 'text-on-surface-variant hover:text-primary hover:bg-primary/5'
                    }`}
                    id={`nav-tab-${tab.id}`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-primary'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Modal Content Body */}
          <div className="p-5 sm:p-6 md:p-8 overflow-y-auto flex-1 space-y-8 scrollbar-thin">
            {/* 1. OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Hero Summary Box */}
                <div className="p-6 rounded-xl bg-gradient-to-br from-primary/5 via-primary/[0.02] to-transparent border border-primary/15 space-y-4">
                  <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest font-bold">
                    <Sparkles className="w-4 h-4" />
                    <span>01_ SYSTEM_SUMMARY</span>
                  </div>
                  <p className="font-body text-base text-on-surface leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="space-y-3">
                  <span className="font-mono text-xs text-on-surface-variant uppercase font-bold tracking-wider">
                    Core Technologies & Infrastructure
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-3 py-1.5 rounded-lg bg-primary/5 border border-primary/15 text-primary font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Engineering Highlights */}
                <div className="space-y-4 pt-2">
                  <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold block border-b border-primary/10 pb-2">
                    02_ ENGINEERING_HIGHLIGHTS
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.bulletPoints.map((bullet, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl border border-primary/10 bg-white dark:bg-zinc-800/50 flex items-start gap-3 shadow-sm hover:border-primary/25 transition-all"
                      >
                        <span className="font-mono text-xs font-bold text-primary bg-primary/10 w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architecture Quick Preview */}
                <div className="p-5 rounded-xl border border-primary/10 bg-surface-container-low/40 space-y-3">
                  <span className="font-mono text-xs text-on-surface-variant uppercase font-bold tracking-wider block">
                    Domain Overview
                  </span>
                  <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {project.architecture.overview}
                  </p>
                </div>
              </motion.div>
            )}

            {/* 2. PROBLEM SOLVED TAB */}
            {activeTab === 'problems' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="border-b border-primary/10 pb-3">
                  <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">
                    02_ PROBLEM_&_ENGINEERED_SOLUTIONS
                  </span>
                  <h4 className="font-display text-lg font-bold text-on-surface mt-1">
                    Technical Challenges & Architectural Resolutions
                  </h4>
                </div>

                {project.problemSolved && project.problemSolved.length > 0 ? (
                  <div className="grid grid-cols-1 gap-5">
                    {project.problemSolved.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-5 sm:p-6 rounded-xl border border-primary/15 bg-white dark:bg-zinc-800/40 shadow-sm space-y-4 hover:shadow-md transition-all"
                      >
                        {/* Problem Statement */}
                        <div className="flex items-start gap-3 p-3.5 rounded-lg bg-red-500/5 border border-red-500/15">
                          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                          <div className="space-y-1">
                            <span className="font-mono text-[10px] font-extrabold uppercase text-red-600 dark:text-red-400 tracking-wider">
                              CHALLENGE #{idx + 1}
                            </span>
                            <p className="font-body text-xs sm:text-sm font-medium text-on-surface leading-relaxed">
                              {item.problem}
                            </p>
                          </div>
                        </div>

                        {/* Engineered Solution */}
                        <div className="flex items-start gap-3 p-3.5 rounded-lg bg-emerald-500/5 border border-emerald-500/15">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                          <div className="space-y-1">
                            <span className="font-mono text-[10px] font-extrabold uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
                              ENGINEERED SOLUTION
                            </span>
                            <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                              {item.solution}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 rounded-xl border border-dashed border-primary/20 text-center text-on-surface-variant font-mono text-xs">
                    No explicit problem items configured for this specification.
                  </div>
                )}
              </motion.div>
            )}

            {/* 3. FEATURES TAB */}
            {activeTab === 'features' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="border-b border-primary/10 pb-3">
                  <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">
                    03_ KEY_PLATFORM_CAPABILITIES
                  </span>
                  <h4 className="font-display text-lg font-bold text-on-surface mt-1">
                    System Subsystems & Core Capabilities
                  </h4>
                </div>

                {project.features && project.features.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {project.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-xl border border-primary/15 bg-white dark:bg-zinc-800/40 shadow-sm space-y-2.5 hover:border-primary/30 transition-all flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2.5 text-primary">
                            <Zap className="w-4 h-4 text-primary" />
                            <h5 className="font-display text-sm font-extrabold text-on-surface uppercase tracking-tight">
                              {feat.title}
                            </h5>
                          </div>
                          <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                            {feat.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 rounded-xl border border-dashed border-primary/20 text-center text-on-surface-variant font-mono text-xs">
                    No features configured for this specification.
                  </div>
                )}
              </motion.div>
            )}

            {/* 4. ARCHITECTURE TAB */}
            {activeTab === 'architecture' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                {/* System Architecture & Request Flow Diagram */}
                {(project.architecture.diagram || project.architecture.diagramImage) && (
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-primary/10 pb-3">
                      <div>
                        <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold block">
                          01_ SYSTEM_CONNECTIVITY_&_REQUEST_FLOW
                        </span>
                        <h4 className="font-display text-lg font-bold text-on-surface mt-0.5">
                          How Client Requests Flow Through Architecture
                        </h4>
                      </div>
                      <span className="font-mono text-[10px] text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20 font-bold self-start sm:self-auto">
                        FULL-STACK TOPOLOGY
                      </span>
                    </div>

                    {/* Interactive Detailed System Architecture Diagram */}
                    <div className="space-y-4">
                      {/* Subtitle */}
                      <p className="font-body text-xs sm:text-sm text-on-surface-variant bg-primary/5 p-3 rounded-lg border border-primary/10 leading-relaxed">
                        {project.id === 'chitchat'
                          ? 'ChitChat utilizes a high-concurrency architecture to power real-time messaging, WebRTC calling, and Groq AI smart replies.'
                          : `${project.title} utilizes a high-concurrency architecture to manage real-time interactions across distributed systems.`}
                      </p>

                      {/* Main Diagram Viewer Container */}
                      <div className="relative rounded-2xl bg-[#090b10] border border-zinc-800 p-4 sm:p-6 overflow-hidden text-white shadow-2xl">
                        {/* Top Control Bar: Copy Button */}
                        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(`${project.title} Architecture Overview`);
                              setCopiedCode(true);
                              setTimeout(() => setCopiedCode(false), 2000);
                            }}
                            className="p-2 rounded-lg bg-zinc-800/90 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 transition-all cursor-pointer shadow-md"
                            title="Copy Diagram Specs"
                          >
                            {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Scalable Vector SVG Canvas */}
                        <div className="overflow-x-auto scrollbar-thin py-2">
                          <div className="w-full min-w-[850px] flex justify-center">
                            {project.id === 'agentdesk' ? (
                              <svg viewBox="0 0 880 540" className="w-full h-auto max-w-[880px] font-sans">
                                <defs>
                                  <marker id="ad-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#888888" />
                                  </marker>
                                </defs>

                                {/* 1. TOP CIRCLE NODE: User / Support Ticket */}
                                <circle cx="440" cy="35" r="24" fill="#1c1f26" stroke="#666" strokeWidth="1.5" />
                                <text x="440" y="39" fill="#fff" fontSize="10" fontWeight="600" textAnchor="middle">User / Support Ticket</text>

                                {/* Arrow down to Next.js Client */}
                                <path d="M 440 60 L 440 100" stroke="#777" strokeWidth="1.2" markerEnd="url(#ad-arr)" />
                                <rect x="395" y="73" width="90" height="15" rx="3" fill="#14171f" />
                                <text x="440" y="84" fill="#a1a1aa" fontSize="8.5" textAnchor="middle">SSE Stream (Axios)</text>

                                {/* 2. FRONTEND CLIENT BOX */}
                                <rect x="330" y="100" width="220" height="38" rx="4" fill="#222630" stroke="#38bdf8" strokeWidth="1.5" />
                                <text x="440" y="118" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">Next.js 16 Web Client</text>
                                <text x="440" y="131" fill="#38bdf8" fontSize="8.5" textAnchor="middle">App Router • Interactive Sandbox • Realtime SSE</text>

                                {/* Arrow down to Intent Router */}
                                <path d="M 440 138 L 440 200" stroke="#777" strokeWidth="1.2" markerEnd="url(#ad-arr)" />
                                <rect x="385" y="160" width="110" height="16" rx="3" fill="#14171f" stroke="#333" strokeWidth="1" />
                                <text x="440" y="171" fill="#38bdf8" fontSize="8.5" fontWeight="bold" textAnchor="middle">Hono.js API Gateway</text>

                                {/* 3. MULTI-AGENT ROUTER & ORCHESTRATION LAYER */}
                                <rect x="35" y="200" width="810" height="185" rx="8" fill="#14171f" stroke="#a855f7" strokeWidth="1.5" />
                                <text x="440" y="217" fill="#c084fc" fontSize="10" fontWeight="bold" letterSpacing="0.5" textAnchor="middle">
                                  MULTI-AGENT ORCHESTRATION ENGINE (Groq Llama 3.1 8B Intent Classifier)
                                </text>

                                {/* Intent Router Agent Box - Groq AI */}
                                <rect x="305" y="230" width="270" height="36" rx="6" fill="#2e1065" stroke="#c084fc" strokeWidth="1.5" />
                                <text x="440" y="246" fill="#f472b6" fontSize="10.5" fontWeight="bold" textAnchor="middle">⚡ Groq LLM Intent Router Agent</text>
                                <text x="440" y="258" fill="#e9d5ff" fontSize="8" textAnchor="middle">Groq llama-3.1-8b-instant + Vercel AI SDK</text>

                                {/* Router Paths to Sub-Agents */}
                                <path d="M 360 262 L 170 300" stroke="#777" strokeWidth="1" markerEnd="url(#ad-arr)" />
                                <path d="M 440 262 L 440 300" stroke="#777" strokeWidth="1" markerEnd="url(#ad-arr)" />
                                <path d="M 520 262 L 710 300" stroke="#777" strokeWidth="1" markerEnd="url(#ad-arr)" />

                                {/* Sub-Agent 1: Order Agent */}
                                <rect x="80" y="300" width="180" height="36" rx="4" fill="#1c1f26" stroke="#444" strokeWidth="1" />
                                <text x="170" y="316" fill="#e4e4e7" fontSize="9.5" fontWeight="600" textAnchor="middle">📦 Order Agent</text>
                                <text x="170" y="328" fill="#a1a1aa" fontSize="7.5" textAnchor="middle">Tracking, Returns & Policies</text>

                                {/* Sub-Agent 2: Billing Agent */}
                                <rect x="350" y="300" width="180" height="36" rx="4" fill="#1c1f26" stroke="#444" strokeWidth="1" />
                                <text x="440" y="316" fill="#e4e4e7" fontSize="9.5" fontWeight="600" textAnchor="middle">💳 Billing Agent</text>
                                <text x="440" y="328" fill="#a1a1aa" fontSize="7.5" textAnchor="middle">Invoices, Refunds & Disputes</text>

                                {/* Sub-Agent 3: Support Agent (RAG) */}
                                <rect x="620" y="300" width="180" height="36" rx="4" fill="#1c1f26" stroke="#444" strokeWidth="1" />
                                <text x="710" y="316" fill="#e4e4e7" fontSize="9.5" fontWeight="600" textAnchor="middle">🤖 Support Agent (RAG)</text>
                                <text x="710" y="328" fill="#fbbf24" fontSize="7.5" textAnchor="middle">pgvector Cosine Search (&lt;=&gt;)</text>

                                {/* 4. DATA & EMBEDDING LAYER */}
                                <rect x="70" y="410" width="740" height="95" rx="8" fill="#14171f" stroke="#10b981" strokeWidth="1.5" />
                                <text x="440" y="426" fill="#34d399" fontSize="10" fontWeight="bold" textAnchor="middle">
                                  DATA & EMBEDDING LAYER (PostgreSQL pgvector + Local HuggingFace embeddings)
                                </text>

                                {/* Local Embedding Node */}
                                <rect x="100" y="435" width="220" height="50" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                                <text x="210" y="455" fill="#38bdf8" fontSize="9.5" fontWeight="bold" textAnchor="middle">🤗 HuggingFace MiniLM-L6-v2</text>
                                <text x="210" y="470" fill="#94a3b8" fontSize="8" textAnchor="middle">On-Device 384d Vector Embeddings</text>

                                {/* Connection arrow between HuggingFace and pgvector */}
                                <path d="M 320 460 L 530 460" stroke="#34d399" strokeWidth="1" strokeDasharray="3 2" markerEnd="url(#ad-arr)" />
                                <text x="425" y="454" fill="#34d399" fontSize="8" textAnchor="middle">&lt;=&gt; Cosine Match</text>

                                {/* PostgreSQL DB Node */}
                                <g transform="translate(540, 430)">
                                  <ellipse cx="100" cy="10" rx="80" ry="12" fill="#27272a" stroke="#10b981" strokeWidth="1.2" />
                                  <path d="M 20 10 L 20 45 C 20 58 180 58 180 45 L 180 10" fill="#18181b" stroke="#10b981" strokeWidth="1.2" />
                                  <text x="100" y="27" fill="#fff" fontSize="10" fontWeight="bold" textAnchor="middle">PostgreSQL + pgvector</text>
                                  <text x="100" y="40" fill="#34d399" fontSize="7.5" textAnchor="middle">Prisma ORM • Vector Cosine Search</text>
                                </g>
                              </svg>
                            ) : (
                              <svg viewBox="0 0 880 540" className="w-full h-auto max-w-[880px] font-sans">
                                <defs>
                                  <marker id="vow-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#888888" />
                                  </marker>
                                </defs>

                                {/* 1. TOP CIRCLE NODE: User/Client */}
                                <circle cx="440" cy="35" r="24" fill="#1c1f26" stroke="#666" strokeWidth="1.5" />
                                <text x="440" y="39" fill="#fff" fontSize="10" fontWeight="600" textAnchor="middle">User/Client</text>

                                {/* Arrow down labeled React + Vite */}
                                <path d="M 440 60 L 440 100" stroke="#777" strokeWidth="1.2" markerEnd="url(#vow-arr)" />
                                <rect x="405" y="73" width="70" height="15" rx="3" fill="#14171f" />
                                <text x="440" y="84" fill="#a1a1aa" fontSize="9" textAnchor="middle">
                                  {project.id === 'chitchat' ? 'React 19 + Vite 7' : 'React 19 + Vite'}
                                </text>

                                {/* 2. FRONTEND WEB APP BOX */}
                                <rect x="340" y="100" width="200" height="38" rx="4" fill="#222630" stroke="#38bdf8" strokeWidth="1.5" />
                                <text x="440" y="118" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">Frontend Web App</text>
                                <text x="440" y="131" fill="#38bdf8" fontSize="8.5" textAnchor="middle">
                                  {project.id === 'chitchat'
                                    ? 'Optimistic UI • WebRTC Call • Groq AI'
                                    : '2D Canvas • Redux Persist • WebRTC'}
                                </text>

                                {/* Paths from Frontend Web App */}
                                {/* Path 1 Left: HTTP/REST -> Node.js Backend */}
                                <path d="M 370 138 L 220 230" stroke="#777" strokeWidth="1.2" markerEnd="url(#vow-arr)" />
                                <rect x="250" y="168" width="75" height="16" rx="3" fill="#14171f" stroke="#333" strokeWidth="1" />
                                <text x="287" y="179" fill="#38bdf8" fontSize="8.5" fontWeight="bold" textAnchor="middle">HTTP / REST</text>

                                {/* Path 2 Middle: WS/Socket.io -> Real-time Engine */}
                                <path d="M 440 138 L 550 230" stroke="#777" strokeWidth="1.2" markerEnd="url(#vow-arr)" />
                                <rect x="445" y="168" width="85" height="16" rx="3" fill="#14171f" stroke="#333" strokeWidth="1" />
                                <text x="487" y="179" fill="#34d399" fontSize="8.5" fontWeight="bold" textAnchor="middle">
                                  {project.id === 'chitchat' ? 'WS / Socket.io 4' : 'WS / Socket.io (~16Hz)'}
                                </text>

                                {/* Path 3 Right: Redux Persist -> Local State */}
                                <path d="M 530 118 L 765 118 L 765 230" fill="none" stroke="#777" strokeWidth="1.2" markerEnd="url(#vow-arr)" />
                                <rect x="685" y="110" width="70" height="16" rx="3" fill="#14171f" stroke="#333" strokeWidth="1" />
                                <text x="720" y="121" fill="#a1a1aa" fontSize="8.5" textAnchor="middle">Redux Persist</text>

                                {/* Local State Storage Icon Node */}
                                <g transform="translate(720, 230)">
                                  <ellipse cx="45" cy="10" rx="35" ry="10" fill="#27272a" stroke="#666" strokeWidth="1.2" />
                                  <path d="M 10 10 L 10 38 C 10 46 80 46 80 38 L 80 10" fill="#18181b" stroke="#666" strokeWidth="1.2" />
                                  <text x="45" y="28" fill="#fff" fontSize="9.5" fontWeight="600" textAnchor="middle">Local State</text>
                                </g>

                                {/* 3. BACKEND SERVICES LARGE CONTAINER BOX */}
                                <rect x="35" y="200" width="665" height="185" rx="8" fill="#14171f" stroke="#3b82f6" strokeWidth="1.5" />
                                <text x="367" y="217" fill="#60a5fa" fontSize="10" fontWeight="bold" letterSpacing="0.5" textAnchor="middle">
                                  BACKEND SERVICES ENGINE (Express 5 + TypeScript + Socket.io 4.8)
                                </text>

                                {/* Node.js / Express Backend Box */}
                                <rect x="130" y="230" width="180" height="32" rx="4" fill="#222630" stroke="#555" strokeWidth="1.2" />
                                <text x="220" y="250" fill="#fff" fontSize="10" fontWeight="bold" textAnchor="middle">Node.js / Express Backend</text>

                                {/* Express Sub-services */}
                                {/* Auth Service / JWT */}
                                <path d="M 180 262 L 110 300" stroke="#666" strokeWidth="1" markerEnd="url(#vow-arr)" />
                                <rect x="45" y="300" width="130" height="34" rx="4" fill="#1c1f26" stroke="#444" strokeWidth="1" />
                                <text x="110" y="316" fill="#e4e4e7" fontSize="9" fontWeight="600" textAnchor="middle">Auth Service / JWT</text>
                                <text x="110" y="327" fill="#a1a1aa" fontSize="7.5" textAnchor="middle">
                                  {project.id === 'chitchat' ? 'HttpOnly JWT & OTP' : 'Dual-Token RBAC'}
                                </text>

                                {/* Workspace / Social Management */}
                                <path d="M 220 262 L 230 300" stroke="#666" strokeWidth="1" markerEnd="url(#vow-arr)" />
                                <rect x="185" y="300" width="135" height="34" rx="4" fill="#1c1f26" stroke="#444" strokeWidth="1" />
                                <text x="252" y="316" fill="#e4e4e7" fontSize="9" fontWeight="600" textAnchor="middle">
                                  {project.id === 'chitchat' ? 'Social & Friend Manager' : 'Workspace Management'}
                                </text>
                                <text x="252" y="327" fill="#a1a1aa" fontSize="7.5" textAnchor="middle">
                                  {project.id === 'chitchat' ? 'Friends & Blocking' : 'Teams & Invites'}
                                </text>

                                {/* AI Engine - Google Gemini / Groq */}
                                <path d="M 270 262 L 390 300" stroke="#666" strokeWidth="1" markerEnd="url(#vow-arr)" />
                                <rect x="330" y="300" width="140" height="34" rx="4" fill="#1c1f26" stroke="#444" strokeWidth="1" />
                                <text x="400" y="316" fill="#e4e4e7" fontSize="9" fontWeight="600" textAnchor="middle">
                                  {project.id === 'chitchat' ? 'AI Engine - Groq Llama' : 'AI Engine - Google Gemini'}
                                </text>
                                <text x="400" y="327" fill="#fbbf24" fontSize="7.5" textAnchor="middle">
                                  {project.id === 'chitchat' ? 'Llama 3.3 70B Chips' : '@google/genai Copilot'}
                                </text>

                                {/* Real-time Engine Box */}
                                <rect x="470" y="230" width="160" height="32" rx="4" fill="#222630" stroke="#555" strokeWidth="1.2" />
                                <text x="550" y="250" fill="#fff" fontSize="10" fontWeight="bold" textAnchor="middle">Real-time Engine</text>

                                {/* Socket.io Sub-services */}
                                {/* Presence Tracking / Anti-Spam */}
                                <path d="M 500 262 L 410 300" stroke="#666" strokeWidth="1" markerEnd="url(#vow-arr)" />
                                <rect x="350" y="300" width="110" height="34" rx="4" fill="#1c1f26" stroke="#444" strokeWidth="1" />
                                <text x="405" y="316" fill="#e4e4e7" fontSize="9" fontWeight="600" textAnchor="middle">
                                  {project.id === 'chitchat' ? 'Presence & Anti-Spam' : 'Presence Tracking'}
                                </text>
                                <text x="405" y="327" fill="#34d399" fontSize="7.5" textAnchor="middle">
                                  {project.id === 'chitchat' ? '800ms / 25msg Mute' : 'Zero-DB ~16Hz Relay'}
                                </text>

                                {/* Messaging Service */}
                                <path d="M 550 262 L 530 300" stroke="#666" strokeWidth="1" markerEnd="url(#vow-arr)" />
                                <rect x="475" y="300" width="110" height="34" rx="4" fill="#1c1f26" stroke="#444" strokeWidth="1" />
                                <text x="530" y="316" fill="#e4e4e7" fontSize="9" fontWeight="600" textAnchor="middle">Messaging Service</text>
                                <text x="530" y="327" fill="#a1a1aa" fontSize="7.5" textAnchor="middle">
                                  {project.id === 'chitchat' ? '1-on-1 & Group Rooms' : 'Channels & DMs'}
                                </text>

                                {/* Room / WebRTC Management */}
                                <path d="M 600 262 L 640 300" stroke="#666" strokeWidth="1" markerEnd="url(#vow-arr)" />
                                <rect x="595" y="300" width="115" height="34" rx="4" fill="#1c1f26" stroke="#444" strokeWidth="1" />
                                <text x="652" y="316" fill="#e4e4e7" fontSize="9" fontWeight="600" textAnchor="middle">
                                  {project.id === 'chitchat' ? 'WebRTC P2P Signaling' : 'Room Management'}
                                </text>
                                <text x="652" y="327" fill="#a855f7" fontSize="7.5" textAnchor="middle">
                                  {project.id === 'chitchat' ? 'SDP & ICE Relay' : 'WebRTC SFU Call Mesh'}
                                </text>

                                {/* 4. DATA LAYER CONTAINER BOX */}
                                <rect x="70" y="410" width="580" height="95" rx="8" fill="#14171f" stroke="#10b981" strokeWidth="1.5" />
                                <text x="360" y="426" fill="#34d399" fontSize="10" fontWeight="bold" textAnchor="middle">Data Layer (MongoDB Atlas Database)</text>

                                {/* Connections to MongoDB */}
                                {/* Auth -> MongoDB */}
                                <path d="M 110 334 L 110 445 L 250 445" fill="none" stroke="#666" strokeWidth="1" markerEnd="url(#vow-arr)" />
                                {/* Workspace -> MongoDB */}
                                <path d="M 250 334 L 250 445" stroke="#666" strokeWidth="1" markerEnd="url(#vow-arr)" />
                                {/* Messaging -> MongoDB */}
                                <path d="M 530 334 L 530 445 L 390 445" fill="none" stroke="#666" strokeWidth="1" markerEnd="url(#vow-arr)" />

                                {/* MongoDB / NoSQL Cylinder DB Node */}
                                <g transform="translate(240, 430)">
                                  <ellipse cx="80" cy="10" rx="60" ry="12" fill="#27272a" stroke="#10b981" strokeWidth="1.2" />
                                  <path d="M 20 10 L 20 40 C 20 52 140 52 140 40 L 140 10" fill="#18181b" stroke="#10b981" strokeWidth="1.2" />
                                  <text x="80" y="27" fill="#fff" fontSize="10" fontWeight="bold" textAnchor="middle">MongoDB / NoSQL</text>
                                  <text x="80" y="38" fill="#34d399" fontSize="7.5" textAnchor="middle">
                                    {project.id === 'chitchat' ? '5 Schemas via Mongoose' : '10 Schemas via Mongoose'}
                                  </text>
                                </g>
                              </svg>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Step-by-Step Request Lifecycle Mechanics */}
                    {project.architecture.dataFlow && project.architecture.dataFlow.length > 0 && (
                      <div className="space-y-4 pt-2">
                        <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold block border-b border-primary/10 pb-2">
                          02_ STEP_BY_STEP_REQUEST_LIFECYCLE_MECHANICS
                        </span>
                        <div className="grid grid-cols-1 gap-4">
                          {project.architecture.dataFlow.map((flow, idx) => {
                            const [title, ...descParts] = flow.split(': ');
                            const description = descParts.join(': ');
                            return (
                              <div
                                key={idx}
                                className="p-4 sm:p-5 rounded-xl border border-primary/15 bg-white dark:bg-zinc-800/40 space-y-2"
                              >
                                <div className="flex items-center gap-2 text-primary font-mono text-xs font-bold uppercase">
                                  <span className="w-5 h-5 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-[10px]">
                                    {idx + 1}
                                  </span>
                                  <span>{title}</span>
                                </div>
                                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed pl-7">
                                  {description || flow}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                  </div>
                )}

                {/* Tech Stack & Data Models Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Tech Stack */}
                  <div className="space-y-4 p-5 rounded-xl bg-white dark:bg-zinc-800/40 border border-primary/15 shadow-sm">
                    <div className="flex items-center gap-2 text-primary">
                      <Server className="w-4 h-4" />
                      <span className="font-mono text-xs uppercase tracking-widest font-bold">
                        02_ INFRASTRUCTURE_&_STACK
                      </span>
                    </div>
                    <div className="space-y-2.5 pt-1">
                      {Object.entries(project.architecture.techStack).map(([layer, technologies]) => (
                        <div
                          key={layer}
                          className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3 py-2 border-b border-dashed border-primary/10 last:border-0 text-xs"
                        >
                          <span className="font-mono font-bold text-on-surface-variant uppercase text-[10px]">
                            {layer}
                          </span>
                          <span className="sm:col-span-2 font-body font-medium text-on-surface">
                            {technologies}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Data Models */}
                  <div className="space-y-4 p-5 rounded-xl bg-white dark:bg-zinc-800/40 border border-primary/15 shadow-sm">
                    <div className="flex items-center gap-2 text-primary">
                      <Database className="w-4 h-4" />
                      <span className="font-mono text-xs uppercase tracking-widest font-bold">
                        03_ DATABASE_SCHEMAS
                      </span>
                    </div>
                    <ul className="space-y-2 pt-1 max-h-[300px] overflow-y-auto scrollbar-thin">
                      {project.architecture.databaseSchema.map((schemaLine, idx) => (
                        <li
                          key={idx}
                          className="font-mono text-xs text-on-surface bg-primary/5 p-2.5 border border-primary/10 rounded-lg"
                        >
                          {schemaLine}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Transactive Data Flow */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-primary">
                    <Workflow className="w-4 h-4" />
                    <span className="font-mono text-xs uppercase tracking-widest font-bold">
                      04_ TRANSACTIVE_DATA_FLOW
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.architecture.dataFlow.map((flowStep, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-white dark:bg-zinc-800/40 border border-primary/15 rounded-xl flex gap-3.5 items-start shadow-sm"
                      >
                        <span className="font-mono text-xs font-black text-primary bg-primary/10 border border-primary/20 w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                          {(idx + 1).toString().padStart(2, '0')}
                        </span>
                        <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                          {flowStep}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Detailed System Architecture Deep-Dive */}
                {project.architecture.detailedArchitecture && project.architecture.detailedArchitecture.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-primary">
                      <Cpu className="w-4 h-4" />
                      <span className="font-mono text-xs uppercase tracking-widest font-bold">
                        05_ DETAILED_SYSTEM_ARCHITECTURE
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      {project.architecture.detailedArchitecture.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-5 bg-white dark:bg-zinc-800/50 border border-primary/15 rounded-xl space-y-2 shadow-sm"
                        >
                          <div className="flex items-center gap-2 text-primary font-mono text-xs font-bold uppercase tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-primary" />
                            <span>DEEP-DIVE MECHANIC #{idx + 1}</span>
                          </div>
                          <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* 5. REPOSITORIES & LINKS TAB */}
            {activeTab === 'links' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="border-b border-primary/10 pb-3">
                  <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">
                    05_ REPOSITORIES_&_DEPLOYS
                  </span>
                  <h4 className="font-display text-lg font-bold text-on-surface mt-1">
                    Source Code & Live Service Links
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.links && project.links.length > 0 ? (
                    project.links.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-5 rounded-xl border border-primary/15 bg-white dark:bg-zinc-800/40 hover:bg-primary/5 hover:border-primary/30 transition-all flex items-center justify-between group shadow-sm"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                            {link.type === 'live' ? (
                              <Globe className="w-5 h-5" />
                            ) : (
                              <FolderGit2 className="w-5 h-5" />
                            )}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-display text-sm font-extrabold text-on-surface group-hover:text-primary transition-colors">
                              {link.label}
                            </span>
                            <span className="font-mono text-[10px] text-on-surface-variant truncate max-w-[220px]">
                              {link.url}
                            </span>
                          </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    ))
                  ) : (
                    <a
                      href={project.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-5 rounded-xl border border-primary/15 bg-white dark:bg-zinc-800/40 hover:bg-primary/5 hover:border-primary/30 transition-all flex items-center justify-between group shadow-sm sm:col-span-2"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                          <Globe className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-display text-sm font-extrabold text-on-surface group-hover:text-primary transition-colors">
                            {project.linkText}
                          </span>
                          <span className="font-mono text-[10px] text-on-surface-variant">
                            {project.linkUrl}
                          </span>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          {/* Modal Actions Footer */}
          <div className="p-4 sm:px-6 bg-white dark:bg-zinc-900 border-t border-primary/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-neutral-100 dark:bg-zinc-800 hover:bg-neutral-200 dark:hover:bg-zinc-700 text-on-surface-variant font-mono text-[11px] uppercase tracking-wider font-semibold transition-all cursor-pointer"
              id="modal-close-utility-btn"
            >
              Close Specification
            </button>
            <a
              href={project.linkUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-2 rounded-lg bg-primary text-white font-mono text-[11px] uppercase tracking-wider font-bold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-md cursor-pointer"
              id="modal-launch-demo-btn"
            >
              <Globe className="w-4 h-4" />
              <span>Launch Service ({project.linkText})</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
