import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Code2, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { VIEWER_PROFILES } from '../../data/portfolio';
import { ViewerProfile, ProfileOption } from '../../types';

interface ProfileSelectorProps {
  isOpen: boolean;
  activeProfile: ViewerProfile;
  onSelectProfile: (profile: ViewerProfile) => void;
  onClose?: () => void;
  isModal?: boolean;
}

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  isOpen,
  activeProfile,
  onSelectProfile,
  onClose,
  isModal = false
}) => {
  if (!isOpen) return null;

  const getProfileIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase':
        return <Briefcase className="w-10 h-10 md:w-14 md:h-14 text-white" />;
      case 'Code2':
        return <Code2 className="w-10 h-10 md:w-14 md:h-14 text-white" />;
      case 'Sparkles':
      default:
        return <Sparkles className="w-10 h-10 md:w-14 md:h-14 text-white" />;
    }
  };

  const handleSelect = (profile: ProfileOption) => {
    onSelectProfile(profile.id);
    if (onClose) onClose();

    // Smooth scroll to the target section with a slight offset
    setTimeout(() => {
      const element = document.querySelector(profile.targetSection);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 200);
  };

  const content = (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4 md:px-8 max-w-6xl mx-auto text-center">
      {/* Series Heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-3 flex items-center gap-2"
      >
        <span className="w-2 h-2 rounded-full bg-netflix-red animate-ping" />
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-netflix-textMuted">
          Streaming Session Configuration
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-bebas text-5xl md:text-7xl lg:text-8xl tracking-wider text-white mb-2"
      >
        WHO'S EXPLORING?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-sm md:text-base text-netflix-textMuted max-w-xl mx-auto mb-10 md:mb-14 font-light"
      >
        Choose your viewpoint to tailor the engineering showcase to what matters most to you.
      </motion.p>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-5xl">
        {VIEWER_PROFILES.map((profile, index) => {
          const isSelected = activeProfile === profile.id;
          return (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => handleSelect(profile)}
              className={`group cursor-pointer rounded-xl p-6 md:p-8 flex flex-col items-center text-center transition-all duration-300 relative border ${
                isSelected
                  ? 'bg-netflix-card border-netflix-red shadow-[0_0_35px_rgba(229,9,20,0.35)]'
                  : 'bg-netflix-card/70 border-netflix-border hover:border-zinc-500 hover:bg-netflix-card'
              }`}
            >
              {/* Badge for Current Active */}
              {isSelected && (
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-netflix-red/20 border border-netflix-red text-[11px] font-semibold text-netflix-red">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>ACTIVE</span>
                </div>
              )}

              {/* Avatar Box with Netflix Style Gradient Frame */}
              <div
                className={`w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-gradient-to-br ${profile.avatarBg} flex items-center justify-center mb-6 shadow-xl relative overflow-hidden transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] group-hover:scale-105`}
              >
                {/* Gloss highlight */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/20 pointer-events-none" />
                {getProfileIcon(profile.avatarIcon)}
              </div>

              {/* Title & Role */}
              <h3 className="font-bebas text-3xl md:text-4xl text-white tracking-wide group-hover:text-netflix-red transition-colors mb-1">
                {profile.name}
              </h3>
              <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-3">
                {profile.role}
              </div>

              {/* Description */}
              <p className="text-xs text-netflix-textMuted leading-relaxed mb-6 flex-grow font-normal">
                {profile.description}
              </p>

              {/* Focus Badge */}
              <div className="w-full pt-4 border-t border-netflix-border/70 flex items-center justify-between text-xs font-semibold text-zinc-300">
                <span className="text-[11px] text-netflix-red tracking-wider">
                  {profile.focusBadge}
                </span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform text-white">
                  Enter <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dismiss / Close if Modal */}
      {isModal && onClose && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={onClose}
          className="mt-10 px-6 py-2.5 rounded-full border border-netflix-border hover:border-white text-xs font-semibold tracking-wider text-zinc-400 hover:text-white transition-colors"
        >
          RETURN TO SERIES
        </motion.button>
      )}
    </div>
  );

  if (isModal) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-netflix-black/95 backdrop-blur-xl flex items-center justify-center py-12"
        >
          {content}
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <section className="relative z-20 py-16 md:py-24 bg-gradient-to-b from-netflix-black via-[#0d0d0d] to-netflix-black">
      {content}
    </section>
  );
};
