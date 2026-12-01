import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  KeyRound,
  Sparkles,
  X,
  Download,
  Check,
  LogOut,
} from 'lucide-react';
import CutePasswordLock from './CutePasswordLock';
import {
  FireworksConfettiCanvas,
  FloatingButterfly,
} from './ParticleBackground';
import { FramedPhoto } from './MemoryGallery';
import {
  SECRET_SURPRISE_COPY,
  SECRET_SURPRISE_PIN,
} from '../data/birthdayMessages';

/**
 * Generates a fallback keepsake PNG card via Canvas if /images/secret-surprise.jpg
 * has not been placed in public/images/ yet, so download always succeeds cutely.
 */
function buildFallbackKeepsakeBlob() {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1050;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      resolve(null);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, 900, 1050);
    grad.addColorStop(0, '#fff7fb');
    grad.addColorStop(0.55, '#ffe3f0');
    grad.addColorStop(1, '#f3e8ff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 1050);

    // Outer dashed border
    ctx.strokeStyle = '#ff85b3';
    ctx.lineWidth = 6;
    ctx.setLineDash([16, 12]);
    ctx.strokeRect(36, 36, 828, 978);
    ctx.setLineDash([]);

    ctx.fillStyle = '#c94682';
    ctx.font = 'bold 46px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('For Dearest Dhivya (2005)', 450, 150);

    ctx.fillStyle = '#ff7fb4';
    ctx.font = '120px serif';
    ctx.fillText('💖', 450, 360);

    ctx.fillStyle = '#482158';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('You Found My Secret Surprise!', 450, 490);

    ctx.fillStyle = '#6b477a';
    ctx.font = '26px sans-serif';
    const lines = [
      '2005-la ulagam oru angel-ah paathuchu —',
      'adhu dhaan nee, Dhivya!',
      'No matter how many birthdays pass,',
      'you will always be my favorite person.',
      'Epovume happy-ah iru, my forever cutie! 💜',
    ];
    lines.forEach((line, idx) => {
      ctx.fillText(line, 450, 585 + idx * 54);
    });

    ctx.fillStyle = '#b03472';
    ctx.font = 'italic 30px Georgia, serif';
    ctx.fillText('Locked in my heart forever — 08 Dec 2026', 450, 930);

    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

/**
 * Ultra-Secret Hidden Surprise Feature (Password: 2005).
 * Includes:
 * 1. Discreet hidden Heart-Locket trigger tucked quietly in the bottom-left corner.
 * 2. Kawaii Heart-Padlock gate requiring PIN "2005".
 * 3. Cute multi-stage locket-opening animation with butterflies, floating hearts,
 *    pastel fireworks, unique secret photo (/images/secret-surprise.jpg),
 *    animated photo download, and clear Exit option.
 */
export default function SecretSurprise({
  onTapSound,
  onUnlockSuccessSound,
  onLockErrorSound,
  onGiftOpenSound,
  onRevealSound,
}) {
  const [phase, setPhase] = useState('closed'); // closed | lock | opening | revealed
  const [photoMissing, setPhotoMissing] = useState(false);
  const [sparklePulse, setSparklePulse] = useState(0);
  const [downloadState, setDownloadState] = useState('idle'); // idle | downloading | saved

  useEffect(() => {
    if (phase !== 'opening') return undefined;
    const timer = setTimeout(() => {
      setPhase('revealed');
      onRevealSound?.();
    }, 950);
    return () => clearTimeout(timer);
  }, [phase, onRevealSound]);

  // Allow Escape key to exit the secret screen cleanly
  useEffect(() => {
    if (phase === 'closed') return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPhase('closed');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase]);

  const handleOpenTrigger = () => {
    onTapSound?.();
    setPhase('lock');
  };

  const handleUnlockSecret = () => {
    onGiftOpenSound?.();
    setPhotoMissing(false);
    setDownloadState('idle');
    setPhase('opening');
  };

  const handleCloseAll = () => {
    setPhase('closed');
  };

  const handleDownloadPhoto = async () => {
    if (downloadState === 'downloading') return;
    onTapSound?.();
    setDownloadState('downloading');

    try {
      const [res] = await Promise.all([
        fetch(SECRET_SURPRISE_COPY.photoSrc).catch(() => null),
        new Promise((r) => setTimeout(r, 1050)),
      ]);

      let blob = null;
      let filename = 'Dhivya-Secret-Photo-2005.jpg';

      if (res && res.ok) {
        const contentType = res.headers.get('content-type') || '';
        if (contentType.startsWith('image/')) {
          blob = await res.blob();
        }
      }

      if (!blob) {
        blob = await buildFallbackKeepsakeBlob();
        filename = 'Dhivya-Secret-Keepsake-2005.png';
      }

      if (blob) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1500);
      }

      onUnlockSuccessSound?.();
      setDownloadState('saved');
      setTimeout(() => {
        setDownloadState('idle');
      }, 2800);
    } catch {
      setDownloadState('idle');
    }
  };

  return (
    <>
      {/* Discreet Secret Heart-Locket Trigger tucked quietly in bottom-left */}
      <motion.button
        type="button"
        onClick={handleOpenTrigger}
        initial={{ opacity: 0.72, scale: 0.95 }}
        whileHover={{ opacity: 1, scale: 1.08, y: -3 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Open secret hidden surprise"
        title="Shh... A secret surprise is hidden here 🗝️💖"
        className="glass-hud"
        style={{
          position: 'fixed',
          bottom: 18,
          left: 18,
          zIndex: 74,
          padding: '8px 13px',
          borderRadius: 999,
          border: '1.5px dashed #ff9bc3',
          color: '#9e3b76',
          fontSize: '0.76rem',
          fontWeight: 700,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          cursor: 'pointer',
          boxShadow: '0 8px 22px rgba(226, 95, 149, 0.22)',
        }}
      >
        <motion.span
          animate={{ rotate: [-6, 6, -6] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ display: 'inline-flex' }}
        >
          <KeyRound size={14} color="#e25f95" />
        </motion.span>
        <span>Shh... Secret</span>
      </motion.button>

      {/* Password Lock Gate (PIN: 2005) */}
      <AnimatePresence>
        {phase === 'lock' && (
          <CutePasswordLock
            title={SECRET_SURPRISE_COPY.lockTitle}
            subtitle={SECRET_SURPRISE_COPY.lockSubtitle}
            hintText={SECRET_SURPRISE_COPY.lockHint}
            expectedPin={SECRET_SURPRISE_PIN}
            asModal
            onUnlock={handleUnlockSecret}
            onClose={handleCloseAll}
            onTapSound={onTapSound}
            onSuccessSound={onUnlockSuccessSound}
            onErrorSound={onLockErrorSound}
          />
        )}
      </AnimatePresence>

      {/* Cute Multi-Stage Secret Surprise Opening & Unique Photo Reveal */}
      <AnimatePresence>
        {(phase === 'opening' || phase === 'revealed') && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseAll}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 135,
              background: 'rgba(72, 33, 88, 0.52)',
              backdropFilter: 'blur(9px)',
              WebkitBackdropFilter: 'blur(9px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px 14px',
              overflowY: 'auto',
            }}
          >
            <FireworksConfettiCanvas
              key={sparklePulse}
              active={phase === 'revealed' || phase === 'opening'}
              continuous={false}
              intensity={1.15}
            />

            {phase === 'opening' ? (
              /* Cute Locket Bloom Animation */
              <motion.div
                key="secret-bloom"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{
                  scale: [0.7, 1.15, 1.05],
                  rotate: [0, -8, 8, 0],
                  opacity: 1,
                }}
                exit={{ scale: 1.3, opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: 220,
                  height: 220,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, #ffffff 0%, #ffd9ea 55%, #e5ceff 100%)',
                  border: '3px solid #ffffff',
                  boxShadow: '0 0 60px rgba(255, 155, 195, 0.85)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  textAlign: 'center',
                  padding: 18,
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  <Heart size={54} color="#e25f95" fill="#ff85b3" />
                </motion.div>
                <span
                  className="font-hand"
                  style={{ fontSize: '1.55rem', color: '#7c2b6c', fontWeight: 700 }}
                >
                  Opening Secret... ✨
                </span>
              </motion.div>
            ) : (
              /* Revealed Unique Photo & Heartfelt Secret Keepsake Card */
              <motion.div
                key="secret-card"
                initial={{ opacity: 0, scale: 0.84, y: 28 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', stiffness: 195, damping: 18 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel"
                style={{
                  width: 'fit-content',
                  minWidth: 'min(300px, calc(100vw - 28px))',
                  maxWidth: 'min(540px, calc(100vw - 28px))',
                  maxHeight: 'calc(100dvh - 28px)',
                  overflowY: 'auto',
                  overflowX: 'hidden',
                  margin: 'auto',
                  padding: '24px 22px 24px',
                  textAlign: 'center',
                  position: 'relative',
                  background:
                    'linear-gradient(165deg, #ffffff 0%, #fff2f8 58%, #f6ebff 100%)',
                  border: '2.5px solid #ff9bc3',
                  boxShadow: '0 26px 68px rgba(214, 92, 152, 0.38)',
                }}
              >
                <FloatingButterfly
                  style={{ top: 14, left: 14 }}
                  size={34}
                  delay="-0.6s"
                />
                <FloatingButterfly
                  style={{ top: 16, right: 44 }}
                  size={30}
                  delay="-2.1s"
                  colorA="#FFE4A3"
                  colorB="#FF9BC3"
                />

                <button
                  type="button"
                  onClick={handleCloseAll}
                  aria-label="Exit secret screen"
                  title="Exit Secret Screen"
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
                    zIndex: 6,
                  }}
                >
                  <X size={17} />
                </button>

                <div className="glass-pill" style={{ marginBottom: 10 }}>
                  <Sparkles size={13} />
                  <span>{SECRET_SURPRISE_COPY.badge}</span>
                </div>

                <h3
                  className="font-display text-gradient-magic"
                  style={{
                    fontSize: 'clamp(1.35rem, 3vw, 1.85rem)',
                    fontWeight: 800,
                    marginBottom: 4,
                  }}
                >
                  {SECRET_SURPRISE_COPY.heading}
                </h3>

                <p
                  className="font-script"
                  style={{
                    fontSize: '1.38rem',
                    color: '#9e477c',
                    marginBottom: 14,
                  }}
                >
                  {SECRET_SURPRISE_COPY.subtitle}
                </p>

                {/* Unique Secret Photo Frame */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.15, type: 'spring', stiffness: 180, damping: 16 }}
                  style={{
                    position: 'relative',
                    width: 'fit-content',
                    maxWidth: '100%',
                    margin: '0 auto 16px',
                    background: '#ffffff',
                    padding: '10px 10px 14px',
                    borderRadius: 18,
                    border: '2px solid #ffc6dc',
                    boxShadow: '0 14px 32px rgba(226, 95, 149, 0.24)',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: -12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      padding: '2px 12px',
                      borderRadius: 999,
                      background: '#ff85b3',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      border: '2px solid #ffffff',
                      boxShadow: '0 4px 10px rgba(226, 95, 149, 0.3)',
                      whiteSpace: 'nowrap',
                      zIndex: 3,
                    }}
                  >
                    🎀 For Dhivya Only 🎀
                  </div>

                  <div
                    style={{
                      position: 'relative',
                      width: 'fit-content',
                      maxWidth: '100%',
                      borderRadius: 12,
                      overflow: 'hidden',
                      background:
                        'linear-gradient(135deg, #ffd6e6 0%, #eadcff 55%, #fff2cc 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 4,
                    }}
                  >
                    {!photoMissing ? (
                      <FramedPhoto
                        src={SECRET_SURPRISE_COPY.photoSrc}
                        alt="Ultra Secret Birthday Surprise"
                        rounded={10}
                        maxWidth="min(420px, calc(100vw - 84px))"
                        maxHeight="48dvh"
                        onError={() => setPhotoMissing(true)}
                      />
                    ) : (
                      <div style={{ width: 'min(290px, 72vw)', minHeight: 230, padding: 20, textAlign: 'center', display: 'grid', placeItems: 'center' }}>
                        <Heart
                          size={44}
                          color="#e25f95"
                          fill="#ff9bc3"
                          style={{ marginBottom: 10 }}
                        />
                        <p
                          className="font-display"
                          style={{
                            fontSize: '1.05rem',
                            color: '#7c2b6c',
                            fontWeight: 700,
                            marginBottom: 4,
                          }}
                        >
                          Unique Secret Photo Spot 💖
                        </p>
                        <p
                          style={{
                            fontSize: '0.78rem',
                            color: '#725082',
                            fontWeight: 600,
                          }}
                        >
                          Place your special secret photo at{' '}
                          <code style={{ color: '#c94682' }}>
                            public/images/secret-surprise.jpg
                          </code>
                        </p>
                      </div>
                    )}

                    {/* Cute Downloading Ribbon Animation Overlay */}
                    <AnimatePresence>
                      {downloadState === 'downloading' && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'rgba(255, 244, 250, 0.9)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 12,
                            padding: 20,
                          }}
                        >
                          <motion.div
                            animate={{ y: [0, -10, 0], scale: [1, 1.15, 1] }}
                            transition={{ duration: 0.55, repeat: Infinity }}
                            style={{
                              width: 54,
                              height: 54,
                              borderRadius: '50%',
                              background: 'linear-gradient(135deg, #ff85b3, #c6a7f7)',
                              display: 'grid',
                              placeItems: 'center',
                              color: '#ffffff',
                              boxShadow: '0 8px 20px rgba(226, 95, 149, 0.35)',
                            }}
                          >
                            <Download size={24} />
                          </motion.div>

                          <p
                            className="font-hand"
                            style={{ fontSize: '1.42rem', color: '#8f3b74', fontWeight: 700 }}
                          >
                            Wrapping with pink ribbons... 🎀
                          </p>

                          <div
                            style={{
                              width: '80%',
                              height: 8,
                              borderRadius: 999,
                              background: '#ffe0ee',
                              overflow: 'hidden',
                            }}
                          >
                            <motion.div
                              initial={{ width: '0%' }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 1, ease: 'easeInOut' }}
                              style={{
                                height: '100%',
                                borderRadius: 999,
                                background:
                                  'linear-gradient(90deg, #ff85b3, #c6a7f7, #f5c96b)',
                              }}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <p
                    className="font-hand"
                    style={{
                      fontSize: '1.35rem',
                      color: '#b03472',
                      fontWeight: 700,
                      marginTop: 10,
                    }}
                  >
                    {SECRET_SURPRISE_COPY.footerTag}
                  </p>
                </motion.div>

                {/* Emotional Secret Message */}
                <div
                  className="letter-tanglish-callout"
                  style={{ textAlign: 'left', marginBottom: 18 }}
                >
                  <p
                    style={{
                      fontSize: '0.93rem',
                      color: '#482158',
                      fontWeight: 700,
                      lineHeight: 1.55,
                    }}
                  >
                    {SECRET_SURPRISE_COPY.message}
                  </p>
                </div>

                {/* Action Buttons: Cute Photo Download, Sparkles & Clear Exit */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: 10,
                  }}
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleDownloadPhoto}
                    disabled={downloadState === 'downloading'}
                    className="magic-btn magic-btn-gold"
                    style={{ padding: '12px 20px', fontSize: '0.82rem' }}
                  >
                    {downloadState === 'saved' ? (
                      <>
                        <Check size={16} />
                        <span>Saved To Device! 💖</span>
                      </>
                    ) : downloadState === 'downloading' ? (
                      <>
                        <Download size={16} />
                        <span>Saving Photo... 🎀</span>
                      </>
                    ) : (
                      <>
                        <Download size={16} />
                        <span>Download Secret Photo 💌</span>
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      onGiftOpenSound?.();
                      setSparklePulse((p) => p + 1);
                    }}
                    className="magic-btn"
                    style={{ padding: '12px 20px', fontSize: '0.82rem' }}
                  >
                    <Heart size={15} fill="#ffffff" />
                    <span>Extra Sparkles ✨</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleCloseAll}
                    className="magic-btn magic-btn-ghost"
                    style={{ padding: '12px 20px', fontSize: '0.82rem' }}
                  >
                    <LogOut size={15} />
                    <span>Exit Secret Screen</span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
