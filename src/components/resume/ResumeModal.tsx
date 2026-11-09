import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO, WORK_EXPERIENCE, SKILL_GROUPS } from '../../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10">
        <div className="fixed inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-4xl bg-zinc-950 rounded-2xl border border-netflix-border shadow-2xl overflow-hidden my-auto text-left"
        >
          {/* Top Bar with Actions */}
          <div className="flex items-center justify-between px-6 py-4 bg-zinc-900 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <span className="font-bebas text-xl text-white tracking-wider">
                CURRICULUM VITAE
              </span>
              <span className="px-2 py-0.5 rounded bg-netflix-red/20 text-netflix-red text-[11px] font-mono font-semibold">
                OFFICIAL RECORD
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white transition-colors"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5 text-zinc-300" />
                <span className="hidden sm:inline">Print / Save PDF</span>
              </button>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close Resume"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Printable Document Sheet */}
          <div className="p-6 sm:p-10 max-h-[80vh] overflow-y-auto bg-white text-zinc-900 font-sans print:p-0 print:max-h-none print:overflow-visible">
            {/* Header */}
            <div className="border-b-2 border-zinc-900 pb-6 mb-6">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 mb-1">
                {PERSONAL_INFO.name}
              </h1>
              <div className="text-sm font-semibold tracking-wider text-rose-700 uppercase mb-3">
                {PERSONAL_INFO.title}
              </div>

              {/* Coordinates Bar */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-zinc-600 font-medium">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-zinc-800" />
                  {PERSONAL_INFO.location}
                </span>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-1 hover:text-rose-700">
                  <Mail className="w-3.5 h-3.5 text-zinc-800" />
                  {PERSONAL_INFO.email}
                </a>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-zinc-800" />
                  {PERSONAL_INFO.phone}
                </span>
                <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-rose-700">
                  <Github className="w-3.5 h-3.5 text-zinc-800" />
                  github.com/MALIBALAJI95
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-rose-700">
                  <Linkedin className="w-3.5 h-3.5 text-zinc-800" />
                  linkedin.com/in/balaji-mali0905
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="mb-6">
              <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-zinc-900 border-b border-zinc-300 pb-1 mb-2">
                Professional Profile
              </h2>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                {PERSONAL_INFO.bio}
              </p>
            </div>

            {/* Education */}
            <div className="mb-6">
              <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-zinc-900 border-b border-zinc-300 pb-1 mb-3">
                Education
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1">
                <div className="font-bold text-sm text-zinc-950">
                  {PERSONAL_INFO.education.institution} — Bengaluru, India
                </div>
                <div className="text-xs font-medium text-zinc-600">
                  {PERSONAL_INFO.education.period}
                </div>
              </div>
              <div className="text-xs font-semibold text-rose-700 mb-1">
                {PERSONAL_INFO.education.degree} ({PERSONAL_INFO.education.status})
              </div>
              <p className="text-xs text-zinc-600">
                <span className="font-medium text-zinc-800">Core Focus: </span>
                {PERSONAL_INFO.education.keyFocus}
              </p>
            </div>

            {/* Experience */}
            <div className="mb-6">
              <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-zinc-900 border-b border-zinc-300 pb-1 mb-3">
                Work Experience & Internships
              </h2>
              <div className="space-y-4">
                {WORK_EXPERIENCE.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-0.5">
                      <div className="font-bold text-sm text-zinc-950">
                        {exp.role} <span className="font-normal text-zinc-600">|</span> {exp.company}
                      </div>
                      <div className="text-xs font-medium text-zinc-600">
                        {exp.period} • {exp.location}
                      </div>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-zinc-700 mt-1.5">
                      {exp.responsibilities.map((item, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Technical Projects */}
            <div className="mb-6">
              <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-zinc-900 border-b border-zinc-300 pb-1 mb-3">
                Featured Engineering Systems & Research
              </h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-xs text-zinc-950">
                      Payment Gateway System — Full-Stack Fintech Engine
                    </span>
                    <span className="text-[11px] text-zinc-600">2026</span>
                  </div>
                  <p className="text-xs text-zinc-700">
                    A full-stack UPI & card payment gateway built around a strict payment state machine with Redis distributed locks for idempotency, card tokenization, and double-entry ledger bookkeeping. Stack: Node.js, Express, PostgreSQL, React, Docker, Redis.
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-xs text-zinc-950">
                      Multi-Tenant SaaS Platform — Enterprise Security Architecture
                    </span>
                    <span className="text-[11px] text-zinc-600">2026</span>
                  </div>
                  <p className="text-xs text-zinc-700">
                    Shared-database multi-tenancy platform with strict PostgreSQL Row-Level Security (RLS) isolation, 4-tier JWT authentication (RBAC), and automated workspace provisioning. Stack: Node.js, React, PostgreSQL, Docker Compose, TypeScript.
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-xs text-zinc-950">
                      VeriWeave — Grounded Multi-Path RAG Engine
                    </span>
                    <span className="text-[11px] text-zinc-600">2026</span>
                  </div>
                  <p className="text-xs text-zinc-700">
                    High-precision enterprise RAG platform eliminating LLM hallucinations via adaptive multi-path query decomposition, hybrid vector (Qdrant) / sparse BM25 retrieval, and citation verification. Stack: Python, LangChain, Qdrant, FastAPI, Docker.
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-xs text-zinc-950">
                      ClinicalBERT — Medical ICD Diagnostic Code Classifier
                    </span>
                    <span className="text-[11px] text-zinc-600">2025</span>
                  </div>
                  <p className="text-xs text-zinc-700">
                    Fine-tuned ClinicalBERT for multi-label ICD-9/10 prediction on clinical discharge notes (MIMIC-III), utilizing custom asymmetric focal loss to resolve heavy multi-label class imbalance. Stack: Python, PyTorch, Transformers, ClinicalBERT.
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-xs text-zinc-950">
                      PropSeekr Intelligent Matching Engine
                    </span>
                    <span className="text-[11px] text-zinc-600">2026</span>
                  </div>
                  <p className="text-xs text-zinc-700">
                    Real-time backend API and matching engine pairing property inventory with broker criteria on AWS ECS, RDS, and Redis; automated GitHub Actions CI/CD pipeline cutting deployment effort by 80%. Stack: Node.js, Express, PostgreSQL, Redis, AWS.
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-xs text-zinc-950">
                      Ganit-Mitra (गणित-मित्र) — 100% Offline Marathi Voice AI
                    </span>
                    <span className="text-[11px] text-zinc-600">2025</span>
                  </div>
                  <p className="text-xs text-zinc-700">
                    Offline voice-first mathematics learning application for primary school students in rural Maharashtra, recognizing regional Marathi speech phonemes without internet access. Stack: Python, Vosk Offline ASR, React, PWA, SQLite.
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-zinc-900 border-b border-zinc-300 pb-1 mb-3">
                Technical Skills
              </h2>
              <div className="space-y-1.5 text-xs text-zinc-700">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.id} className="flex flex-col sm:flex-row sm:items-baseline">
                    <span className="font-bold text-zinc-900 sm:w-44 flex-none">
                      {group.title}:
                    </span>
                    <span className="text-zinc-700">
                      {group.skills.map((s) => s.name).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
