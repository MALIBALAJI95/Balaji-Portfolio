import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  FileText,
  Github,
  Linkedin,
  UserCheck,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { ViewerProfile } from '../../types';
import { VIEWER_PROFILES, PERSONAL_INFO } from '../../data/portfolio';

interface NavbarProps {
  activeProfile: ViewerProfile;
  onOpenProfilePicker: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeProfile,
  onOpenProfilePicker,
  onOpenResume,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Projects', href: '#projects' },
    { name: 'My Journey', href: '#journey' },
    { name: 'Arsenal', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  const currentProfileData = VIEWER_PROFILES.find((p) => p.id === activeProfile);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav py-3 border-b border-netflix-border/80 shadow-2xl'
            : 'bg-gradient-to-b from-black/90 via-black/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2 group focus:outline-none"
            aria-label="Balaji - The Engineering Series Home"
          >
            {/* Cinematic Red Emblem */}
            <div className="w-8 h-8 rounded bg-gradient-to-br from-netflix-red to-netflix-redDark flex items-center justify-center font-bebas text-xl text-white shadow-[0_0_15px_rgba(229,9,20,0.5)] group-hover:scale-105 transition-transform">
              B
            </div>
            <div className="flex flex-col">
              <span className="font-bebas text-2xl tracking-[0.18em] text-white leading-none group-hover:text-netflix-red transition-colors">
                BALAJI
              </span>
              <span className="text-[9px] font-mono tracking-[0.25em] text-netflix-textMuted uppercase -mt-0.5">
                The Engineering Series
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 rounded-md text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/5 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Icons & Profile Switcher */}
          <div className="hidden md:flex items-center gap-3">
            {/* Profile Avatar Pill */}
            <button
              onClick={onOpenProfilePicker}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-netflix-card border border-netflix-border hover:border-netflix-red/60 transition-colors group shadow-sm"
              title="Switch Viewing Perspective"
            >
              <div
                className={`w-6 h-6 rounded-full bg-gradient-to-br ${
                  currentProfileData?.avatarBg || 'from-red-600 to-rose-900'
                } flex items-center justify-center text-[10px] text-white font-bold`}
              >
                {activeProfile[0].toUpperCase()}
              </div>
              <span className="text-xs font-medium text-zinc-300 group-hover:text-white">
                {currentProfileData?.name || 'Profile'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform group-hover:translate-y-0.5" />
            </button>

            {/* Resume Button */}
            <button
              onClick={onOpenResume}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-netflix-card hover:bg-zinc-800 border border-netflix-border text-xs font-semibold text-white transition-all duration-200 shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-netflix-red" />
              <span>Resume</span>
            </button>

            {/* GitHub */}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>

            {/* LinkedIn */}
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenProfilePicker}
              className="p-1.5 rounded-full bg-netflix-card border border-netflix-border"
              aria-label="Switch Profile"
            >
              <div
                className={`w-6 h-6 rounded-full bg-gradient-to-br ${
                  currentProfileData?.avatarBg || 'from-red-600 to-rose-900'
                } flex items-center justify-center text-[10px] text-white font-bold`}
              >
                {activeProfile[0].toUpperCase()}
              </div>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-zinc-300 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[60px] left-0 right-0 z-30 bg-[#0c0c0c]/98 border-b border-netflix-border/80 backdrop-blur-2xl md:hidden px-6 py-6 overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-zinc-200 hover:text-netflix-red hover:bg-white/5 rounded-md transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <div className="h-px bg-netflix-border my-2" />

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-md bg-netflix-red text-white text-xs font-semibold tracking-wider uppercase shadow-md"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume</span>
                </button>

                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-md bg-netflix-card border border-netflix-border text-zinc-300"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-md bg-netflix-card border border-netflix-border text-zinc-300"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
