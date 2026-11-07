import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Send, Github, Linkedin, ExternalLink, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';

export const ContactConsole: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setFormSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-[#080808] relative z-10 border-t border-netflix-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Outreach Info */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-netflix-red" />
              <span className="text-xs uppercase font-mono tracking-widest text-netflix-textMuted">
                Direct Communication Channel
              </span>
            </div>

            <h2 className="font-bebas text-5xl sm:text-7xl text-white tracking-wide leading-none">
              LET'S BUILD SOMETHING INTELLIGENT.
            </h2>

            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed max-w-xl">
              Currently open to AI Engineering roles, applied machine learning systems, backend architecture opportunities, and ambitious engineering challenges.
            </p>

            {/* Direct Contact Cards */}
            <div className="space-y-3 pt-2">
              {/* Email Card */}
              <div className="p-4 rounded-xl bg-netflix-card border border-netflix-border hover:border-zinc-500 transition-colors flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-netflix-black border border-netflix-border text-netflix-red">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase">
                      Email Address
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 flex items-center gap-1.5 transition-colors"
                  aria-label="Copy Email"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-xl bg-netflix-card border border-netflix-border hover:border-zinc-500 transition-colors flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-netflix-black border border-netflix-border text-netflix-red">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase">
                      Phone Number
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {PERSONAL_INFO.phone}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCopyPhone}
                  className="px-3 py-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 flex items-center gap-1.5 transition-colors"
                  aria-label="Copy Phone"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-xl bg-netflix-card border border-netflix-border flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-netflix-black border border-netflix-border text-netflix-red">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-zinc-400 uppercase">
                    Operating Base
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Footprints */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-netflix-card border border-netflix-border hover:border-white text-xs font-semibold text-zinc-200 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-netflix-card border border-netflix-border hover:border-white text-xs font-semibold text-zinc-200 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-netflix-card border border-netflix-border hover:border-white text-xs font-semibold text-zinc-200 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Original Portfolio</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Transmission Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-netflix-card border border-netflix-border shadow-2xl relative overflow-hidden text-left">
              <div className="flex items-center justify-between pb-4 border-b border-netflix-border/80 mb-6">
                <div>
                  <h3 className="font-bebas text-2xl text-white tracking-wide">
                    DISPATCH TRANSMISSION
                  </h3>
                  <p className="text-xs text-zinc-400 font-light">
                    Send an instantaneous note or project invitation
                  </p>
                </div>
                <Sparkles className="w-4 h-4 text-netflix-red" />
              </div>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-3 animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-bebas text-3xl text-white tracking-wide">
                    TRANSMISSION RECORDED
                  </h4>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    Thank you. Your message has been logged. Balaji will review and follow up promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase mb-1.5">
                      Your Name / Organization
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Jane Doe, Tech Lead @ Acme AI"
                      className="w-full px-4 py-2.5 rounded-lg bg-netflix-black border border-netflix-border focus:border-netflix-red focus:outline-none text-xs text-white placeholder:text-zinc-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. jane@company.com"
                      className="w-full px-4 py-2.5 rounded-lg bg-netflix-black border border-netflix-border focus:border-netflix-red focus:outline-none text-xs text-white placeholder:text-zinc-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase mb-1.5">
                      Message / Project Details
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Discussing an engineering role, technical consultation, or research collaboration..."
                      className="w-full px-4 py-2.5 rounded-lg bg-netflix-black border border-netflix-border focus:border-netflix-red focus:outline-none text-xs text-white placeholder:text-zinc-600 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-netflix-red hover:bg-netflix-redDark text-white font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors shadow-lg"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>TRANSMIT DISPATCH</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
