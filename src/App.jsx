import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Sparkles, Lock, ArrowLeft, Heart } from 'lucide-react';

import ParticleBackground, { GlobalBalloons } from './components/ParticleBackground';
import WelcomeScreen from './components/WelcomeScreen';
import Navbar from './components/Navbar';
import BirthdayHero from './components/BirthdayHero';
import MagicalCake from './components/MagicalCake';
import FriendshipTimeline from './components/FriendshipTimeline';
import MemoryGallery, { SlideCornerPhotos } from './components/MemoryGallery';
import FriendshipQuiz from './components/FriendshipQuiz';
import SecretLetter from './components/SecretLetter';
import MysteryGift from './components/MysteryGift';
import GrandFinale from './components/GrandFinale';
import MusicPlayer from './components/MusicPlayer';
import CutePasswordLock from './components/CutePasswordLock';
import SecretSurprise from './components/SecretSurprise';
import { SLIDE_GATES } from './data/birthdayMessages';
import { useSound } from './hooks/useSound';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [enteredWorld, setEnteredWorld] = useState(false);
  const [warpBoost, setWarpBoost] = useState(false);

  // Slide-by-slide progression state (0..7)
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [unlockedMaxIndex, setUnlockedMaxIndex] = useState(0);
  const [pendingSlideIndex, setPendingSlideIndex] = useState(null);

  const sound = useSound();

  // Brief cute pastel loading screen with Dhivya's name
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handlePortalStart = () => {
    setWarpBoost(true);
    sound.playPortalSound();
    if (!sound.isMuted) {
      sound.startMusic();
    }
  };

  const handleEnterWorld = () => {
    setWarpBoost(false);
    setEnteredWorld(true);
    setCurrentSlideIndex(0);
    setUnlockedMaxIndex(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Navigate to a slide: if already unlocked, jump right away; otherwise open CutePasswordLock!
  const requestSlideNavigation = (targetIndex) => {
    if (targetIndex < 0 || targetIndex >= SLIDE_GATES.length) return;
    if (targetIndex <= unlockedMaxIndex) {
      setCurrentSlideIndex(targetIndex);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setPendingSlideIndex(targetIndex);
    }
  };

  const handleNextSlideClick = () => {
    const nextIdx = currentSlideIndex + 1;
    if (nextIdx < SLIDE_GATES.length) {
      requestSlideNavigation(nextIdx);
    }
  };

  const handleUnlockPendingSlide = () => {
    if (pendingSlideIndex === null) return;
    const target = pendingSlideIndex;
    setPendingSlideIndex(null);
    setUnlockedMaxIndex((prev) => Math.max(prev, target));
    setCurrentSlideIndex(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 1. Replay the magical journey from Slide 1 (Birthday Celebration) with all slides unlocked!
  const handleReplayJourney = () => {
    sound.playReplayJourneySound();
    sound.playCelebrationSound();
    setCurrentSlideIndex(0);
    // Keep all slides unlocked so Dhivya can freely relive every slide without password interruptions
    setUnlockedMaxIndex(SLIDE_GATES.length - 1);
    setPendingSlideIndex(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 120);
  };

  // 2. Return to the cute ribbon-wrapped Welcome Invitation Card
  const handleReturnToWelcome = () => {
    sound.playPortalSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setEnteredWorld(false);
      setCurrentSlideIndex(0);
      setUnlockedMaxIndex(0);
      setPendingSlideIndex(null);
      window.scrollTo(0, 0);
    }, 250);
  };

  // 3. Replay with password locks reset (Slide 1 active, Slides 2-8 locked with 0812 PIN)
  const handleResetLocksAndReplay = () => {
    sound.playLockClickSound();
    sound.playWishSparkleSound();
    setCurrentSlideIndex(0);
    setUnlockedMaxIndex(0);
    setPendingSlideIndex(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 120);
  };

  const currentGate = SLIDE_GATES[currentSlideIndex];
  const pendingGate =
    pendingSlideIndex !== null
      ? SLIDE_GATES[Math.max(0, pendingSlideIndex - 1)]
      : null;

  const renderCurrentSlide = () => {
    switch (currentSlideIndex) {
      case 0:
        return (
          <BirthdayHero
            onStartCelebration={() => {
              sound.playCelebrationSound();
              requestSlideNavigation(1);
            }}
            onSendHugSound={sound.playHugSound}
            onCelebrationSound={sound.playCelebrationSound}
            onTapSound={sound.playLockClickSound}
          />
        );
      case 1:
        return (
          <MagicalCake
            onCandleLightSound={sound.playCandleLightSound}
            onWishSparkleSound={sound.playWishSparkleSound}
            onBlowOutSound={sound.playBlowOutSound}
            onCelebrationSound={sound.playCelebrationSound}
            onLetterOpenSound={sound.playLetterOpenSound}
            onTapSound={sound.playLockClickSound}
          />
        );
      case 2:
        return <FriendshipTimeline />;
      case 3:
        return (
          <MemoryGallery
            onPhotoTapSound={sound.playCameraSnapSound}
            onClosePhotoSound={sound.playLockClickSound}
          />
        );
      case 4:
        return (
          <FriendshipQuiz
            onQuizAnswerSound={sound.playQuizSound}
            onQuizCompleteSound={sound.playCelebrationSound}
          />
        );
      case 5:
        return (
          <SecretLetter
            onSealBreakSound={sound.playEnvelopeSealSound}
            onOpenLetterSound={sound.playLetterOpenSound}
            onCloseLetterSound={sound.playLockClickSound}
          />
        );
      case 6:
        return (
          <MysteryGift
            onGiftShakeSound={sound.playGiftShakeSound}
            onRibbonUntieSound={sound.playRibbonUntieSound}
            onGiftOpenSound={sound.playGiftOpenSound}
            onTeddyPopSound={sound.playTeddyPopSound}
            onLetterOpenSound={sound.playLetterOpenSound}
            onCelebrationSound={sound.playCelebrationSound}
            onWishSparkleSound={sound.playWishSparkleSound}
            onTapSound={sound.playLockClickSound}
            onUnlockSuccessSound={sound.playUnlockSuccessSound}
            onLockErrorSound={sound.playLockErrorSound}
          />
        );
      case 7:
        return (
          <GrandFinale
            onReplay={handleReplayJourney}
            onReturnToWelcome={handleReturnToWelcome}
            onResetLocksAndReplay={handleResetLocksAndReplay}
            onEnterFinaleSound={sound.playCelebrationSound}
            onTapSound={sound.playLockClickSound}
            onCheckSound={sound.playCheckmarkSound}
            onSlideChangeSound={sound.playSlideshowSlideSound}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ position: 'relative', minHeight: '100vh' }}>
        {/* Persistent Pastel Petals, Site-Wide Balloons & Cute Sparkle Cursor */}
        <ParticleBackground warpBoost={warpBoost} />
        <GlobalBalloons />

        {/* Loading Screen with Dhivya's Name */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              key="loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="universe-loader"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="loader-crest"
              >
                <Sparkles size={38} color="#e25f95" />
              </motion.div>

              <div>
                <h1
                  className="font-display text-gradient-magic"
                  style={{ fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', marginBottom: 6 }}
                >
                  DHIVYA’S MAGICAL UNIVERSE
                </h1>
                <p
                  className="font-script"
                  style={{ fontSize: '1.55rem', color: '#8f3b74' }}
                >
                  Preparing ribbons, wishes & sweet birthday magic... 🎀
                </p>
              </div>

              <div className="loader-bar-track">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.35, ease: 'easeInOut' }}
                  className="loader-bar-fill"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Screen 1 vs Slide-by-Slide Birthday Adventure */}
        {!isLoading && (
          <AnimatePresence mode="wait">
            {!enteredWorld ? (
              <WelcomeScreen
                key="welcome"
                onPortalStart={handlePortalStart}
                onEnter={handleEnterWorld}
                isMuted={sound.isMuted}
                onToggleMute={sound.toggleMute}
                onUnlockAudio={sound.unlockAudio}
                onWelcomeChimeSound={sound.playWelcomeChimeSound}
                onRibbonUntieSound={sound.playRibbonUntieSound}
                onCurtainOpenSound={sound.playOpeningCurtainSound}
                onTapSound={sound.playLockClickSound}
              />
            ) : (
              <motion.div
                key="universe-main"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              >
                <Navbar
                  currentSlideIndex={currentSlideIndex}
                  unlockedMaxIndex={unlockedMaxIndex}
                  onSelectSlide={requestSlideNavigation}
                  onNavTapSound={sound.playLockClickSound}
                />

                {/* Single Active Slide with Smooth Animated Transition */}
                <main style={{ paddingBottom: 82 }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlideIndex}
                      initial={{ opacity: 0, y: 24, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.98 }}
                      transition={{
                        type: 'spring',
                        stiffness: 185,
                        damping: 22,
                      }}
                      style={{ position: 'relative' }}
                    >
                      <SlideCornerPhotos
                        slideIndex={currentSlideIndex}
                        onPhotoTapSound={sound.playCameraSnapSound}
                        onClosePhotoSound={sound.playLockClickSound}
                      />
                      {renderCurrentSlide()}
                    </motion.div>
                  </AnimatePresence>

                  {/* Funny Cute Next-Slide Gate Bar */}
                  {currentSlideIndex < SLIDE_GATES.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      style={{
                        maxWidth: 760,
                        margin: '0 auto',
                        padding: '0 20px 24px',
                      }}
                    >
                      <div
                        className="glass-panel"
                        style={{
                          padding: '20px 24px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 16,
                          flexWrap: 'wrap',
                          border: '2px dashed #ffb8d2',
                          background:
                            'linear-gradient(135deg, #ffffff 0%, #fff0f7 60%, #f6ebff 100%)',
                        }}
                      >
                        {currentSlideIndex > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              sound.playLockClickSound();
                              requestSlideNavigation(currentSlideIndex - 1);
                            }}
                            className="magic-btn magic-btn-ghost"
                            style={{ padding: '11px 18px', fontSize: '0.8rem' }}
                          >
                            <ArrowLeft size={15} />
                            <span>Previous</span>
                          </button>
                        )}

                        <div
                          style={{
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent:
                              currentSlideIndex > 0 ? 'flex-end' : 'center',
                            gap: 12,
                            flexWrap: 'wrap',
                          }}
                        >
                          <span
                            className="font-hand"
                            style={{
                              fontSize: '1.35rem',
                              color: '#9e477c',
                              fontWeight: 700,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                            }}
                          >
                            <Heart size={15} color="#e25f95" fill="#ff9bc3" />
                            Done with Slide {currentSlideIndex + 1}?
                          </span>

                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.04, y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => {
                              sound.playLockClickSound();
                              handleNextSlideClick();
                            }}
                            className="magic-btn magic-btn-gold"
                            style={{
                              padding: '13px 24px',
                              fontSize: '0.86rem',
                            }}
                          >
                            {currentSlideIndex + 1 > unlockedMaxIndex && (
                              <Lock size={15} />
                            )}
                            <span>{currentGate.nextBtnText}</span>
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </main>

                {/* Cute Heart-Padlock Password Gate Modal before entering next slide */}
                <AnimatePresence>
                  {pendingSlideIndex !== null && pendingGate && (
                    <CutePasswordLock
                      title={pendingGate.nextHintTitle}
                      subtitle={pendingGate.nextTease}
                      asModal
                      onUnlock={handleUnlockPendingSlide}
                      onClose={() => setPendingSlideIndex(null)}
                      onTapSound={sound.playLockClickSound}
                      onSuccessSound={sound.playUnlockSuccessSound}
                      onErrorSound={sound.playLockErrorSound}
                    />
                  )}
                </AnimatePresence>

                <MusicPlayer
                  isPlaying={sound.isPlaying}
                  isMuted={sound.isMuted}
                  volume={sound.volume}
                  onTogglePlay={sound.togglePlay}
                  onToggleMute={sound.toggleMute}
                  onVolumeChange={sound.setVolume}
                />

                <SecretSurprise
                  onTapSound={sound.playLockClickSound}
                  onUnlockSuccessSound={sound.playUnlockSuccessSound}
                  onLockErrorSound={sound.playLockErrorSound}
                  onGiftOpenSound={sound.playGiftOpenSound}
                  onRevealSound={sound.playCelebrationSound}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </MotionConfig>
  );
}
