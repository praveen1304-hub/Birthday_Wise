import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ArrowDown } from 'lucide-react';
import Countdown from './Countdown';
import { FloatingButterfly } from './ParticleBackground';
import {
  HERO_ICONIC_BADGES,
  CUTE_HUG_COMPLIMENTS,
} from '../data/birthdayMessages';

/**
 * Screen 2 — Cute Pastel Birthday Landing Page.
 */
export default function BirthdayHero({
  onStartCelebration,
  onSendHugSound,
  onCelebrationSound,
  onTapSound,
}) {
  const [hugsCount, setHugsCount] = useState(0);
  const currentCompliment =
    hugsCount > 0
      ? CUTE_HUG_COMPLIMENTS[(hugsCount - 1) % CUTE_HUG_COMPLIMENTS.length]
      : 'Tap the cute heart button below for a sweet birthday compliment! 🌸';

  return (
    <section id="hero" className="universe-section" style={{ paddingTop: 120 }}>
      {/* Soft Pastel Aura Blobs */}
      <div
        className="aurora-orb"
        style={{
          width: 480,
          height: 480,
          background: 'radial-gradient(circle, rgba(255,192,221,0.65), transparent 70%)',
          top: '6%',
          left: '8%',
        }}
      />
      <div
        className="aurora-orb"
        style={{
          width: 460,
          height: 460,
          background: 'radial-gradient(circle, rgba(221,196,255,0.65), transparent 70%)',
          bottom: '6%',
          right: '8%',
        }}
      />

      {/* Floating Hearts */}
      {[12, 28, 74, 88].map((leftPct, i) => (
        <div
          key={leftPct}
          style={{
            position: 'absolute',
            left: `${leftPct}%`,
            bottom: '10%',
            animation: `heartFloatUp ${7 + i * 1.2}s ease-in-out infinite`,
            animationDelay: `${i * 1.4}s`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
          aria-hidden="true"
        >
          <Heart size={18 + (i % 2) * 6} fill="#ff9bc3" color="#ff7fb4" opacity={0.75} />
        </div>
      ))}

      {/* Butterflies */}
      <FloatingButterfly style={{ top: '16%', left: '22%' }} size={38} delay="-1.2s" />
      <FloatingButterfly
        style={{ top: '26%', right: '20%' }}
        size={42}
        delay="-4s"
        colorA="#FFE4A3"
        colorB="#FF9BC3"
      />

      <div className="section-inner" style={{ textAlign: 'center', maxWidth: 920 }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-pill"
          style={{ marginBottom: 20 }}
        >
          <Sparkles size={14} />
          <span>DHIVYA’S MAGICAL UNIVERSE • BIRTHDAY EDITION 🎀</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 155, damping: 18, delay: 0.08 }}
          className="font-display text-gradient-magic"
          style={{
            fontSize: 'clamp(2.3rem, 6.2vw, 4.7rem)',
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: '0.02em',
            marginBottom: 16,
          }}
        >
          HAPPIEST BIRTHDAY, DHIVYA!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 150, damping: 20, delay: 0.16 }}
          className="font-script"
          style={{
            fontSize: 'clamp(1.65rem, 3.2vw, 2.35rem)',
            color: '#9e477c',
            maxWidth: 700,
            margin: '0 auto 20px',
          }}
        >
          Today, the universe is celebrating someone as special as you. ✨
        </motion.p>

        {/* Cute Floating Sticker Pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 26,
          }}
        >
          {HERO_ICONIC_BADGES.map((badge, i) => (
            <motion.span
              key={badge}
              whileHover={{ scale: 1.08, y: -3, rotate: i % 2 === 0 ? -2 : 2 }}
              className="cute-sticker-pill"
              style={{ cursor: 'default' }}
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>

        {/* Cute Pastel Cake Sticker Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.07, rotate: 2 }}
          transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.22 }}
          className="animate-float-gentle"
          style={{
            margin: '0 auto 30px',
            width: 148,
            height: 148,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ffffff 0%, #ffe6f2 100%)',
            border: '2.5px solid #ffb8d2',
            boxShadow: '0 14px 36px rgba(232, 134, 178, 0.28)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-label="Birthday cake illustration">
            <rect x="35" y="18" width="5" height="14" rx="2" fill="#f7c86b" />
            <rect x="46" y="14" width="5" height="18" rx="2" fill="#ff85b3" />
            <rect x="57" y="18" width="5" height="14" rx="2" fill="#c6a7f7" />
            <path d="M37.5 10 C39.5 13 40 16 37.5 17 C35 16 35.5 13 37.5 10Z" fill="#ffb84d" />
            <path d="M48.5 6 C50.5 9 51 12 48.5 13 C46 12 46.5 9 48.5 6Z" fill="#ffb84d" />
            <path d="M59.5 10 C61.5 13 62 16 59.5 17 C57 16 57.5 13 59.5 10Z" fill="#ffb84d" />
            <rect x="28" y="32" width="40" height="18" rx="6" fill="#ff9cc4" />
            <path d="M28 36 Q34 42 40 36 T52 36 T68 36 L68 32 L28 32 Z" fill="#FFFFFF" />
            <rect x="18" y="50" width="60" height="24" rx="8" fill="#c6a7f7" />
            <path d="M18 54 Q26 62 34 54 T50 54 T66 54 T78 54 L78 50 L18 50 Z" fill="#FFF7FB" />
            <rect x="12" y="75" width="72" height="6" rx="3" fill="#f7c86b" />
          </svg>
        </motion.div>

        {/* Live Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35 }}
          style={{ marginBottom: 26 }}
        >
          <Countdown
            onCelebrationSound={onCelebrationSound}
            onTapSound={onTapSound}
          />
        </motion.div>

        {/* Cute Virtual Hugs & Compliment Jar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42 }}
          className="glass-panel"
          style={{
            maxWidth: 560,
            margin: '0 auto 28px',
            padding: '18px 22px',
            border: '2px dashed #ffb8d2',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={hugsCount}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="font-hand"
              style={{
                fontSize: '1.48rem',
                color: '#8f3b74',
                fontWeight: 700,
                lineHeight: 1.25,
              }}
            >
              {currentCompliment}
            </motion.p>
          </AnimatePresence>

          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              onSendHugSound?.();
              setHugsCount((c) => c + 1);
            }}
            style={{
              padding: '9px 20px',
              borderRadius: 999,
              border: '1.5px solid #ff9bc3',
              background: '#fff0f7',
              color: '#b03472',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              boxShadow: '0 4px 12px rgba(226, 95, 149, 0.16)',
            }}
          >
            <Heart size={15} fill="#ff7fb4" color="#e25f95" />
            <span>
              {hugsCount === 0
                ? 'Send Cute Birthday Hug 🤗💖'
                : `Bestie Hugs Sent: ${hugsCount} 💕 (Tap Again!)`}
            </span>
          </motion.button>
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.48 }}
        >
          <button
            type="button"
            onClick={onStartCelebration}
            className="magic-btn magic-btn-gold animate-pulse-glow"
            style={{ padding: '17px 34px', fontSize: '0.98rem' }}
          >
            <span>START THE CELEBRATION</span>
            <ArrowDown size={18} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
