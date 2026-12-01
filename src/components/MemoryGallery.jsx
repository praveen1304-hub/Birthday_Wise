import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Heart, Sparkles, Video, X, ZoomIn } from 'lucide-react';
import {
  INITIAL_GALLERY_ITEMS,
  SLIDE_CORNER_PHOTOS,
} from '../data/memories';

/**
 * Portals modals directly to document.body so parent transforms/sections
 * never trap or offset fixed overlays on long slides.
 */
export function ViewportModalPortal({ children }) {
  if (typeof document === 'undefined') return null;
  return createPortal(children, document.body);
}

/**
 * Renders an uncropped photo sized to its own natural proportions within max bounds,
 * so any portrait, square, or landscape photo shows in full and the surrounding frame hugs all 4 sides.
 */
export function FramedPhoto({
  src,
  alt,
  onError,
  className = '',
  rounded = 8,
  maxWidth = '100%',
  maxHeight = '100%',
}) {
  return (
    <img
      src={src}
      alt={alt}
      onError={onError}
      className={className}
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'block',
        width: 'auto',
        height: 'auto',
        maxWidth,
        maxHeight,
        objectFit: 'contain',
        borderRadius: rounded,
      }}
    />
  );
}

/**
 * Visible Top-Left & Top-Right pasted Polaroid stickers rendered on each slide.
 * Changes photos and exact position/tilt on every slide from the 15-photo set.
 */
export function SlideCornerPhotos({
  slideIndex = 0,
  onPhotoTapSound,
  onClosePhotoSound,
}) {
  const [failed, setFailed] = useState({});
  const [zoomed, setZoomed] = useState(null);

  const cfg = SLIDE_CORNER_PHOTOS[slideIndex % SLIDE_CORNER_PHOTOS.length];
  const leftItem = INITIAL_GALLERY_ITEMS[cfg.left.itemIndex];
  const rightItem = INITIAL_GALLERY_ITEMS[cfg.right.itemIndex];

  const renderSticker = (item, sideCfg, side) => {
    const isMissing = Boolean(failed[item.id]);
    const posStyle =
      side === 'left'
        ? { top: sideCfg.top, left: sideCfg.offset }
        : { top: sideCfg.top, right: sideCfg.offset };

    return (
      <motion.div
        key={`${slideIndex}-${side}-${item.id}`}
        initial={{ opacity: 0, y: -14, scale: 0.9, rotate: sideCfg.rotate }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: sideCfg.rotate }}
        whileHover={{ scale: 1.08, rotate: 0, y: -4, zIndex: 25 }}
        transition={{ type: 'spring', stiffness: 210, damping: 18 }}
        onClick={() => {
          onPhotoTapSound?.();
          setZoomed(item);
        }}
        className="slide-corner-photo-card"
        title={`${item.title} — Tap to zoom 🌸`}
        style={{
          position: 'absolute',
          ...posStyle,
          width: 134,
          background: '#ffffff',
          borderRadius: 12,
          border: '1.5px solid #ffd5e6',
          padding: '8px 8px 12px',
          boxShadow: '0 12px 26px rgba(226, 95, 149, 0.24)',
          cursor: 'pointer',
          pointerEvents: 'auto',
          zIndex: 8,
        }}
      >
        {/* Washi Tape on Top */}
        <div
          style={{
            position: 'absolute',
            top: -8,
            left: '50%',
            transform: 'translateX(-50%) rotate(-3deg)',
            width: 52,
            height: 14,
            borderRadius: 4,
            background:
              side === 'left'
                ? 'rgba(255, 166, 204, 0.78)'
                : 'rgba(198, 167, 247, 0.78)',
            border: '1px solid rgba(255, 255, 255, 0.85)',
          }}
        />

        <div
          style={
            !isMissing
              ? {
                  position: 'relative',
                  width: 'fit-content',
                  maxWidth: '100%',
                  margin: '0 auto 6px',
                  borderRadius: 7,
                  overflow: 'hidden',
                  background: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }
              : {
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '1 / 1',
                  borderRadius: 7,
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #ffd6e6 0%, #eadcff 60%, #fff2cc 100%)',
                  marginBottom: 6,
                  display: 'grid',
                  placeItems: 'center',
                }
          }
        >
          {!isMissing ? (
            <FramedPhoto
              src={item.src}
              alt={item.title}
              rounded={6}
              maxWidth="100%"
              maxHeight={116}
              onError={() => setFailed((p) => ({ ...p, [item.id]: true }))}
            />
          ) : (
            <div style={{ textAlign: 'center', padding: 6 }}>
              <Heart size={22} color="#e25f95" fill="#ff9bc3" style={{ marginBottom: 4 }} />
              <p style={{ fontSize: '0.68rem', fontWeight: 700, color: '#7c2b6c' }}>
                {item.date}
              </p>
            </div>
          )}
        </div>

        <p
          className="font-hand"
          style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            color: '#482158',
            textAlign: 'center',
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {item.title}
        </p>
      </motion.div>
    );
  };

  return (
    <>
      <div
        className="slide-corner-photos-layer"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 8,
        }}
      >
        {renderSticker(leftItem, cfg.left, 'left')}
        {renderSticker(rightItem, cfg.right, 'right')}
      </div>

      {/* Quick Zoom Modal when clicking a corner photo */}
      <ViewportModalPortal>
        <AnimatePresence>
          {zoomed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomed(null)}
              style={modalBackdropStyle}
            >
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel media-preview-modal"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClosePhotoSound?.();
                    setZoomed(null);
                  }}
                  aria-label="Close corner photo preview"
                  style={closeModalBtnStyle}
                >
                  <X size={18} />
                </button>
                <div
                  className="media-preview-frame"
                  style={{ background: 'linear-gradient(135deg, #ffd6e6, #eadcff, #fff2cc)' }}
                >
                  {!failed[zoomed.id] ? (
                    <FramedPhoto
                      src={zoomed.src}
                      alt={zoomed.title}
                      className="media-preview-media"
                      rounded={10}
                      maxWidth="min(640px, calc(100vw - 68px))"
                      maxHeight="calc(100dvh - 210px)"
                    />
                  ) : (
                    <div style={{ padding: 36 }}>
                      <Heart size={42} color="#e25f95" fill="#ff9bc3" />
                    </div>
                  )}
                </div>
                <h3 className="font-display text-gradient-magic" style={{ fontSize: '1.28rem', marginBottom: 4 }}>
                  {zoomed.title}
                </h3>
                <p style={{ color: '#6b477a', fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 }}>
                  {zoomed.caption}
                </p>
                <p className="font-hand" style={{ fontSize: '1.38rem', color: '#c94682', fontWeight: 700 }}>
                  {zoomed.tanglish}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </ViewportModalPortal>
    </>
  );
}

/**
 * Screen 5 — Interactive Memory Gallery.
 * Read-only Polaroid photo gallery sourced directly from public/images/ & src/data/memories.js.
 * Features 3D hover effects, click-to-zoom lightbox, graceful placeholders, and a Video Memory modal.
 */
export default function MemoryGallery({ onPhotoTapSound, onClosePhotoSound }) {
  const [failedImages, setFailedImages] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

  const handleImageError = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="gallery" className="universe-section">
      <div className="section-inner">
        <div className="section-header">
          <div className="glass-pill">
            <Camera size={14} />
            <span>Captured Polaroids</span>
          </div>
          <h2 className="section-title text-gradient-magic">MEMORY GALLERY</h2>
          <p className="section-subtitle">
            All 15 cherished snapshots in one cute scrapbook — filled with giggles, inside jokes, and unforgettable bestie moments. Tap any Polaroid to zoom! 🌸
          </p>
        </div>

        {/* Polaroid Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))',
            gap: 28,
            alignItems: 'stretch',
          }}
        >
          {INITIAL_GALLERY_ITEMS.map((item, idx) => {
            const isMissing = Boolean(failedImages[item.id]);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24, rotate: item.rotate }}
                whileInView={{ opacity: 1, y: 0, rotate: item.rotate }}
                whileHover={{
                  y: -10,
                  rotate: 0,
                  scale: 1.03,
                  boxShadow: '0 22px 46px rgba(226, 95, 149, 0.28)',
                }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20, delay: idx * 0.04 }}
                onClick={() => {
                  onPhotoTapSound?.();
                  setSelectedItem(item);
                }}
                style={{
                  background: '#ffffff',
                  color: '#482158',
                  borderRadius: 16,
                  border: '1.5px solid #ffd5e6',
                  padding: '14px 14px 20px',
                  boxShadow: '0 14px 32px rgba(224, 134, 178, 0.22)',
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Decorative Pastel Washi Tape */}
                <div
                  style={{
                    position: 'absolute',
                    top: -10,
                    left: '50%',
                    transform: 'translateX(-50%) rotate(-2deg)',
                    width: 80,
                    height: 20,
                    background: 'rgba(255, 184, 210, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.85)',
                    borderRadius: 5,
                  }}
                />

                {/* Photo Frame */}
                <div
                  style={
                    !isMissing
                      ? {
                          position: 'relative',
                          width: 'fit-content',
                          maxWidth: '100%',
                          margin: '0 auto 14px',
                          borderRadius: 10,
                          overflow: 'hidden',
                          background: 'linear-gradient(135deg, #ffeaf3 0%, #f3eaff 55%, #fff7e2 100%)',
                          border: '1px solid #ffd8e8',
                          padding: 4,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }
                      : {
                          position: 'relative',
                          width: '100%',
                          aspectRatio: '4 / 4.4',
                          borderRadius: 10,
                          overflow: 'hidden',
                          background: 'linear-gradient(135deg, #ffd6e6 0%, #eadcff 55%, #fff2cc 100%)',
                          marginBottom: 14,
                          display: 'grid',
                          placeItems: 'center',
                        }
                  }
                >
                  {!isMissing ? (
                    <FramedPhoto
                      src={item.src}
                      alt={item.title}
                      rounded={8}
                      maxWidth="100%"
                      maxHeight={290}
                      onError={() => handleImageError(item.id)}
                    />
                  ) : (
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 18,
                        textAlign: 'center',
                        color: '#5a2b69',
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: '50%',
                          background: 'rgba(255, 255, 255, 0.75)',
                          border: '2px solid #ff9bc3',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <Heart size={24} color="#e25f95" fill="#ff9bc3" />
                      </div>
                      <span className="font-display" style={{ fontSize: '0.98rem', color: '#7c2b6c', fontWeight: 800 }}>
                        {item.title}
                      </span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#7a5284' }}>
                        Memory Snapshot
                      </span>
                    </div>
                  )}

                  {/* Zoom Indicator */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 10,
                      right: 10,
                      zIndex: 2,
                    }}
                  >
                    <span style={polaroidIconBtn} aria-hidden="true">
                      <ZoomIn size={14} />
                    </span>
                  </div>
                </div>

                {/* Handwritten Caption */}
                <div style={{ padding: '0 4px', textAlign: 'center' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '2px 10px',
                      borderRadius: 999,
                      background: '#ffeaf3',
                      color: '#b03472',
                      marginBottom: 6,
                    }}
                  >
                    🎀 {item.date}
                  </span>
                  <p className="font-hand" style={{ fontSize: '1.52rem', fontWeight: 700, color: '#482158', lineHeight: 1.15 }}>
                    {item.title}
                  </p>
                  <p style={{ fontSize: '0.82rem', fontWeight: 600, color: '#725082', marginTop: 4 }}>
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Optional Video Memory Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel"
          style={{
            marginTop: 42,
            padding: '24px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 16,
                background: 'linear-gradient(135deg, #ffe3ef, #efe3ff)',
                border: '1.5px solid #ffb8d2',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <Video size={24} color="#c94682" />
            </div>
            <div>
              <h3 className="font-display" style={{ fontSize: '1.18rem', color: '#482158', fontWeight: 800 }}>
                Special Video Memory Reel 🎀
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#725082', fontWeight: 600 }}>
                Watch a cherished bestie video montage right inside this cute frame!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setVideoMissing(false);
              setShowVideoModal(true);
            }}
            className="magic-btn"
            style={{ padding: '12px 24px', fontSize: '0.84rem' }}
          >
            <Sparkles size={16} />
            <span>Open Video Memory</span>
          </button>
        </motion.div>
      </div>

      {/* Photo Zoom Lightbox Modal */}
      <ViewportModalPortal>
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              style={modalBackdropStyle}
            >
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel media-preview-modal"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClosePhotoSound?.();
                    setSelectedItem(null);
                  }}
                  aria-label="Close photo preview"
                  style={closeModalBtnStyle}
                >
                  <X size={18} />
                </button>

                <div
                  className="media-preview-frame"
                  style={{ background: 'linear-gradient(135deg, #ffd6e6, #eadcff, #fff2cc)' }}
                >
                  {!failedImages[selectedItem.id] ? (
                    <FramedPhoto
                      src={selectedItem.src}
                      alt={selectedItem.title}
                      className="media-preview-media"
                      rounded={10}
                      maxWidth="min(680px, calc(100vw - 68px))"
                      maxHeight="calc(100dvh - 210px)"
                    />
                  ) : (
                    <div style={{ padding: 28, color: '#482158' }}>
                      <Heart size={42} color="#e25f95" fill="#ff9bc3" style={{ marginBottom: 12 }} />
                      <p className="font-display" style={{ fontSize: '1.2rem', color: '#8f3b74', fontWeight: 800 }}>
                        {selectedItem.title}
                      </p>
                      <p style={{ fontSize: '0.86rem', color: '#725082', fontWeight: 600, marginTop: 6 }}>
                        Sweetest memory frame 💖
                      </p>
                    </div>
                  )}
                </div>

                <h3 className="font-display text-gradient-magic" style={{ fontSize: '1.38rem', marginBottom: 6 }}>
                  {selectedItem.title}
                </h3>
                <p style={{ color: '#6b477a', fontWeight: 600, fontSize: '0.95rem', marginBottom: 6 }}>
                  {selectedItem.caption}
                </p>
                <p className="font-hand" style={{ fontSize: '1.5rem', color: '#c94682', fontWeight: 700 }}>
                  {selectedItem.tanglish}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </ViewportModalPortal>

      {/* Video Memory Modal */}
      <ViewportModalPortal>
        <AnimatePresence>
          {showVideoModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowVideoModal(false)}
              style={modalBackdropStyle}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel media-preview-modal"
              >
                <button
                  type="button"
                  onClick={() => setShowVideoModal(false)}
                  aria-label="Close video modal"
                  style={closeModalBtnStyle}
                >
                  <X size={18} />
                </button>
                <h3 className="font-display text-gradient-magic" style={{ fontSize: '1.35rem', marginBottom: 14 }}>
                  Bestie Video Memory 🎀
                </h3>

                {!videoMissing ? (
                  <div className="media-preview-video-frame">
                    <video
                      src="/images/memory-video.mp4"
                      controls
                      autoPlay
                      onError={() => setVideoMissing(true)}
                      className="media-preview-video"
                    />
                  </div>
                ) : (
                  <div
                    className="media-preview-fallback"
                  >
                    <Video size={38} color="#e25f95" style={{ marginBottom: 12 }} />
                    <p style={{ color: '#482158', fontWeight: 700, marginBottom: 6 }}>
                      Special Video Reel Coming Soon 🎀
                    </p>
                    <p style={{ fontSize: '0.86rem', color: '#725082', fontWeight: 600 }}>
                      Add <code style={{ color: '#c94682' }}>public/images/memory-video.mp4</code> in the project files to play your video here.
                    </p>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </ViewportModalPortal>
    </section>
  );
}

const polaroidIconBtn = {
  width: 30,
  height: 30,
  borderRadius: '50%',
  border: '1.5px solid #ffb8d2',
  background: 'rgba(255, 255, 255, 0.92)',
  color: '#b84982',
  display: 'grid',
  placeItems: 'center',
  cursor: 'pointer',
};

const modalBackdropStyle = {
  position: 'fixed',
  inset: 0,
  zIndex: 125,
  background: 'rgba(72, 33, 88, 0.48)',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 14,
  overflowY: 'auto',
};

const closeModalBtnStyle = {
  position: 'absolute',
  top: 14,
  right: 14,
  width: 36,
  height: 36,
  borderRadius: '50%',
  border: '1.5px solid #ffb8d2',
  background: '#fff0f7',
  color: '#a33572',
  display: 'grid',
  placeItems: 'center',
  cursor: 'pointer',
  zIndex: 4,
};
