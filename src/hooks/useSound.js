import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Sound & Music Engine for Dhivya's Magical Universe.
 * - Supports optional user-provided audio files in /public/music/ and /public/sounds/.
 * - Gracefully falls back to lush synthesized Web Audio API chimes, music-box loops,
 *   and celebratory fanfares when custom audio files are not present.
 * - Never autoplays before explicit user interaction.
 */
export function useSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.55);

  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const bgLoopTimerRef = useRef(null);
  const bgAudioRef = useRef(null);
  const customBgAvailableRef = useRef(false);
  const volumeRef = useRef(0.55);
  const isMutedRef = useRef(false);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    volumeRef.current = volume;
    isMutedRef.current = isMuted;
    if (masterGainRef.current && audioCtxRef.current) {
      const targetGain = isMuted ? 0 : volume;
      masterGainRef.current.gain.setTargetAtTime(
        targetGain,
        audioCtxRef.current.currentTime,
        0.05
      );
    }
    if (bgAudioRef.current) {
      bgAudioRef.current.volume = isMuted ? 0 : volume * 0.65;
    }
  }, [volume, isMuted]);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = isMutedRef.current ? 0 : volumeRef.current;
      master.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  // Probe optional custom bg-music.mp3 only once on mount
  useEffect(() => {
    let cancelled = false;
    fetch('/music/bg-music.mp3', { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const type = res.headers.get('content-type') || '';
        if (res.ok && type.includes('audio')) {
          customBgAvailableRef.current = true;
          const audio = new Audio('/music/bg-music.mp3');
          audio.loop = true;
          audio.volume = volumeRef.current * 0.65;
          bgAudioRef.current = audio;
        }
      })
      .catch(() => {
        customBgAvailableRef.current = false;
      });

    return () => {
      cancelled = true;
      if (bgLoopTimerRef.current) clearInterval(bgLoopTimerRef.current);
      if (bgAudioRef.current) {
        bgAudioRef.current.pause();
        bgAudioRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playNote = useCallback(
    (freq, startTimeOffset = 0, duration = 0.6, type = 'sine', gainAmount = 0.14) => {
      const ctx = ensureContext();
      if (!ctx || !masterGainRef.current || isMutedRef.current) return;

      const start = ctx.currentTime + startTimeOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(gainAmount, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(masterGainRef.current);

      osc.start(start);
      osc.stop(start + duration + 0.05);
    },
    [ensureContext]
  );

  // Shared helper for crisp cute multi-note chimes without duplicating oscillator loops
  const playChimeSequence = useCallback(
    (notes, stepDelay = 0.06, duration = 0.5, type = 'sine', gainAmount = 0.09) => {
      notes.forEach((freq, idx) => {
        playNote(freq, idx * stepDelay, duration, type, gainAmount);
      });
    },
    [playNote]
  );

  const unlockAudio = useCallback(() => {
    const ctx = ensureContext();
    return Boolean(ctx && ctx.state !== 'suspended');
  }, [ensureContext]);

  // Try optional custom SFX file, otherwise execute Web Audio synth fallback
  const tryCustomOrSynth = useCallback((filePath, synthFn) => {
    if (isMutedRef.current) return;
    fetch(filePath, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (res.ok && type.includes('audio')) {
          const sfx = new Audio(filePath);
          sfx.volume = Math.min(1, volumeRef.current);
          sfx.play().catch(() => synthFn());
        } else {
          synthFn();
        }
      })
      .catch(() => synthFn());
  }, []);

  // Gentle dreamy music-box arpeggio loop (Synthesized fallback)
  const startSynthBgLoop = useCallback(() => {
    if (bgLoopTimerRef.current) clearInterval(bgLoopTimerRef.current);

    // Dreamy Lydian/Major fantasy chord sequence (Fmaj7 - G6 - Em7 - Am9)
    const sequence = [
      [349.23, 440.0, 523.25, 659.25],
      [392.0, 493.88, 587.33, 659.25],
      [329.63, 392.0, 493.88, 587.33],
      [220.0, 329.63, 440.0, 523.25],
    ];
    let step = 0;

    const triggerMeasure = () => {
      if (!isPlayingRef.current || isMutedRef.current) return;
      const chord = sequence[step % sequence.length];
      chord.forEach((freq, idx) => {
        playNote(freq, idx * 0.42, 1.5, 'sine', 0.055);
        if (idx === 2) {
          playNote(freq * 2, idx * 0.42 + 0.2, 0.9, 'triangle', 0.025);
        }
      });
      step += 1;
    };

    triggerMeasure();
    bgLoopTimerRef.current = setInterval(triggerMeasure, 2400);
  }, [playNote]);

  const startMusic = useCallback(() => {
    ensureContext();
    isPlayingRef.current = true;
    setIsPlaying(true);

    if (customBgAvailableRef.current && bgAudioRef.current) {
      bgAudioRef.current.play().catch(() => startSynthBgLoop());
    } else {
      startSynthBgLoop();
    }
  }, [ensureContext, startSynthBgLoop]);

  const stopMusic = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    if (bgLoopTimerRef.current) {
      clearInterval(bgLoopTimerRef.current);
      bgLoopTimerRef.current = null;
    }
    if (bgAudioRef.current) {
      bgAudioRef.current.pause();
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlayingRef.current) {
      stopMusic();
    } else {
      startMusic();
    }
  }, [startMusic, stopMusic]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setVolume = useCallback((val) => {
    const clamped = Math.max(0, Math.min(1, Number(val)));
    setVolumeState(clamped);
    if (clamped > 0 && isMutedRef.current) {
      setIsMuted(false);
    }
  }, []);

  // Portal transition shimmer
  const playPortalSound = useCallback(() => {
    tryCustomOrSynth('/sounds/portal.mp3', () => {
      const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        playNote(n, i * 0.08, 1.1, 'sine', 0.1);
        playNote(n * 1.5, i * 0.08 + 0.03, 0.7, 'triangle', 0.04);
      });
    });
  }, [playNote, tryCustomOrSynth]);

  // Candle ignition chime
  const playCandleLightSound = useCallback(
    (index = 0) => {
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      const freq = scale[index % scale.length];
      tryCustomOrSynth('/sounds/candle.mp3', () => {
        playNote(freq, 0, 0.55, 'sine', 0.11);
        playNote(freq * 2, 0.04, 0.4, 'triangle', 0.05);
      });
    },
    [playNote, tryCustomOrSynth]
  );

  // Make-a-wish sparkle cascade
  const playWishSparkleSound = useCallback(() => {
    const sparkle = [659.25, 783.99, 987.77, 1174.66, 1318.51, 1567.98];
    sparkle.forEach((freq, i) => {
      playNote(freq, i * 0.065, 0.65, 'sine', 0.09);
    });
  }, [playNote]);

  // Soft wind whoosh when blowing candles
  const playBlowOutSound = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx || !masterGainRef.current || isMutedRef.current) return;

    const bufferSize = ctx.sampleRate * 0.65;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(650, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.6);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.62);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(masterGainRef.current);

    noise.start();
    noise.stop(ctx.currentTime + 0.65);
  }, [ensureContext]);

  // Celebration fanfare + sparkle pops
  const playCelebrationSound = useCallback(() => {
    tryCustomOrSynth('/sounds/celebration.mp3', () => {
      const fanfare = [
        [523.25, 0],
        [659.25, 0.12],
        [783.99, 0.24],
        [1046.5, 0.38],
        [783.99, 0.56],
        [1046.5, 0.72],
        [1318.51, 0.9],
      ];
      fanfare.forEach(([freq, offset]) => {
        playNote(freq, offset, 0.75, 'triangle', 0.12);
        playNote(freq * 0.5, offset, 0.75, 'sine', 0.08);
      });
    });
  }, [playNote, tryCustomOrSynth]);

  // Gift opening magical crescendo
  const playGiftOpenSound = useCallback(() => {
    tryCustomOrSynth('/sounds/gift.mp3', () => {
      const arpeggio = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66, 1567.98];
      arpeggio.forEach((f, idx) => {
        playNote(f, idx * 0.09, 0.9, 'sine', 0.1);
      });
    });
  }, [playNote, tryCustomOrSynth]);

  // Quiz feedback sound
  const playQuizSound = useCallback(
    (isCorrect) => {
      if (isCorrect) {
        playNote(587.33, 0, 0.25, 'sine', 0.11);
        playNote(880.0, 0.1, 0.45, 'triangle', 0.12);
      } else {
        playNote(329.63, 0, 0.2, 'triangle', 0.09);
        playNote(277.18, 0.12, 0.35, 'triangle', 0.08);
      }
    },
    [playNote]
  );

  // Cute keypad tap pop
  const playLockClickSound = useCallback(() => {
    playNote(680, 0, 0.09, 'sine', 0.08);
  }, [playNote]);

  // Cute heart-lock unlock chime
  const playUnlockSuccessSound = useCallback(() => {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      playNote(freq, idx * 0.07, 0.42, 'sine', 0.1);
    });
  }, [playNote]);

  // Funny wrong PIN boop
  const playLockErrorSound = useCallback(() => {
    playNote(310, 0, 0.14, 'triangle', 0.09);
    playNote(235, 0.11, 0.22, 'triangle', 0.09);
  }, [playNote]);

  // Magical Replay Journey crescendo chime + fanfare
  const playReplayJourneySound = useCallback(() => {
    tryCustomOrSynth('/sounds/replay.mp3', () => {
      const arpeggio = [440.0, 554.37, 659.25, 880.0, 1108.73, 1318.51, 1760.0];
      arpeggio.forEach((freq, i) => {
        playNote(freq, i * 0.055, 0.7, 'sine', 0.1);
        playNote(freq * 1.5, i * 0.055 + 0.02, 0.45, 'triangle', 0.04);
      });
      [880.0, 1108.73, 1318.51, 1760.0].forEach((freq) => {
        playNote(freq, 0.42, 1.1, 'sine', 0.08);
      });
    });
  }, [playNote, tryCustomOrSynth]);

  // Sweet gentle heart hug chime
  const playHugSound = useCallback(() => {
    playNote(587.33, 0, 0.2, 'sine', 0.12);
    playNote(880.0, 0.07, 0.32, 'triangle', 0.1);
    playNote(1174.66, 0.14, 0.38, 'sine', 0.08);
  }, [playNote]);

  // Crisp happy checkmark chime
  const playCheckmarkSound = useCallback(() => {
    playNote(659.25, 0, 0.16, 'sine', 0.11);
    playNote(987.77, 0.08, 0.36, 'sine', 0.12);
  }, [playNote]);

  // Cute Polaroid camera click & sparkle chime
  const playCameraSnapSound = useCallback(() => {
    playNote(1046.5, 0, 0.08, 'sine', 0.1);
    playNote(1318.51, 0.04, 0.22, 'triangle', 0.08);
  }, [playNote]);

  // Soft music-box shimmer when the Grand Finale photo slideshow transitions
  const playSlideshowSlideSound = useCallback(
    (index = 0) => {
      const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      const base = notes[Math.abs(index) % notes.length];
      playNote(base, 0, 0.48, 'sine', 0.075);
      playNote(base * 1.25, 0.06, 0.52, 'sine', 0.065);
      playNote(base * 1.5, 0.12, 0.6, 'triangle', 0.045);
    },
    [playNote]
  );

  // Cute fairy bell sparkle for the starting page
  const playWelcomeChimeSound = useCallback(() => {
    playChimeSequence([659.25, 783.99, 987.77, 1318.51], 0.055, 0.55, 'sine', 0.085);
    playChimeSequence([987.77, 1318.51, 1567.98], 0.09, 0.42, 'triangle', 0.04);
  }, [playChimeSequence]);

  // Silky upward twinkle when untying a satin ribbon bow
  const playRibbonUntieSound = useCallback(() => {
    playChimeSequence([587.33, 739.99, 880.0, 1174.66, 1479.98], 0.045, 0.42, 'sine', 0.085);
  }, [playChimeSequence]);

  // Dreamy cloud-parting sweep when entering Dhivya's world
  const playOpeningCurtainSound = useCallback(() => {
    playChimeSequence([523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98], 0.06, 0.72, 'sine', 0.09);
    playNote(1046.5, 0.3, 0.85, 'triangle', 0.05);
  }, [playChimeSequence, playNote]);

  // Excited playful triple bounce when the gift box shakes
  const playGiftShakeSound = useCallback(() => {
    playChimeSequence([392.0, 493.88, 587.33, 783.99], 0.11, 0.18, 'triangle', 0.09);
  }, [playChimeSequence]);

  // Adorable bouncy surprise pop when Teddy jumps out
  const playTeddyPopSound = useCallback(() => {
    playChimeSequence([523.25, 783.99, 1046.5, 1318.51], 0.05, 0.48, 'sine', 0.1);
    playNote(1567.98, 0.18, 0.55, 'triangle', 0.055);
  }, [playChimeSequence, playNote]);

  // Crisp wax-seal break & envelope flap lift sound
  const playEnvelopeSealSound = useCallback(() => {
    playNote(440.0, 0, 0.14, 'triangle', 0.09);
    playChimeSequence([659.25, 880.0, 1174.66], 0.055, 0.38, 'sine', 0.085);
  }, [playChimeSequence, playNote]);

  // Warm heartfelt chime when a birthday letter unfolds
  const playLetterOpenSound = useCallback(() => {
    tryCustomOrSynth('/sounds/letter.mp3', () => {
      playChimeSequence([523.25, 659.25, 783.99, 987.77, 1318.51], 0.075, 0.8, 'sine', 0.095);
      playNote(783.99, 0.25, 0.9, 'triangle', 0.045);
    });
  }, [playChimeSequence, playNote, tryCustomOrSynth]);

  return {
    isPlaying,
    isMuted,
    volume,
    togglePlay,
    toggleMute,
    setVolume,
    startMusic,
    stopMusic,
    unlockAudio,
    playPortalSound,
    playCandleLightSound,
    playWishSparkleSound,
    playBlowOutSound,
    playCelebrationSound,
    playGiftOpenSound,
    playQuizSound,
    playLockClickSound,
    playUnlockSuccessSound,
    playLockErrorSound,
    playReplayJourneySound,
    playHugSound,
    playCheckmarkSound,
    playCameraSnapSound,
    playSlideshowSlideSound,
    playWelcomeChimeSound,
    playRibbonUntieSound,
    playOpeningCurtainSound,
    playGiftShakeSound,
    playTeddyPopSound,
    playEnvelopeSealSound,
    playLetterOpenSound,
  };
}
