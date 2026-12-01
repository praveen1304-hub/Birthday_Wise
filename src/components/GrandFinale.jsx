import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RotateCcw,
  Sparkles,
  PartyPopper,
  Check,
  Heart,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Film,
} from 'lucide-react';
import { GRAND_FINALE_COPY } from '../data/birthdayMessages';
import { INITIAL_GALLERY_ITEMS } from '../data/memories';
import { FireworksConfettiCanvas, FloatingButterfly } from './ParticleBackground';
import { CssCandle } from './CandleAnimation';
import { FramedPhoto } from './MemoryGallery';

/**
 * Screen 9 — Cute Pastel Grand Finale Celebration
 * featuring a Simple & Memorable Photo Slideshow Keepsake Gift.
 */
export default function GrandFinale({
  onReplay,
  onReturnToWelcome,
  onResetLocksAndReplay,
  onEnterFinaleSound,
  onTapSound,
  onCheckSound,
  onSlideChangeSound,
}) {
  const [finaleActive, setFinaleActive] = useState(false);
  const [checkedItems, setCheckedItems] = useState({ 0: true });

  // Memorable Photo Slideshow Gift state
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideshowPlaying, setSlideshowPlaying] = useState(true);
  const [failedSlides, setFailedSlides] = useState({});
  const [readySlides, setReadySlides] = useState(INITIAL_GALLERY_ITEMS);

  // Preload and pre-decode images upfront so transitions never stutter or flash
  useEffect(() => {
    let mounted = true;
    const loadedMap = new Array(INITIAL_GALLERY_ITEMS.length).fill(null);

    INITIAL_GALLERY_ITEMS.forEach((item, idx) => {
      const img = new window.Image();
      img.onload = () => {
        const finalize = () => {
          if (!mounted) return;
          loadedMap[idx] = true;
          const available = INITIAL_GALLERY_ITEMS.filter((_, i) => loadedMap[i] === true);
          if (available.length > 0) {
            setReadySlides(available);
          }
        };
        if (typeof img.decode === 'function') {
          img.decode().then(finalize).catch(finalize);
        } else {
          finalize();
        }
      };
      img.onerror = () => {
        if (!mounted) return;
        loadedMap[idx] = false;
        setFailedSlides((prev) => ({ ...prev, [item.id]: true }));
      };
      img.src = item.src;
    });

    return () => {
      mounted = false;
    };
  }, []);

  const slides = readySlides.length > 0 ? readySlides : INITIAL_GALLERY_ITEMS;
  const safeSlideIdx = slideIdx % slides.length;
  const activePhoto = slides[safeSlideIdx];
  const prevPhotoIdRef = useRef(activePhoto.id);

  // Play soft music-box transition chime whenever the active slideshow photo changes
  useEffect(() => {
    if (prevPhotoIdRef.current !== activePhoto.id) {
      prevPhotoIdRef.current = activePhoto.id;
      onSlideChangeSound?.(safeSlideIdx);
    }
  }, [activePhoto.id, safeSlideIdx, onSlideChangeSound]);

  useEffect(() => {
    if (!slideshowPlaying || slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [slideshowPlaying, slides.length]);

  const toggleBucketItem = (idx) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
    onCheckSound?.();
  };

  const handlePrevSlide = () => {
    setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="finale"
      className="universe-section"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(255, 214, 232, 0.72) 0%, rgba(235, 219, 255, 0.58) 50%, rgba(255, 247, 250, 0.96) 100%)',
        paddingBottom: 110,
      }}
    >
      <FireworksConfettiCanvas active={finaleActive} continuous intensity={1.1} />

      <FloatingButterfly style={{ top: '14%', left: '24%' }} size={40} delay="-0.8s" />
      <FloatingButterfly
        style={{ bottom: '18%', right: '24%' }}
        size={44}
        delay="-2.8s"
        colorA="#FFE4A3"
        colorB="#FF9BC3"
      />

      <motion.div
        onViewportEnter={() => {
          if (!finaleActive) {
            setFinaleActive(true);
            onEnterFinaleSound?.();
          }
        }}
        viewport={{ once: true, amount: 0.25 }}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
        className="section-inner"
        style={{ textAlign: 'center', maxWidth: 860 }}
      >
        <div className="glass-pill" style={{ marginBottom: 18 }}>
          <PartyPopper size={14} />
          <span>Grand Birthday Finale • 08 December 2026 🎀</span>
        </div>

        <h2
          className="font-display text-gradient-magic"
          style={{
            fontSize: 'clamp(2.3rem, 6vw, 4.4rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: 14,
          }}
        >
          {GRAND_FINALE_COPY.heading}
        </h2>

        <p
          className="font-script"
          style={{
            fontSize: 'clamp(1.6rem, 3.2vw, 2.25rem)',
            color: '#8f3b74',
            maxWidth: 680,
            margin: '0 auto 26px',
          }}
        >
          {GRAND_FINALE_COPY.subtitle}
        </p>

        {/* Simple & Memorable Photo Slideshow Keepsake Gift */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel"
          style={{
            maxWidth: 620,
            margin: '0 auto 28px',
            padding: '22px 20px 24px',
            border: '2px solid #ffb8d2',
            background: 'linear-gradient(165deg, #ffffff 0%, #fff2f8 65%, #f7edff 100%)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              color: '#b03472',
              fontWeight: 700,
              fontSize: '0.84rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            <Film size={16} color="#e25f95" />
            <span>From Cute Old Days To Forever — For Dhivya 💖</span>
          </div>

          {/* Smooth Overlapping Slideshow Stage */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 'clamp(280px, 46dvh, 390px)',
              margin: '0 auto 16px',
              overflow: 'hidden',
            }}
          >
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  willChange: 'transform, opacity',
                  pointerEvents: 'none',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: 'fit-content',
                    maxWidth: '100%',
                    maxHeight: '100%',
                    borderRadius: 18,
                    overflow: 'hidden',
                    border: '3px solid #ffffff',
                    boxShadow: '0 12px 28px rgba(226, 95, 149, 0.22)',
                    background: '#ffffff',
                    padding: 6,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'auto',
                  }}
                >
                  {!failedSlides[activePhoto.id] ? (
                    <FramedPhoto
                      src={activePhoto.src}
                      alt={activePhoto.title}
                      rounded={12}
                      maxWidth="min(560px, calc(100vw - 88px))"
                      maxHeight="clamp(256px, 43dvh, 366px)"
                      onError={() =>
                        setFailedSlides((prev) => ({ ...prev, [activePhoto.id]: true }))
                      }
                    />
                  ) : (
                    <div
                      style={{
                        width: 'min(480px, 78vw)',
                        height: 260,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'linear-gradient(135deg, #ffd6e6 0%, #eadcff 55%, #fff2cc 100%)',
                        borderRadius: 12,
                        padding: 20,
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          background: 'rgba(255, 255, 255, 0.8)',
                          border: '2px solid #ff9bc3',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <Heart size={26} color="#e25f95" fill="#ff9bc3" />
                      </div>
                      <p
                        className="font-display"
                        style={{ fontSize: '1.15rem', color: '#7c2b6c', fontWeight: 700 }}
                      >
                        {activePhoto.title}
                      </p>
                      <span style={{ fontSize: '0.78rem', color: '#725082', fontWeight: 600 }}>
                        Memory {safeSlideIdx + 1} of {slides.length} 🌸
                      </span>
                    </div>
                  )}

                  {/* Subtle top-left date sticker */}
                  <span
                    style={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      zIndex: 2,
                      padding: '4px 12px',
                      borderRadius: 999,
                      background: 'rgba(255, 255, 255, 0.92)',
                      border: '1px solid #ffb8d2',
                      color: '#a33572',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      boxShadow: '0 4px 10px rgba(226, 95, 149, 0.16)',
                    }}
                  >
                    🎀 {activePhoto.date}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Smooth Fixed-Height Photo Caption & Tagline */}
          <div style={{ minHeight: 88, marginBottom: 14, position: 'relative' }}>
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={`cap-${activePhoto.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: 'easeInOut' }}
              >
                <h3
                  className="font-display"
                  style={{ fontSize: '1.22rem', color: '#482158', fontWeight: 700 }}
                >
                  {activePhoto.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#6b477a', fontWeight: 600, marginTop: 3 }}>
                  {activePhoto.caption}
                </p>
                <p
                  className="font-hand"
                  style={{ fontSize: '1.42rem', color: '#c94682', fontWeight: 700, marginTop: 4 }}
                >
                  {activePhoto.tanglish}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Simple Controls: Prev, Play/Pause, Dots, Next */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous memory photo"
              style={slideCtrlBtn}
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              onClick={() => {
                onTapSound?.();
                setSlideshowPlaying((p) => !p);
              }}
              aria-label={slideshowPlaying ? 'Pause slideshow' : 'Play slideshow'}
              style={{
                ...slideCtrlBtn,
                width: 'auto',
                padding: '0 14px',
                gap: 6,
                fontSize: '0.78rem',
                fontWeight: 700,
              }}
            >
              {slideshowPlaying ? <Pause size={14} /> : <Play size={14} />}
              <span>{slideshowPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '0 4px' }}>
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`View memory ${idx + 1}`}
                  style={{
                    width: idx === safeSlideIdx ? 22 : 9,
                    height: 9,
                    borderRadius: 999,
                    border: 'none',
                    background: idx === safeSlideIdx ? '#e25f95' : '#f4bbd5',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next memory photo"
              style={slideCtrlBtn}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>

        {/* Animated Mini Celebration Cake */}
        <div
          className="animate-float-gentle"
          style={{
            margin: '0 auto 24px',
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', gap: 10, marginBottom: -4, zIndex: 4 }}>
            <CssCandle lit color="#FFE4A3" delay="0s" />
            <CssCandle lit color="#F4BBD5" delay="0.12s" />
            <CssCandle lit color="#C6A7F7" delay="0.24s" />
          </div>
          <div className="css-cake-tier css-cake-tier-3" style={{ width: 120, height: 42 }}>
            <div className="css-frosting-drip" />
          </div>
          <div className="css-cake-tier css-cake-tier-2" style={{ width: 168, height: 48 }}>
            <div className="css-frosting-drip" />
          </div>
          <div className="css-cake-plate" style={{ width: 204, height: 14 }} />
        </div>

        <div
          className="glass-panel"
          style={{
            padding: '20px 26px',
            maxWidth: 640,
            margin: '0 auto 18px',
            borderColor: '#ffb8d2',
          }}
        >
          <p
            style={{
              fontSize: 'clamp(1.05rem, 2.2vw, 1.22rem)',
              color: '#482158',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <Sparkles size={18} color="#e25f95" />
            <span>{GRAND_FINALE_COPY.finalMessage}</span>
            <Sparkles size={18} color="#8b5fc7" />
          </p>
        </div>

        {/* Official Bestie Birthday Coupon */}
        <motion.div
          whileHover={{ scale: 1.02, rotate: -0.5 }}
          style={{
            maxWidth: 560,
            margin: '0 auto 20px',
            padding: '18px 22px',
            borderRadius: 22,
            border: '2px dashed #e25f95',
            background: 'linear-gradient(135deg, #ffffff 0%, #fff1f7 55%, #f6ebff 100%)',
            boxShadow: '0 12px 30px rgba(226, 95, 149, 0.18)',
          }}
        >
          <p
            className="font-display"
            style={{ fontSize: '1.05rem', color: '#c94682', fontWeight: 700, marginBottom: 6 }}
          >
            {GRAND_FINALE_COPY.couponTitle}
          </p>
          <p style={{ fontSize: '0.9rem', color: '#6b477a', fontWeight: 600 }}>
            {GRAND_FINALE_COPY.couponBody}
          </p>
        </motion.div>

        {/* Cute Interactive Bestie Bucket List */}
        <div
          className="glass-panel"
          style={{
            maxWidth: 560,
            margin: '0 auto 28px',
            padding: '18px 22px',
            textAlign: 'left',
          }}
        >
          <p
            className="font-display"
            style={{
              fontSize: '1.02rem',
              color: '#8f3b74',
              fontWeight: 700,
              marginBottom: 12,
              textAlign: 'center',
            }}
          >
            {GRAND_FINALE_COPY.bucketListTitle}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {GRAND_FINALE_COPY.bucketListItems.map((item, idx) => {
              const checked = Boolean(checkedItems[idx]);
              return (
                <motion.button
                  key={idx}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleBucketItem(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '9px 12px',
                    borderRadius: 14,
                    border: checked ? '1.5px solid #ff85b3' : '1px solid #ffd5e6',
                    background: checked ? '#fff0f7' : '#ffffff',
                    color: '#482158',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 7,
                      border: '1.5px solid #e25f95',
                      background: checked ? '#ff85b3' : '#ffffff',
                      color: '#ffffff',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {checked && <Check size={14} />}
                  </span>
                  <span>{item}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            marginTop: 10,
          }}
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReplay}
            className="magic-btn magic-btn-gold animate-pulse-glow"
            style={{
              padding: '18px 36px',
              fontSize: '1rem',
              boxShadow: '0 10px 28px rgba(226, 95, 149, 0.35)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <RotateCcw size={19} />
            <span>{GRAND_FINALE_COPY.replayButton}</span>
            <Sparkles size={18} />
          </motion.button>

          <div
            style={{
              display: 'flex',
              gap: 10,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {onReturnToWelcome && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onReturnToWelcome}
                className="magic-btn magic-btn-ghost"
                style={{ padding: '11px 18px', fontSize: '0.82rem' }}
              >
                <Heart size={14} color="#e25f95" fill="#ff9bc3" />
                <span>Back to Invitation Envelope 💌</span>
              </motion.button>
            )}

            {onResetLocksAndReplay && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onResetLocksAndReplay}
                className="magic-btn magic-btn-ghost"
                style={{ padding: '11px 18px', fontSize: '0.82rem' }}
              >
                <RotateCcw size={14} />
                <span>Replay With Password Locks 🔐</span>
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const slideCtrlBtn = {
  height: 34,
  width: 34,
  borderRadius: 999,
  border: '1.5px solid #ffb8d2',
  background: '#ffffff',
  color: '#a33572',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
};
