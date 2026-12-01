import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { PartyPopper, Sparkles, Heart } from 'lucide-react';
import { useCountdown } from '../hooks/useCountdown';
import { COUNTDOWN_BIRTHDAY_WISH } from '../data/birthdayMessages';

/**
 * Cute milky-blush Countdown to 8 December 2026.
 * The Birthday Wish is strictly unlocked ONLY after the countdown completes!
 */
export default function Countdown({ onCelebrationSound }) {
  const { days, hours, minutes, seconds, isBirthday } = useCountdown();

  // Play celebration fanfare when countdown finishes and birthday arrives
  useEffect(() => {
    if (isBirthday) {
      onCelebrationSound?.();
    }
  }, [isBirthday, onCelebrationSound]);

  // UNLOCKED ONLY AFTER COUNTDOWN COMPLETES
  if (isBirthday) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass-panel animate-pulse-glow countdown-wish-card"
        style={{
          padding: '28px clamp(18px, 4.5vw, 34px)',
          textAlign: 'center',
          maxWidth: 660,
          width: '100%',
          margin: '0 auto',
          background: 'linear-gradient(135deg, #fff5fa, #ffe6f2, #f4ebff)',
          border: '2px solid #ffb3d1',
          borderRadius: 24,
          boxShadow: '0 16px 42px rgba(226, 95, 149, 0.25)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            color: '#c94682',
            fontWeight: 700,
            letterSpacing: '0.08em',
            marginBottom: 8,
          }}
        >
          <PartyPopper size={22} color="#e25f95" />
          <span>{COUNTDOWN_BIRTHDAY_WISH.badge}</span>
          <Sparkles size={20} color="#e25f95" />
        </div>

        <h3
          className="font-display text-gradient-magic"
          style={{
            fontSize: 'clamp(1.5rem, 5vw, 2.3rem)',
            fontWeight: 800,
            marginBottom: 8,
            lineHeight: 1.2,
          }}
        >
          {COUNTDOWN_BIRTHDAY_WISH.heading}
        </h3>

        <p
          className="font-script"
          style={{
            fontSize: 'clamp(1.3rem, 3.5vw, 1.75rem)',
            color: '#8f3b74',
            marginBottom: 16,
          }}
        >
          {COUNTDOWN_BIRTHDAY_WISH.subheading}
        </p>

        {/* Heartfelt Birthday Wishes */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 18,
            padding: '16px 20px',
            border: '1.5px dashed #ffb8d2',
            marginBottom: 16,
            textAlign: 'left',
          }}
        >
          <p
            style={{
              fontSize: '0.94rem',
              color: '#482158',
              lineHeight: 1.6,
              fontWeight: 600,
              marginBottom: 10,
            }}
          >
            {COUNTDOWN_BIRTHDAY_WISH.englishMessage}
          </p>

          <div
            style={{
              borderTop: '1px solid #ffe3ef',
              paddingTop: 8,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 8,
            }}
          >
            <Heart size={18} color="#e25f95" fill="#ff9bc3" style={{ flexShrink: 0, marginTop: 4 }} />
            <p
              className="font-hand"
              style={{
                fontSize: '1.35rem',
                color: '#c94682',
                fontWeight: 700,
                lineHeight: 1.35,
              }}
            >
              {COUNTDOWN_BIRTHDAY_WISH.tanglishMessage}
            </p>
          </div>
        </div>

        {/* Cute Badges */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          {COUNTDOWN_BIRTHDAY_WISH.cutePills.map((pill) => (
            <span
              key={pill}
              className="cute-sticker-pill"
              style={{
                padding: '4px 12px',
                fontSize: '0.78rem',
                background: '#fff3f8',
                borderColor: '#ffc6dc',
                color: '#8f3b74',
              }}
            >
              {pill}
            </span>
          ))}
        </div>
      </motion.div>
    );
  }

  // PREVIOUS COUNTDOWN STYLE (Running state before countdown completes)
  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ];

  return (
    <div style={{ width: '100%', maxWidth: 660, margin: '0 auto' }}>
      <p
        style={{
          textAlign: 'center',
          fontSize: '0.84rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#b0487c',
          marginBottom: 14,
          fontWeight: 700,
        }}
      >
        Countdown To 8 December 2026 🎀
      </p>

      <div
        className="countdown-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: 14,
        }}
      >
        {units.map((unit) => (
          <motion.div
            key={unit.label}
            whileHover={{ y: -4, scale: 1.03 }}
            className="glass-panel countdown-tile"
            style={{
              padding: '18px 12px',
              textAlign: 'center',
              borderRadius: 22,
              border: '1.5px solid #ffc6dc',
              background: 'linear-gradient(180deg, #ffffff 0%, #fff0f7 100%)',
            }}
          >
            <motion.div
              key={`${unit.label}-${unit.value}`}
              initial={{ opacity: 0.72, y: -4, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="font-display text-gradient-magic countdown-digit"
              style={{
                fontSize: 'clamp(1.8rem, 4vw, 2.7rem)',
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              {String(unit.value).padStart(2, '0')}
            </motion.div>
            <div
              className="countdown-label"
              style={{
                fontSize: '0.76rem',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#8e5a85',
                marginTop: 6,
                fontWeight: 700,
              }}
            >
              {unit.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
