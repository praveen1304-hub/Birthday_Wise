import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Volume2, VolumeX, Heart } from 'lucide-react';
import { WELCOME_LINES } from '../data/birthdayMessages';
import { FloatingButterfly } from './ParticleBackground';

/**
 * Cute SVG Pink Satin Coquette Bow topper for the welcome invitation card.
 */
function PinkSatinBow({ untying = false }) {
  return (
    <motion.div
      animate={
        untying
          ? { scale: [1, 1.25, 0.2], y: -40, rotate: 24, opacity: 0 }
          : { rotate: [-3, 3, -3] }
      }
      transition={
        untying
          ? { duration: 0.55, ease: 'easeOut' }
          : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
      }
      style={{
        width: 96,
        height: 60,
        margin: '-46px auto 6px',
        filter: 'drop-shadow(0 6px 12px rgba(226, 95, 149, 0.28))',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 74" width="96" height="60" fill="none">
        {/* Left & Right Ribbon Tails */}
        <path d="M56 38 L32 68 L44 64 L58 44 Z" fill="#ff7fb4" />
        <path d="M64 38 L88 68 L76 64 L62 44 Z" fill="#ff7fb4" />
        {/* Left Bow Loop */}
        <path
          d="M58 34 C34 10 8 16 14 36 C19 52 44 46 58 36 Z"
          fill="#ff9cc4"
          stroke="#ffffff"
          strokeWidth="2.5"
        />
        {/* Right Bow Loop */}
        <path
          d="M62 34 C86 10 112 16 106 36 C101 52 76 46 62 36 Z"
          fill="#ff9cc4"
          stroke="#ffffff"
          strokeWidth="2.5"
        />
        {/* Center Satin Knot */}
        <rect
          x="51"
          y="25"
          width="18"
          height="18"
          rx="8"
          fill="#ff6fa9"
          stroke="#ffffff"
          strokeWidth="2.5"
        />
      </svg>
    </motion.div>
  );
}

/**
 * Screen 1 — Cute Pastel Coquette Welcome Experience.
 * Soft blush-sky clouds, falling rose petals, butterflies, a satin-bow invitation card,
 * and an adorable Bow-Untie + Fluffy Cloud Parting enter animation!
 */
export default function WelcomeScreen({
  onEnter,
  onPortalStart,
  isMuted,
  onToggleMute,
  onUnlockAudio,
  onWelcomeChimeSound,
  onRibbonUntieSound,
  onCurtainOpenSound,
  onTapSound,
}) {
  const [step, setStep] = useState(0);
  const [openingStage, setOpeningStage] = useState('idle'); // idle | untying | parting
  const greetedRef = useRef(false);
  const openingTimersRef = useRef([]);

  useEffect(() => {
    const timers = [
      setTimeout(() => {
        setStep(1);
        if (!greetedRef.current && onUnlockAudio?.()) {
          greetedRef.current = true;
          onWelcomeChimeSound?.();
        }
      }, 320),
      setTimeout(() => setStep(2), 1350),
      setTimeout(() => setStep(3), 2450),
      setTimeout(() => {
        setStep(4);
        if (onUnlockAudio?.()) {
          onWelcomeChimeSound?.();
        }
      }, 3300),
    ];
    return () => {
      timers.forEach(clearTimeout);
      openingTimersRef.current.forEach(clearTimeout);
    };
  }, [onUnlockAudio, onWelcomeChimeSound]);

  // First tap/click on the starting page unlocks browser audio and plays a cute greeting chime
  const handleWelcomeSurfaceTap = () => {
    if (openingStage !== 'idle' || greetedRef.current) return;
    greetedRef.current = true;
    onUnlockAudio?.();
    onWelcomeChimeSound?.();
  };

  const handleMuteButtonClick = (e) => {
    e.stopPropagation();
    const willUnmute = isMuted;
    onToggleMute?.();
    if (willUnmute) {
      greetedRef.current = true;
      setTimeout(() => {
        onWelcomeChimeSound?.();
      }, 60);
    } else if (!greetedRef.current) {
      greetedRef.current = true;
    }
  };

  const handleEnterClick = () => {
    if (openingStage !== 'idle') return;
    setOpeningStage('untying');
    onRibbonUntieSound?.();
    onPortalStart?.();

    const t1 = setTimeout(() => {
      setOpeningStage('parting');
      onCurtainOpenSound?.();
    }, 450);

    const t2 = setTimeout(() => {
      onWelcomeChimeSound?.();
      onEnter?.();
    }, 1050);

    openingTimersRef.current = [t1, t2];
  };

  return (
    <motion.section
      onClick={handleWelcomeSurfaceTap}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '28px 20px',
        overflow: 'hidden',
        zIndex: 10,
      }}
    >
      {/* Soft Pastel Aura Blobs */}
      <div
        className="aurora-orb"
        style={{
          width: 440,
          height: 440,
          background: 'radial-gradient(circle, rgba(255,192,221,0.75), transparent 70%)',
          top: '-8%',
          left: '-8%',
        }}
      />
      <div
        className="aurora-orb"
        style={{
          width: 460,
          height: 460,
          background: 'radial-gradient(circle, rgba(221,196,255,0.7), transparent 70%)',
          bottom: '-10%',
          right: '-8%',
        }}
      />

      {/* Fluffy Pastel Clouds */}
      <div className="cloud-drift" style={{ width: 320, height: 110, top: '14%', left: '6%' }} />
      <div
        className="cloud-drift"
        style={{ width: 350, height: 120, bottom: '14%', right: '5%', animationDelay: '-4s' }}
      />

      {/* Pastel Butterflies */}
      <FloatingButterfly style={{ top: '18%', left: '14%' }} size={44} delay="0s" />
      <FloatingButterfly
        style={{ bottom: '20%', right: '15%' }}
        size={40}
        delay="-3.2s"
        colorA="#FFE4A3"
        colorB="#FF9BC3"
      />
      <FloatingButterfly
        style={{ top: '62%', left: '10%' }}
        size={34}
        delay="-5.5s"
        colorA="#C6A7F7"
        colorB="#FFB8D2"
      />

      {/* Sound Pre-Toggle */}
      <button
        type="button"
        onClick={handleMuteButtonClick}
        className="glass-pill glass-hud"
        style={{
          position: 'absolute',
          top: 22,
          left: 22,
          cursor: 'pointer',
          zIndex: 20,
        }}
        aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
      >
        {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        <span>{isMuted ? 'Sound Off' : 'Sound Ready'}</span>
      </button>

      {/* Cute Heart & Petal Pop Burst + Fluffy Pastel Cloud Parting Curtains */}
      <AnimatePresence>
        {openingStage !== 'idle' && (
          <>
            {/* Bursting cute hearts & sparkles */}
            {Array.from({ length: 14 }).map((_, idx) => {
              const angle = (Math.PI * 2 * idx) / 14;
              const dist = 160 + (idx % 3) * 75;
              return (
                <motion.div
                  key={`pop-${idx}`}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist,
                    scale: 1.25,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.85, ease: 'easeOut' }}
                  style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    pointerEvents: 'none',
                    zIndex: 999,
                  }}
                >
                  {idx % 2 === 0 ? (
                    <Heart size={20} color="#ff7fb4" fill="#ff9cc4" />
                  ) : (
                    <Sparkles size={20} color="#f5c96b" />
                  )}
                </motion.div>
              );
            })}

            {/* Fluffy Cloud Left Curtain */}
            <motion.div
              initial={{ x: '-105%' }}
              animate={{ x: openingStage === 'parting' ? '-105%' : '0%' }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'fixed',
                top: 0,
                bottom: 0,
                left: 0,
                width: '51%',
                background: 'linear-gradient(90deg, #fff5fa 0%, #ffe0ee 86%, #ffffff 100%)',
                boxShadow: '12px 0 40px rgba(255, 184, 210, 0.55)',
                zIndex: 995,
                pointerEvents: 'none',
              }}
            />

            {/* Fluffy Cloud Right Curtain */}
            <motion.div
              initial={{ x: '105%' }}
              animate={{ x: openingStage === 'parting' ? '105%' : '0%' }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'fixed',
                top: 0,
                bottom: 0,
                right: 0,
                width: '51%',
                background: 'linear-gradient(270deg, #f7efff 0%, #eadbff 86%, #ffffff 100%)',
                boxShadow: '-12px 0 40px rgba(198, 167, 247, 0.55)',
                zIndex: 995,
                pointerEvents: 'none',
              }}
            />
          </>
        )}
      </AnimatePresence>

      {/* Cute Satin-Bow Invitation Card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={
          openingStage !== 'idle'
            ? { scale: 1.04, opacity: 0, y: -16 }
            : { scale: 1, opacity: 1, y: 0 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel"
        style={{
          maxWidth: 660,
          width: '100%',
          padding: '28px clamp(20px, 5vw, 48px) 38px',
          textAlign: 'center',
          position: 'relative',
          zIndex: 15,
          borderRadius: 32,
          border: '2px solid #ffc6dc',
        }}
      >
        <PinkSatinBow untying={openingStage !== 'idle'} />

        <div className="glass-pill" style={{ marginBottom: 20 }}>
          <Heart size={13} fill="#e25f95" color="#e25f95" />
          <span>08 December 2026 • Made With Love</span>
        </div>

        <div
          style={{
            minHeight: 195,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <AnimatePresence>
            {step >= 1 && (
              <motion.h1
                key="line-1"
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 170, damping: 18 }}
                className="font-display text-gradient-magic"
                style={{
                  fontSize: 'clamp(2.1rem, 5.5vw, 3.6rem)',
                  fontWeight: 800,
                }}
              >
                {WELCOME_LINES[0]} 🌸
              </motion.h1>
            )}

            {step >= 2 && (
              <motion.p
                key="line-2"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 155, damping: 20 }}
                className="font-script"
                style={{
                  fontSize: 'clamp(1.6rem, 3.4vw, 2.3rem)',
                  color: '#8f3b74',
                  lineHeight: 1.35,
                }}
              >
                {WELCOME_LINES[1]}
              </motion.p>
            )}

            {step >= 3 && (
              <motion.p
                key="line-3"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 165, damping: 20 }}
                style={{
                  fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                  color: 'var(--ink-muted)',
                  fontWeight: 700,
                }}
              >
                {WELCOME_LINES[2]} 🎀
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {step >= 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 210, damping: 16 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                marginTop: 12,
              }}
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleEnterClick}
                className="magic-btn magic-btn-gold animate-pulse-glow"
                style={{
                  padding: '17px 34px',
                  fontSize: 'clamp(0.88rem, 1.8vw, 1.02rem)',
                }}
              >
                <span>ENTER YOUR MAGICAL WORLD ✨</span>
              </motion.button>
              <span style={{ fontSize: '0.82rem', color: '#9c6790', fontWeight: 600 }}>
                Best experienced with sound on 🎶
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {step < 4 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              greetedRef.current = true;
              onTapSound?.();
              onRibbonUntieSound?.();
              setStep(4);
            }}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#b8689d',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer',
              textDecoration: 'underline',
              marginTop: 10,
            }}
          >
            Untie ribbon now 🎀
          </button>
        )}
      </motion.div>
    </motion.section>
  );
}
