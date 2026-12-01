import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Delete, HelpCircle, X } from 'lucide-react';
import {
  SECRET_BIRTHDAY_PIN,
  FUNNY_WRONG_PIN_LINES,
} from '../data/birthdayMessages';

/**
 * Animated Kawaii Heart Padlock SVG with blushing cheeks, satin bow, and expressive eyes.
 */
function KawaiiHeartLock({ status = 'idle' }) {
  const isUnlocked = status === 'unlocked';
  const isError = status === 'error';

  return (
    <motion.div
      animate={
        isError
          ? { x: [-10, 10, -8, 8, -4, 4, 0], rotate: [-4, 4, -3, 3, 0] }
          : isUnlocked
            ? { scale: [1, 1.15, 1.05], y: -6 }
            : { y: [0, -5, 0] }
      }
      transition={
        isError
          ? { duration: 0.45 }
          : isUnlocked
            ? { duration: 0.45 }
            : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
      }
      style={{
        width: 112,
        height: 112,
        margin: '0 auto 6px',
        position: 'relative',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" width="112" height="112" fill="none">
        {/* Golden Shackle Arch (lifts & tilts open on unlock) */}
        <motion.path
          d="M38 52 V34 C38 20 82 20 82 34 V52"
          stroke="#f5b841"
          strokeWidth="9"
          strokeLinecap="round"
          animate={
            isUnlocked
              ? { y: -14, rotate: -18, originX: '82px', originY: '52px' }
              : { y: 0, rotate: 0 }
          }
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        />

        {/* Cute Heart Lock Body */}
        <path
          d="M60 105 C60 105 18 82 18 54 C18 39 30 30 43 30 C51 30 57 35 60 40 C63 35 69 30 77 30 C90 30 102 39 102 54 C102 82 60 105 60 105 Z"
          fill="url(#heartLockGrad)"
          stroke="#ffffff"
          strokeWidth="3.5"
        />

        {/* Tiny Satin Bow on Left Ear */}
        <g transform="translate(23, 25) rotate(-18)">
          <ellipse cx="-8" cy="0" rx="8" ry="5" fill="#ff7fb4" stroke="#ffffff" strokeWidth="1.5" />
          <ellipse cx="8" cy="0" rx="8" ry="5" fill="#ff7fb4" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="3.5" fill="#e25f95" stroke="#ffffff" strokeWidth="1.2" />
        </g>

        {/* Blushing Cheeks */}
        <ellipse cx="38" cy="68" rx="6.5" ry="4" fill="#ff5d9e" opacity="0.45" />
        <ellipse cx="82" cy="68" rx="6.5" ry="4" fill="#ff5d9e" opacity="0.45" />

        {/* Expressive Kawaii Eyes */}
        {isUnlocked ? (
          <>
            <path d="M40 60 Q45 53 50 60" stroke="#482158" strokeWidth="3" strokeLinecap="round" />
            <path d="M70 60 Q75 53 80 60" stroke="#482158" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : isError ? (
          <>
            <path d="M40 56 L49 62 L40 66" stroke="#482158" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M80 56 L71 62 L80 66" stroke="#482158" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <circle cx="45" cy="59" r="4" fill="#482158" />
            <circle cx="46.4" cy="57.6" r="1.4" fill="#ffffff" />
            <circle cx="75" cy="59" r="4" fill="#482158" />
            <circle cx="76.4" cy="57.6" r="1.4" fill="#ffffff" />
          </>
        )}

        {/* Cute Smile */}
        {isError ? (
          <path d="M53 73 Q60 68 67 73" stroke="#482158" strokeWidth="2.8" strokeLinecap="round" />
        ) : (
          <path d="M53 69 Q60 76 67 69" stroke="#482158" strokeWidth="2.8" strokeLinecap="round" />
        )}

        <defs>
          <linearGradient id="heartLockGrad" x1="20" y1="30" x2="100" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffc2dc" />
            <stop offset="55%" stopColor="#ff94c2" />
            <stop offset="100%" stopColor="#d6b4fc" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

/**
 * Super Cute Kawaii Heart-Padlock Password Screen (PIN: 0812).
 * Supports both modal slide-gate mode (`asModal={true}`) and inline gift-lock mode (`asModal={false}`).
 */
export default function CutePasswordLock({
  title = 'Cute Secret Lock 🔐🎀',
  subtitle = 'Enter the 4-digit birthday password to unlock!',
  hintText = 'Hint: Dhivya’s Birthday (08 Dec) = 0812 🎂',
  expectedPin = SECRET_BIRTHDAY_PIN,
  asModal = true,
  onUnlock,
  onClose,
  onTapSound,
  onSuccessSound,
  onErrorSound,
}) {
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState('idle'); // idle | error | unlocked
  const [errorMsg, setErrorMsg] = useState('');
  const [wrongCount, setWrongCount] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const handleDigit = (digit) => {
    if (status !== 'idle' || pin.length >= 4) return;
    onTapSound?.();
    const next = pin + digit;
    setPin(next);

    if (next.length === 4) {
      if (next === expectedPin) {
        setStatus('unlocked');
        setErrorMsg('');
        onSuccessSound?.();
        setTimeout(() => {
          onUnlock?.();
        }, 680);
      } else {
        setStatus('error');
        onErrorSound?.();
        if (expectedPin !== SECRET_BIRTHDAY_PIN) {
          setErrorMsg(
            `Oopsie! Wrong secret code 😜 Try ${hintText.replace('Hint: ', '')}`
          );
        } else {
          setErrorMsg(
            FUNNY_WRONG_PIN_LINES[wrongCount % FUNNY_WRONG_PIN_LINES.length]
          );
        }
        setWrongCount((c) => c + 1);
        setTimeout(() => {
          setPin('');
          setStatus('idle');
        }, 620);
      }
    }
  };

  const handleBackspace = () => {
    if (status !== 'idle' || pin.length === 0) return;
    onTapSound?.();
    setPin((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    if (status !== 'idle') return;
    onTapSound?.();
    setPin('');
    setErrorMsg('');
  };

  // Physical keyboard typing support
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Escape' && asModal && onClose) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const lockCard = (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 14 }}
      transition={{ type: 'spring', stiffness: 230, damping: 20 }}
      onClick={(e) => e.stopPropagation()}
      className="glass-panel"
      style={{
        width: '100%',
        maxWidth: 420,
        maxHeight: 'calc(100dvh - 28px)',
        overflowY: 'auto',
        margin: 'auto',
        padding: '26px 24px 24px',
        textAlign: 'center',
        position: 'relative',
        background: 'linear-gradient(170deg, #ffffff 0%, #fff2f8 65%, #f7edff 100%)',
        border: '2.5px solid #ffb8d2',
        boxShadow: '0 24px 60px rgba(214, 108, 160, 0.34)',
      }}
    >
      {asModal && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lock screen"
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            width: 34,
            height: 34,
            borderRadius: '50%',
            border: '1.5px solid #ffb8d2',
            background: '#fff0f7',
            color: '#a33572',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>
      )}

      <KawaiiHeartLock status={status} />

      <h3
        className="font-display text-gradient-magic"
        style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 6 }}
      >
        {status === 'unlocked' ? 'Yay! Unlocked With Love! 💖' : title}
      </h3>

      <p
        style={{
          fontSize: '0.9rem',
          color: '#725082',
          fontWeight: 600,
          marginBottom: 16,
          lineHeight: 1.45,
        }}
      >
        {subtitle}
      </p>

      {/* 4 Cute Heart PIN Dots */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 14,
          marginBottom: 12,
        }}
      >
        {[0, 1, 2, 3].map((idx) => {
          const filled = idx < pin.length;
          return (
            <motion.div
              key={idx}
              animate={filled ? { scale: [1, 1.32, 1] } : { scale: 1 }}
              transition={{ duration: 0.2 }}
              style={{
                width: 40,
                height: 40,
                borderRadius: 14,
                background: filled ? '#ffe0ee' : '#ffffff',
                border: filled ? '2px solid #ff6fa9' : '1.5px solid #ffd1e3',
                display: 'grid',
                placeItems: 'center',
                boxShadow: filled
                  ? '0 4px 12px rgba(255, 111, 169, 0.25)'
                  : 'none',
              }}
            >
              <Heart
                size={18}
                color={filled ? '#e25f95' : '#dfb6cb'}
                fill={filled ? '#ff7fb4' : 'none'}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Funny Wrong PIN Feedback */}
      <div style={{ minHeight: 26, marginBottom: 10 }}>
        <AnimatePresence mode="wait">
          {errorMsg && (
            <motion.p
              key={errorMsg}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#d63376',
              }}
            >
              {errorMsg}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Tactile Pastel Bubble Keypad */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 10,
          maxWidth: 270,
          margin: '0 auto 14px',
        }}
      >
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
          <motion.button
            key={d}
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => handleDigit(d)}
            style={keypadBtnStyle}
          >
            {d}
          </motion.button>
        ))}
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={handleClear}
          style={{ ...keypadBtnStyle, fontSize: '0.78rem', color: '#8f3b74' }}
        >
          Clear
        </motion.button>
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => handleDigit('0')}
          style={keypadBtnStyle}
        >
          0
        </motion.button>
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={handleBackspace}
          aria-label="Backspace"
          style={{ ...keypadBtnStyle, color: '#8f3b74' }}
        >
          <Delete size={17} />
        </motion.button>
      </div>

      {/* Cute Hint Toggle */}
      <button
        type="button"
        onClick={() => setShowHint((h) => !h)}
        style={{
          background: 'transparent',
          border: 'none',
          color: '#a3487d',
          fontSize: '0.8rem',
          fontWeight: 700,
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 5,
        }}
      >
        <HelpCircle size={14} />
        <span>{showHint ? hintText : 'Need a cute hint? 💡'}</span>
      </button>

      {status === 'unlocked' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 26,
            background: 'rgba(255, 245, 250, 0.35)',
            pointerEvents: 'none',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <Sparkles size={44} color="#ff7fb4" />
        </motion.div>
      )}
    </motion.div>
  );

  if (!asModal) {
    return lockCard;
  }

  const modalNode = (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 130,
        background: 'rgba(72, 33, 88, 0.44)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
        overflowY: 'auto',
      }}
    >
      {lockCard}
    </motion.div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(modalNode, document.body);
  }
  return modalNode;
}

const keypadBtnStyle = {
  height: 48,
  borderRadius: 16,
  border: '1.5px solid #ffc6dc',
  background: '#ffffff',
  color: '#482158',
  fontFamily: 'var(--font-display)',
  fontSize: '1.15rem',
  fontWeight: 700,
  cursor: 'pointer',
  display: 'grid',
  placeItems: 'center',
  boxShadow: '0 4px 12px rgba(232, 134, 178, 0.14)',
};
