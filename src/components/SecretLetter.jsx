import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, Sparkles, LockOpen, Feather } from 'lucide-react';
import {
  SECRET_LETTER_PARAGRAPHS,
  SECRET_LETTER_SIGNATURE,
} from '../data/birthdayMessages';
import { FloatingButterfly } from './ParticleBackground';

/**
 * Screen 7 — Secret Letter Experience.
 * Luxury wax-sealed envelope that lifts open on click to reveal a creamy rose-ivory
 * keepsake stationery letter with handwritten English + Tamil Tanglish messages.
 */
export default function SecretLetter({
  onSealBreakSound,
  onOpenLetterSound,
  onCloseLetterSound,
}) {
  const [flapOpen, setFlapOpen] = useState(false);
  const [letterVisible, setLetterVisible] = useState(false);

  const handleOpen = () => {
    if (flapOpen) return;
    setFlapOpen(true);
    onSealBreakSound?.();
    setTimeout(() => {
      setLetterVisible(true);
      onOpenLetterSound?.();
    }, 520);
  };

  const handleClose = () => {
    onCloseLetterSound?.();
    setLetterVisible(false);
    setTimeout(() => {
      setFlapOpen(false);
    }, 220);
  };

  return (
    <section id="letter" className="universe-section">
      <div
        className="aurora-orb"
        style={{
          width: 480,
          height: 480,
          background: 'radial-gradient(circle, rgba(198,167,247,0.24), transparent 70%)',
          top: '15%',
          left: '12%',
        }}
      />

      <FloatingButterfly style={{ top: '18%', right: '14%' }} size={38} delay="-1.4s" />

      <div className="section-inner" style={{ maxWidth: 840 }}>
        <div className="section-header">
          <div className="glass-pill">
            <Mail size={14} />
            <span>Sealed With Love</span>
          </div>
          <h2 className="section-title text-gradient-magic">
            A SECRET LETTER FOR YOU
          </h2>
          <p className="section-subtitle">
            {letterVisible
              ? 'Read slowly, smile softly — every word comes straight from the heart.'
              : 'Tap the glowing wax-sealed envelope to break the seal and unfold your birthday letter.'}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
          }}
        >
          <AnimatePresence mode="wait">
            {!letterVisible ? (
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -18 }}
                transition={{ duration: 0.45 }}
                viewport={{ once: true }}
                className="envelope-scene animate-float-slow"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={handleOpen}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handleOpen();
                  }}
                  className={`envelope-body ${flapOpen ? 'is-open' : ''}`}
                  aria-label="Open secret birthday letter"
                >
                  <div className="envelope-flap" />

                  <div className="wax-seal">
                    <Heart size={24} color="#FFFFFF" fill="#FFF7FA" />
                  </div>

                  {/* Top corner sparkles */}
                  <Sparkles
                    size={16}
                    color="#e25f95"
                    style={{ position: 'absolute', top: 20, left: 22, zIndex: 5, opacity: 0.78 }}
                  />
                  <Sparkles
                    size={16}
                    color="#e25f95"
                    style={{ position: 'absolute', top: 20, right: 22, zIndex: 5, opacity: 0.78 }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      bottom: 24,
                      left: 0,
                      right: 0,
                      textAlign: 'center',
                      padding: '0 22px',
                      zIndex: 5,
                    }}
                  >
                    <p
                      className="font-hand"
                      style={{ fontSize: '1.9rem', color: '#7c2b6c', fontWeight: 700, lineHeight: 1.15 }}
                    >
                      For Dearest Dhivya 🎀
                    </p>
                    <p
                      style={{
                        fontSize: '0.76rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: '#9e477c',
                        fontWeight: 700,
                        marginTop: 6,
                      }}
                    >
                      Tap to break the wax seal
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 28, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="letter-paper"
                style={{ width: '100%', maxWidth: 740, padding: 14 }}
              >
                <div className="letter-paper-inner-frame">
                  {/* Stationery Header */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 10,
                      marginBottom: 22,
                      paddingBottom: 14,
                      borderBottom: '1.5px solid rgba(156, 82, 181, 0.22)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        color: '#73358d',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                      }}
                    >
                      <LockOpen size={16} color="#9c52b5" />
                      <span>08 December 2026 • Keepsake Letter</span>
                    </div>

                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '4px 12px',
                        borderRadius: 999,
                        background: 'rgba(244, 187, 213, 0.38)',
                        color: '#6b287c',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                      }}
                    >
                      <Feather size={13} />
                      <span>With Love</span>
                    </div>
                  </div>

                  {/* Letter Content */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {SECRET_LETTER_PARAGRAPHS.map((para, idx) => {
                      const isGreeting = idx === 0;
                      const isTanglish =
                        para.includes('mattum') || para.includes('enakku');

                      if (isTanglish) {
                        return (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.45, delay: 0.1 + idx * 0.1 }}
                            className="letter-tanglish-callout"
                          >
                            <p
                              className="font-hand"
                              style={{
                                fontSize: 'clamp(1.45rem, 2.8vw, 1.82rem)',
                                lineHeight: 1.32,
                                color: '#5b1e74',
                                fontWeight: 700,
                              }}
                            >
                              “{para}” 💜
                            </p>
                          </motion.div>
                        );
                      }

                      return (
                        <motion.p
                          key={idx}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.45, delay: 0.1 + idx * 0.1 }}
                          className={isGreeting ? 'font-hand' : 'font-serif'}
                          style={{
                            fontSize: isGreeting
                              ? 'clamp(2rem, 3.6vw, 2.5rem)'
                              : 'clamp(1.16rem, 2.2vw, 1.36rem)',
                            lineHeight: isGreeting ? 1.2 : 1.65,
                            color: isGreeting ? '#892d82' : '#2e1647',
                            fontWeight: isGreeting ? 700 : 600,
                          }}
                        >
                          {para}
                        </motion.p>
                      );
                    })}
                  </div>

                  {/* Handwritten Signature & Wax Mini-Stamp */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.95 }}
                    style={{
                      marginTop: 28,
                      paddingTop: 18,
                      borderTop: '1.5px dashed rgba(156, 82, 181, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background:
                          'radial-gradient(circle at 35% 35%, #ffe4a3, #f4bbd5 55%, #9c52b5 100%)',
                        border: '2px solid rgba(156, 82, 181, 0.45)',
                        display: 'grid',
                        placeItems: 'center',
                        boxShadow: '0 4px 12px rgba(91, 30, 116, 0.22)',
                      }}
                    >
                      <Heart size={18} color="#FFFFFF" fill="#FFFFFF" />
                    </div>

                    <p
                      className="font-hand"
                      style={{
                        fontSize: 'clamp(1.45rem, 2.8vw, 1.82rem)',
                        color: '#7a2576',
                        fontWeight: 700,
                        textAlign: 'right',
                        flex: 1,
                      }}
                    >
                      {SECRET_LETTER_SIGNATURE} 💜
                    </p>
                  </motion.div>

                  <div style={{ marginTop: 24, textAlign: 'center' }}>
                    <button
                      type="button"
                      onClick={handleClose}
                      style={{
                        padding: '10px 22px',
                        borderRadius: 999,
                        border: '1px solid rgba(115, 53, 141, 0.35)',
                        background: 'rgba(198, 167, 247, 0.25)',
                        color: '#4c1d6b',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                      }}
                    >
                      Fold Envelope Back
                    </button>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
