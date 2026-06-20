import React, { useState } from 'react';
import { Mail, Send, Terminal, ShieldAlert, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [activeLogStep, setActiveLogStep] = useState<string>('');

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = 'Required';
    if (!email.trim()) {
      tempErrors.email = 'Required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Invalid address';
    }
    if (!message.trim()) {
      tempErrors.message = 'Please input a note';
    } else if (message.trim().length < 10) {
      tempErrors.message = 'Note must be at least 10 chars';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitSuccess(false);

    // Simulated high-tech transaction delivery log steps
    const logs = [
      'INITIALIZING TRANSMISSION Handshake...',
      'ESTABLISHING secure link tunnel (ECDH-P256)...',
      'ENCRYPTING packet payloads (AES-256-GCM)...',
      'ROUTING packet chunks through network nodes...',
      'VALIDATING digital signature token...",',
      'TRANSMISSION SUCCESSFUL. Payload accepted.'
    ];

    for (const log of logs) {
      setActiveLogStep(log);
      await new Promise((resolve) => setTimeout(resolve, log.includes('ENCRYPTING') || log.includes('ROUTING') ? 500 : 300));
    }

    // Reset fields
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
    setIsSubmitting(false);
    setSubmitSuccess(true);
    setActiveLogStep('');

    // Clear success banner after 6 seconds
    setTimeout(() => {
      setSubmitSuccess(false);
    }, 6000);
  };

  return (
    <div className="space-y-6 bg-white/70 backdrop-blur-md p-6 md:p-10 rounded-2xl shadow-[0_12px_40px_rgba(43,89,195,0.03)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.4)] border border-primary/10 relative overflow-hidden" id="contact-panel">
      {/* Blueprint Grid Watermark in Contact Form Background */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] pointer-events-none rounded-xl bg-[linear-gradient(#2b59c3_1px,transparent_1px),linear-gradient(90deg,#2b59c3_1px,transparent_1px)] bg-[size:20px_20px]" />
      
      {/* Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-primary/10 pb-4 relative z-10 font-mono text-[9px] uppercase tracking-wider text-on-surface-variant/80 select-none">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="font-bold text-on-surface">SECURE NODE // CONNECTED</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">CIPHER: ECDHE-RSA-AES256-GCM-SHA384</span>
          <span>LATENCY: 14ms</span>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
        {/* Pitch column */}
        <div className="lg:col-span-5 space-y-5">
          <h3 className="font-display text-2xl font-black uppercase tracking-tight text-on-surface">
            Establish Contact
          </h3>
          <p className="font-body text-xs text-on-surface-variant leading-relaxed opacity-90">
            Have a project, collaboration request, or technical inquiry? Open a direct pipeline via the secure form below. Transmissions route immediately to active channels.
          </p>

          <div className="space-y-3 pt-3 border-t border-primary/5">
            <a 
              href="mailto:mr.rajkumar3579@gmail.com"
              className="flex items-center gap-3 text-xs font-mono text-on-surface-variant hover:text-primary transition-colors group w-fit"
            >
              <div className="p-1.5 rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors">
                <Mail className="w-4 h-4 text-primary" />
              </div>
              <span>mr.rajkumar3579@gmail.com</span>
            </a>
            <div className="flex items-center gap-3 text-xs font-mono text-on-surface-variant">
              <div className="p-1.5 rounded-lg bg-emerald-500/5">
                <span className="w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center relative">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </span>
              </div>
              <span>Open for selective full-time roles & projects</span>
            </div>
          </div>
        </div>

        {/* Input fields form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4 relative z-10" id="inquiry-form">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-[0.1em] text-on-surface-variant block font-bold">
                01_ Full Name *
              </label>
              <div className="relative">
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors(prev => ({ ...prev, name: '' }));
                  }}
                  disabled={isSubmitting}
                  placeholder="Steve Woz"
                  className={`w-full bg-on-surface/[0.03] border px-4 py-3 text-sm rounded-lg font-body focus:outline-none focus:bg-on-surface/[0.01] focus:ring-1 focus:ring-primary focus:border-primary transition-all duration-300 placeholder-on-surface-variant/40 text-on-surface ${
                    errors.name ? 'border-red-500 focus:ring-red-500' : 'border-primary/10'
                  }`}
                />
                {errors.name && (
                  <span className="absolute right-3 top-3 text-[10px] font-mono text-red-500 flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> {errors.name}
                  </span>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-[0.1em] text-on-surface-variant block font-bold">
                02_ Email Address *
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                  }}
                  disabled={isSubmitting}
                  placeholder="steve@apple.com"
                  className={`w-full bg-on-surface/[0.03] border px-4 py-3 text-sm rounded-lg font-body focus:outline-none focus:bg-on-surface/[0.01] focus:ring-1 focus:ring-primary focus:border-primary transition-all duration-300 placeholder-on-surface-variant/40 text-on-surface ${
                    errors.email ? 'border-red-500 focus:ring-red-500' : 'border-primary/10'
                  }`}
                />
                {errors.email && (
                  <span className="absolute right-3 top-3 text-[10px] font-mono text-red-500 flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> {errors.email}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-1.5">
            <label htmlFor="company" className="font-mono text-[10px] uppercase tracking-[0.1em] text-on-surface-variant block font-bold">
              03_ Company Name
            </label>
            <input
              id="company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              disabled={isSubmitting}
              placeholder="Enterprise Systems Ltd."
              className="w-full bg-on-surface/[0.03] border border-primary/10 px-4 py-3 text-sm rounded-lg font-body focus:outline-none focus:bg-on-surface/[0.01] focus:ring-1 focus:ring-primary focus:border-primary transition-all duration-300 placeholder-on-surface-variant/40 text-on-surface"
            />
          </div>

          {/* Message */}
          <div className="space-y-1.5">
            <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-[0.1em] text-on-surface-variant block font-bold">
              04_ Message Body *
            </label>
            <div className="relative">
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors(prev => ({ ...prev, message: '' }));
                }}
                disabled={isSubmitting}
                placeholder="We are looking for a backend developer to build robust systems..."
                className={`w-full bg-on-surface/[0.03] border px-4 py-3 text-sm rounded-lg font-body focus:outline-none focus:bg-on-surface/[0.01] focus:ring-1 focus:ring-primary focus:border-primary transition-all duration-300 placeholder-on-surface-variant/40 text-on-surface resize-none ${
                  errors.message ? 'border-red-500 focus:ring-red-500' : 'border-primary/10'
                }`}
              />
              {errors.message && (
                <span className="absolute right-3 bottom-3 text-[10px] font-mono text-red-500 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" /> {errors.message}
                </span>
              )}
            </div>
          </div>

          {/* Live Action logs shell while sending */}
          <AnimatePresence>
            {isSubmitting && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-[#040a12] p-4 rounded-lg border border-primary/20 text-white font-mono text-[10px] space-y-2 overflow-hidden shadow-inner"
              >
                <div className="flex items-center justify-between border-b border-primary/10 pb-1.5 text-primary">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 animate-pulse" />
                    <span>SYS_TRANSMISSION_CONSOL // IN_PROGRESS</span>
                  </div>
                  <span className="animate-ping w-1.5 h-1.5 rounded-full bg-primary" />
                </div>
                <div className="text-emerald-400 pl-4 py-1 font-mono tracking-wide leading-relaxed min-h-[2.5em] flex items-center gap-2 border-l border-emerald-500/20">
                  <span className="text-emerald-500/50">&gt;</span>
                  <span className="animate-pulse">{activeLogStep}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success Banner */}
          <AnimatePresence>
            {submitSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/20 p-4 rounded-lg flex items-start gap-3.5 text-emerald-800 dark:text-emerald-300"
              >
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold">Transmission Dispatch Succeeded!</p>
                  <p className="opacity-90 mt-0.5">Your inquiry transaction packet has been routed and delivered successfully.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit btn */}
          <div className="pt-2 flex justify-end">
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 4px 15px rgba(43, 89, 195, 0.2)" }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-primary text-white font-mono text-[10px] uppercase tracking-[0.2em] rounded-lg hover:bg-primary/95 transition-all flex items-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
              id="submit-inquiry-btn"
            >
              <Send className="w-3.5 h-3.5" />
              Send Transmission
            </motion.button>
          </div>
        </form>
      </div>
    </div>
  );
}
