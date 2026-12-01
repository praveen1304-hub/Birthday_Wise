import React, { useState } from 'react';
import { Menu, X, Heart, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SLIDE_GATES } from '../data/birthdayMessages';

/**
 * Cute milky-rose floating navbar for the slide-by-slide journey.
 * Shows unlocked vs locked slides and lets Dhivya jump back or unlock the next slide via password!
 */
export default function Navbar({
  currentSlideIndex,
  unlockedMaxIndex,
  onSelectSlide,
  onNavTapSound,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const progressPercent = Math.round(
    ((currentSlideIndex + 1) / SLIDE_GATES.length) * 100
  );

  const handleNavClick = (index) => {
    onNavTapSound?.();
    setMobileOpen(false);
    onSelectSlide?.(index);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 70,
        padding: '12px 18px',
        pointerEvents: 'none',
      }}
    >
      <div
        className="glass-panel glass-hud"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '10px 18px',
          borderRadius: 999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          pointerEvents: 'auto',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Slide Progress Bar */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 3.5,
            background: 'rgba(255, 184, 210, 0.22)',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progressPercent}%`,
              background: 'linear-gradient(90deg, #ff85b3, #c6a7f7, #f5c96b)',
              transition: 'width 0.35s ease-out',
            }}
          />
        </div>

        {/* Brand + Slide Counter */}
        <button
          type="button"
          onClick={() => handleNavClick(0)}
          style={{
            background: 'transparent',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.92rem',
          }}
        >
          <Heart size={16} color="#e25f95" fill="#ff9bc3" />
          <span className="font-display text-gradient-magic">Dhivya’s Universe</span>
          <span
            style={{
              fontSize: '0.72rem',
              padding: '2px 9px',
              borderRadius: 999,
              background: '#ffeaf3',
              border: '1px solid #ffb8d2',
              color: '#9d2b6b',
              fontWeight: 700,
            }}
          >
            {currentSlideIndex + 1}/{SLIDE_GATES.length}
          </span>
        </button>

        {/* Desktop Links */}
        <nav
          aria-label="Birthday slide steps"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 3,
            flexWrap: 'wrap',
          }}
          className="desktop-nav-links"
        >
          {SLIDE_GATES.map((item, idx) => {
            const isActive = currentSlideIndex === idx;
            const isLocked = idx > unlockedMaxIndex;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(idx)}
                title={isLocked ? `Enter password to unlock ${item.label}` : item.label}
                style={{
                  position: 'relative',
                  border: 'none',
                  background: 'transparent',
                  color: isActive ? '#9d2b6b' : isLocked ? '#b091b8' : '#6d4c7a',
                  padding: '6px 11px',
                  borderRadius: 999,
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'color 0.2s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 999,
                      background: 'linear-gradient(135deg, #ffe2ef, #f0e3ff)',
                      border: '1.5px solid rgba(255, 155, 195, 0.72)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
                {isLocked && (
                  <Lock size={11} style={{ position: 'relative', zIndex: 1 }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="mobile-nav-toggle"
          aria-label="Toggle navigation menu"
          style={{
            background: '#ffe6f1',
            border: '1.5px solid #ffb8d2',
            color: '#a33572',
            width: 36,
            height: 36,
            borderRadius: '50%',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <style>{`
        @media (max-width: 1020px) {
          .desktop-nav-links { display: none !important; }
          .mobile-nav-toggle { display: inline-flex !important; }
        }
      `}</style>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            className="glass-panel glass-hud"
            style={{
              marginTop: 10,
              padding: 14,
              pointerEvents: 'auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: 8,
            }}
          >
            {SLIDE_GATES.map((item, idx) => {
              const isActive = currentSlideIndex === idx;
              const isLocked = idx > unlockedMaxIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(idx)}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 14,
                    border: isActive
                      ? '1.5px solid #ff9bc3'
                      : '1px solid rgba(255, 184, 210, 0.45)',
                    background: isActive ? '#ffe6f1' : '#ffffff',
                    color: isActive ? '#a33572' : isLocked ? '#ad8bb5' : '#6d4c7a',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 6,
                  }}
                >
                  <span>
                    {idx + 1}. {item.label}
                  </span>
                  {isLocked && <Lock size={13} />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
