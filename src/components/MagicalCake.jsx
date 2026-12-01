import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Sparkles as SparklesIcon,
  Mic,
  Wind,
  RotateCcw,
  Heart,
  Star,
  Flame,
  Mail,
  MailOpen,
} from 'lucide-react';
import { Candle3D, CssCakeFallback } from './CandleAnimation';
import { FireworksConfettiCanvas } from './ParticleBackground';
import {
  BIRTHDAY_FORTUNE_NOTES,
  CAKE_SURPRISE_WISH,
} from '../data/birthdayMessages';

const TOTAL_CANDLES = 5;

function checkWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Detailed 3D Strawberry with glossy body & leaf crown.
 */
function Strawberry3D({ position = [0, 0, 0], scale = 1, tilt = 0 }) {
  return (
    <group position={position} scale={scale} rotation={[tilt, 0, 0]}>
      <mesh position={[0, 0.065, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.075, 0.14, 14]} />
        <meshStandardMaterial color="#e6396b" roughness={0.28} metalness={0.05} />
      </mesh>
      <mesh position={[0, 0.125, 0]}>
        <sphereGeometry args={[0.068, 12, 12]} />
        <meshStandardMaterial color="#e6396b" roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.155, 0]}>
        <cylinderGeometry args={[0.058, 0.015, 0.028, 6]} />
        <meshStandardMaterial color="#58b368" roughness={0.45} />
      </mesh>
    </group>
  );
}

/**
 * Piped cream swirl rosette & golden decorative star.
 */
function CreamRosette({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.025, 0]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color="#fff9fc" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.07, 0]}>
        <coneGeometry args={[0.036, 0.055, 12]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} />
      </mesh>
    </group>
  );
}

function MiniGoldStar({ position = [0, 0, 0], scale = 1 }) {
  return (
    <mesh position={position} scale={scale} rotation={[0, 0, Math.PI / 4]}>
      <octahedronGeometry args={[0.055, 0]} />
      <meshStandardMaterial
        color="#FFE4A3"
        emissive="#ffcf70"
        emissiveIntensity={0.5}
        metalness={0.78}
        roughness={0.2}
      />
    </mesh>
  );
}

/**
 * Artisan 3-Tier Pastel Pink & Lavender 3D Cake with pedestal stand,
 * cream pearl piping, frosting drips, strawberries, rosettes, and 5 glowing candles.
 */
function Cake3DScene({ litCandles, blownOut, wishActive, dimmed }) {
  const cakeGroupRef = useRef(null);
  const ringRef = useRef(null);
  const wishOrbitRef = useRef(null);

  const candlePositions = useMemo(
    () => [
      { pos: [-0.36, 1.43, 0.14], color: '#FFE4A3' },
      { pos: [-0.2, 1.43, -0.32], color: '#F4BBD5' },
      { pos: [0, 1.43, 0.02], color: '#FFFFFF' },
      { pos: [0.2, 1.43, -0.32], color: '#C6A7F7' },
      { pos: [0.36, 1.43, 0.14], color: '#F8DCEB' },
    ],
    []
  );

  // Piped cream pearl borders around each tier
  const tier1Pearls = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 22; i += 1) {
      const a = (i / 22) * Math.PI * 2;
      arr.push([Math.cos(a) * 1.18, 0.1, Math.sin(a) * 1.18]);
    }
    return arr;
  }, []);

  const tier2Pearls = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 16; i += 1) {
      const a = (i / 16) * Math.PI * 2;
      arr.push([Math.cos(a) * 0.9, 0.59, Math.sin(a) * 0.9]);
    }
    return arr;
  }, []);

  const tier3Pearls = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      arr.push([Math.cos(a) * 0.62, 1.04, Math.sin(a) * 0.62]);
    }
    return arr;
  }, []);

  // Scalloped cream drips hanging down the sides of Tier 1 & Tier 2
  const creamDrips = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 14; i += 1) {
      const a = (i / 14) * Math.PI * 2;
      const len = 0.09 + (i % 3) * 0.045;
      arr.push({ pos: [Math.cos(a) * 1.15, 0.53 - len * 0.5, Math.sin(a) * 1.15], len });
    }
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2 + 0.2;
      const len = 0.08 + (i % 2) * 0.045;
      arr.push({ pos: [Math.cos(a) * 0.87, 0.98 - len * 0.5, Math.sin(a) * 0.87], len });
    }
    return arr;
  }, []);

  const strawberries = useMemo(() => {
    const items = [];
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      items.push([Math.cos(a) * 0.97, 0.57, Math.sin(a) * 0.97]);
    }
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      items.push([Math.cos(a) * 0.69, 1.03, Math.sin(a) * 0.69]);
    }
    return items;
  }, []);

  const rosettes = useMemo(() => {
    const items = [];
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      items.push([Math.cos(a) * 0.69, 1.02, Math.sin(a) * 0.69]);
    }
    return items;
  }, []);

  const stars = useMemo(() => {
    const items = [];
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2;
      items.push([Math.cos(a) * 1.17, 0.31, Math.sin(a) * 1.17]);
    }
    return items;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (cakeGroupRef.current) {
      cakeGroupRef.current.position.y = -0.52 + Math.sin(t * 1.2) * 0.025;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.32;
    }
    if (wishOrbitRef.current) {
      wishOrbitRef.current.rotation.y = t * 1.1;
    }
  });

  return (
    <>
      <ambientLight intensity={dimmed ? 0.22 : 0.72} color="#f8dceb" />
      <directionalLight
        position={[3, 5, 4]}
        intensity={dimmed ? 0.3 : 1.1}
        color="#fff6e9"
      />
      <pointLight
        position={[-3, 2.5, -2]}
        intensity={dimmed ? 0.25 : 0.8}
        color="#C6A7F7"
      />

      <group ref={cakeGroupRef}>
        {/* Luminous Magical Halo Ring under Stand */}
        <mesh ref={ringRef} position={[0, -0.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.68, 0.026, 12, 48]} />
          <meshBasicMaterial color="#FFE4A3" transparent opacity={dimmed ? 0.22 : 0.62} />
        </mesh>

        {/* Ornate Pedestal Cake Stand */}
        <mesh position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.52, 0.72, 0.1, 32]} />
          <meshStandardMaterial color="#FFE4A3" metalness={0.68} roughness={0.22} />
        </mesh>
        <mesh position={[0, -0.14, 0]}>
          <cylinderGeometry args={[0.18, 0.24, 0.22, 24]} />
          <meshStandardMaterial color="#FFE4A3" metalness={0.68} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1.44, 1.38, 0.09, 36]} />
          <meshStandardMaterial color="#FFE4A3" metalness={0.65} roughness={0.22} />
        </mesh>

        {/* Tier 1 (Bottom - Pastel Pink) */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[1.14, 1.17, 0.5, 36]} />
          <meshStandardMaterial color="#F4BBD5" roughness={0.42} />
        </mesh>
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[1.16, 1.16, 0.06, 36]} />
          <meshStandardMaterial color="#fff9fb" roughness={0.32} />
        </mesh>

        {/* Tier 2 (Middle - Lavender) */}
        <mesh position={[0, 0.78, 0]}>
          <cylinderGeometry args={[0.85, 0.88, 0.42, 36]} />
          <meshStandardMaterial color="#C6A7F7" roughness={0.38} />
        </mesh>
        <mesh position={[0, 1.0, 0]}>
          <cylinderGeometry args={[0.87, 0.87, 0.055, 36]} />
          <meshStandardMaterial color="#fff9fb" roughness={0.32} />
        </mesh>

        {/* Tier 3 (Top - Soft Rose Pink) */}
        <mesh position={[0, 1.21, 0]}>
          <cylinderGeometry args={[0.58, 0.61, 0.38, 36]} />
          <meshStandardMaterial color="#F8DCEB" roughness={0.36} />
        </mesh>
        <mesh position={[0, 1.41, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.055, 36]} />
          <meshStandardMaterial color="#ffffff" roughness={0.28} />
        </mesh>

        {/* Piped Cream Pearls */}
        {tier1Pearls.map((pos, i) => (
          <mesh key={`p1-${i}`} position={pos}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshStandardMaterial color="#fff9fc" roughness={0.3} />
          </mesh>
        ))}
        {tier2Pearls.map((pos, i) => (
          <mesh key={`p2-${i}`} position={pos}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#fff9fc" roughness={0.3} />
          </mesh>
        ))}
        {tier3Pearls.map((pos, i) => (
          <mesh key={`p3-${i}`} position={pos}>
            <sphereGeometry args={[0.036, 8, 8]} />
            <meshStandardMaterial color="#fff9fc" roughness={0.3} />
          </mesh>
        ))}

        {/* Scalloped Cream Drips */}
        {creamDrips.map((d, i) => (
          <mesh key={`drip-${i}`} position={d.pos}>
            <capsuleGeometry args={[0.026, d.len, 4, 8]} />
            <meshStandardMaterial color="#fff9fb" roughness={0.32} />
          </mesh>
        ))}

        {/* Strawberries & Cream Rosettes */}
        {strawberries.map((pos, idx) => (
          <Strawberry3D key={`sb-${idx}`} position={pos} scale={0.92} />
        ))}
        {rosettes.map((pos, idx) => (
          <CreamRosette key={`ros-${idx}`} position={pos} />
        ))}

        {/* Decorative Golden Stars */}
        {stars.map((pos, idx) => (
          <MiniGoldStar key={`st-${idx}`} position={pos} />
        ))}

        {/* Swirling Golden Wish Stars during Step 4 */}
        {wishActive && (
          <group ref={wishOrbitRef}>
            {Array.from({ length: 8 }).map((_, idx) => {
              const angle = (idx / 8) * Math.PI * 2;
              return (
                <MiniGoldStar
                  key={`wish-${idx}`}
                  position={[
                    Math.cos(angle) * 1.45,
                    0.75 + (idx % 3) * 0.42,
                    Math.sin(angle) * 1.45,
                  ]}
                  scale={1.35}
                />
              );
            })}
          </group>
        )}

        {/* 5 Animated Candles */}
        {candlePositions.map((c, idx) => (
          <Candle3D
            key={idx}
            position={c.pos}
            color={c.color}
            lit={idx < litCandles}
            blownOut={blownOut}
            phase={idx * 1.1}
          />
        ))}
      </group>

      {/* Ambient & Wish Sparkles */}
      <Sparkles
        count={wishActive ? 85 : 36}
        scale={wishActive ? 4.8 : 3.9}
        size={wishActive ? 3.6 : 2.3}
        speed={wishActive ? 1.15 : 0.35}
        color={wishActive ? '#FFE4A3' : '#F4BBD5'}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 2.1}
        autoRotate
        autoRotateSpeed={wishActive ? 1.3 : 0.48}
      />
    </>
  );
}

/**
 * Screen 3 — The Magical Cake Experience (Main Attraction #1).
 */
export default function MagicalCake({
  onCandleLightSound,
  onWishSparkleSound,
  onBlowOutSound,
  onCelebrationSound,
  onLetterOpenSound,
  onTapSound,
}) {
  const [webglSupported] = useState(checkWebGLSupport);
  const [step, setStep] = useState(1); // 1..6
  const [litCandles, setLitCandles] = useState(0);
  const [blownOut, setBlownOut] = useState(false);
  const [wishParticles, setWishParticles] = useState(false);
  const [micState, setMicState] = useState('idle');
  const [blowStrength, setBlowStrength] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [fortuneIndex, setFortuneIndex] = useState(null);
  const [wishLetterOpen, setWishLetterOpen] = useState(false);

  const sectionInViewStartedRef = useRef(false);
  const cakeCanvasRef = useRef(null);
  const isCakeInView = useInView(cakeCanvasRef, { margin: '200px 0px' });
  const lightingTimersRef = useRef([]);
  const micStreamRef = useRef(null);
  const micAudioCtxRef = useRef(null);
  const micRafRef = useRef(null);
  const blowHoldFramesRef = useRef(0);

  const clearLightingTimers = () => {
    lightingTimersRef.current.forEach(clearTimeout);
    lightingTimersRef.current = [];
  };

  const stopMicListener = () => {
    if (micRafRef.current) {
      cancelAnimationFrame(micRafRef.current);
      micRafRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (micAudioCtxRef.current) {
      micAudioCtxRef.current.close().catch(() => {});
      micAudioCtxRef.current = null;
    }
  };

  useEffect(
    () => () => {
      stopMicListener();
      clearLightingTimers();
    },
    []
  );

  // STEP 2: Light candles clearly one by one (680ms spacing so every flame bloom is clear)
  const startLightingSequence = () => {
    if (sectionInViewStartedRef.current) return;
    sectionInViewStartedRef.current = true;
    clearLightingTimers();
    setStep(2);

    for (let i = 1; i <= TOTAL_CANDLES; i += 1) {
      const tId = setTimeout(() => {
        setLitCandles(i);
        onCandleLightSound?.(i - 1);
        if (i === TOTAL_CANDLES) {
          const doneId = setTimeout(() => setStep(3), 800);
          lightingTimersRef.current.push(doneId);
        }
      }, i * 680);
      lightingTimersRef.current.push(tId);
    }
  };

  // Trigger Step 5 -> Step 6 when candles are blown out
  const handleBlowOutCandles = () => {
    if (blownOut) return;
    stopMicListener();
    setBlownOut(true);
    setWishParticles(false);
    setMicState('idle');
    setStep(5);
    onBlowOutSound?.();

    setTimeout(() => {
      setStep(6);
      setCelebrating(true);
      onCelebrationSound?.();
    }, 1550);
  };

  // STEP 4: Click "MAKE A WISH ✨" -> star/heart burst + mic blow detector
  const handleMakeAWish = async () => {
    setStep(4);
    setWishParticles(true);
    onWishSparkleSound?.();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicState('unsupported');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      micAudioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicState('listening');
      blowHoldFramesRef.current = 0;

      const monitor = () => {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        const limit = Math.min(48, data.length);
        for (let i = 2; i < limit; i += 1) {
          sum += data[i];
        }
        const avg = sum / (limit - 2);
        const normalized = Math.min(100, Math.round((avg / 145) * 100));
        setBlowStrength(normalized);

        if (avg > 78) {
          blowHoldFramesRef.current += 1;
          if (blowHoldFramesRef.current >= 7) {
            handleBlowOutCandles();
            return;
          }
        } else {
          blowHoldFramesRef.current = Math.max(0, blowHoldFramesRef.current - 1);
        }

        micRafRef.current = requestAnimationFrame(monitor);
      };

      micRafRef.current = requestAnimationFrame(monitor);
    } catch {
      setMicState('denied');
    }
  };

  const handleResetRitual = () => {
    onTapSound?.();
    stopMicListener();
    clearLightingTimers();
    sectionInViewStartedRef.current = false;
    setLitCandles(0);
    setBlownOut(false);
    setWishParticles(false);
    setCelebrating(false);
    setFortuneIndex(null);
    setWishLetterOpen(false);
    setMicState('idle');
    setBlowStrength(0);
    setStep(1);
    setTimeout(() => startLightingSequence(), 700);
  };

  return (
    <section id="cake" className="universe-section">
      <FireworksConfettiCanvas active={celebrating} continuous={false} intensity={1.15} />

      <div className="section-inner">
        <div className="section-header">
          <div className="glass-pill">
            <SparklesIcon size={14} />
            <span>The Centerpiece Ritual</span>
          </div>
          <h2 className="section-title text-gradient-magic">
            THE MAGICAL BIRTHDAY CAKE
          </h2>
        </div>

        {/* Main Stage */}
        <motion.div
          onViewportEnter={() => {
            if (!sectionInViewStartedRef.current) {
              setTimeout(() => startLightingSequence(), 1050);
            }
          }}
          viewport={{ once: true, amount: 0.35 }}
          className={`glass-panel cake-stage-wrapper ${step === 5 ? 'is-dimmed' : ''}`}
          style={{
            padding: '26px 22px 34px',
            maxWidth: 880,
            margin: '0 auto',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Floating wish stars & hearts overlay during Step 4 */}
          <AnimatePresence>
            {wishParticles && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  zIndex: 5,
                }}
              >
                {Array.from({ length: 12 }).map((_, idx) => (
                  <motion.div
                    key={idx}
                    initial={{
                      y: 260,
                      x: `${10 + ((idx * 8) % 80)}%`,
                      opacity: 0,
                      scale: 0.6,
                    }}
                    animate={{
                      y: -80,
                      opacity: [0, 1, 0],
                      scale: [0.6, 1.25, 0.8],
                    }}
                    transition={{
                      duration: 2.5 + (idx % 3) * 0.5,
                      repeat: Infinity,
                      delay: idx * 0.18,
                    }}
                    style={{ position: 'absolute' }}
                  >
                    {idx % 2 === 0 ? (
                      <Star size={18} fill="#FFE4A3" color="#FFE4A3" />
                    ) : (
                      <Heart size={18} fill="#F4BBD5" color="#F4BBD5" />
                    )}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Clear 5-Candle Status Indicator Strip */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '7px 16px',
              borderRadius: 999,
              background: step === 5 ? 'rgba(255,255,255,0.12)' : 'rgba(255, 232, 243, 0.85)',
              border: '1.5px solid rgba(255, 166, 204, 0.6)',
              marginBottom: 10,
            }}
          >
            {Array.from({ length: TOTAL_CANDLES }).map((_, idx) => {
              const isLit = idx < litCandles && !blownOut;
              return (
                <motion.div
                  key={idx}
                  animate={isLit ? { scale: [1, 1.28, 1] } : { scale: 1 }}
                  transition={{ duration: 0.45 }}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    background: isLit
                      ? 'linear-gradient(135deg, #fff1c2, #ffd6e6)'
                      : 'rgba(255, 255, 255, 0.72)',
                    border: isLit
                      ? '1.5px solid #f5b841'
                      : '1px solid rgba(214, 155, 188, 0.4)',
                  }}
                >
                  <Flame
                    size={15}
                    color={isLit ? '#e87d2f' : 'rgba(154, 108, 146, 0.45)'}
                    fill={isLit ? '#ffae42' : 'none'}
                  />
                </motion.div>
              );
            })}
          </div>

          {/* 3D Cake Viewport or Graceful CSS Fallback */}
          <div
            ref={cakeCanvasRef}
            style={{
              width: '100%',
              height: 'clamp(310px, 46vw, 420px)',
              position: 'relative',
              zIndex: 2,
              borderRadius: 22,
              background:
                step === 5
                  ? 'radial-gradient(circle, rgba(58,28,84,0.85), rgba(32,14,50,0.9))'
                  : 'radial-gradient(circle at 50% 45%, #fff9fc 0%, #ffeef6 55%, #f5eaff 100%)',
              border: '1.5px solid rgba(255, 184, 210, 0.48)',
              overflow: 'hidden',
              transition: 'background 0.8s ease',
            }}
          >
            {webglSupported ? (
              <Canvas
                frameloop={isCakeInView ? 'always' : 'never'}
                camera={{ position: [0, 1.62, 4.45], fov: 40 }}
                dpr={[1, 1.5]}
              >
                <Cake3DScene
                  litCandles={litCandles}
                  blownOut={blownOut}
                  wishActive={wishParticles}
                  dimmed={step === 5}
                />
              </Canvas>
            ) : (
              <div style={{ height: '100%', display: 'grid', placeItems: 'center' }}>
                <CssCakeFallback litCandles={litCandles} blownOut={blownOut} />
              </div>
            )}
          </div>

          <p
            style={{
              fontSize: '0.8rem',
              color: step === 5 ? '#f8dceb' : '#8d5b85',
              fontWeight: 600,
              marginTop: 10,
              marginBottom: 14,
            }}
          >
            {webglSupported
              ? 'Tip: Drag gently to rotate your 3D pastel cake 🍓'
              : 'Magical 3D Cake Mode'}
          </p>

          {/* Animated Step Text & Controls */}
          <div
            style={{
              minHeight: 148,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              position: 'relative',
              zIndex: 6,
            }}
          >
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <p
                    className="font-script"
                    style={{
                      fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                      color: '#8f3b74',
                      marginBottom: 14,
                    }}
                  >
                    “Every birthday deserves a magical wish...”
                  </p>
                  <button
                    type="button"
                    onClick={startLightingSequence}
                    className="magic-btn"
                  >
                    Light The Candles ✨
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <p
                    className="font-script"
                    style={{
                      fontSize: 'clamp(1.6rem, 3vw, 2.15rem)',
                      color: '#c44682',
                    }}
                  >
                    Lighting candle {litCandles} of {TOTAL_CANDLES} with sweetness... ✨
                  </p>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}
                >
                  <p
                    className="font-script"
                    style={{
                      fontSize: 'clamp(1.7rem, 3.2vw, 2.3rem)',
                      color: '#6b287c',
                    }}
                  >
                    “Dhivya, close your eyes and make a wish!”
                  </p>
                  <button
                    type="button"
                    onClick={handleMakeAWish}
                    className="magic-btn magic-btn-gold animate-pulse-glow"
                  >
                    <span>MAKE A WISH ✨</span>
                  </button>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 12,
                    width: '100%',
                  }}
                >
                  <p
                    className="font-serif"
                    style={{
                      fontSize: 'clamp(1.15rem, 2.4vw, 1.5rem)',
                      color: '#7c356c',
                      fontWeight: 700,
                    }}
                  >
                    {micState === 'listening'
                      ? 'Blow gently toward your microphone to put out the candles!'
                      : 'Ready to send your birthday wish to the sky?'}
                  </p>

                  {micState === 'listening' && (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 6,
                        width: '100%',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          fontSize: '0.84rem',
                          fontWeight: 700,
                          color: '#a33572',
                        }}
                      >
                        <Mic size={15} color="#e25f95" />
                        <span>Microphone listening for your breath...</span>
                      </div>
                      <div className="breath-meter-track">
                        <div
                          className="breath-meter-fill"
                          style={{ width: `${blowStrength}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {(micState === 'denied' || micState === 'unsupported') && (
                    <p style={{ fontSize: '0.84rem', color: '#8e5a85', fontWeight: 600 }}>
                      Microphone unavailable — use the cute button below to blow out the candles!
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleBlowOutCandles}
                    className="magic-btn"
                  >
                    <Wind size={17} />
                    <span>Blow Out Candles</span>
                  </button>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step-5"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p
                    className="font-script"
                    style={{
                      fontSize: 'clamp(1.8rem, 3.4vw, 2.45rem)',
                      color: '#FFE4A3',
                    }}
                  >
                    “May every little wish in your heart come true.”
                  </p>
                </motion.div>
              )}

              {step === 6 && (
                <motion.div
                  key="step-6"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 16,
                    width: '100%',
                  }}
                >
                  <h3
                    className="font-display text-gradient-magic"
                    style={{ fontSize: 'clamp(1.5rem, 3.4vw, 2.25rem)' }}
                  >
                    WISH SENT WITH LOVE! 🎉🎀
                  </h3>

                  {/* Post-Blowout Surprise Birthday Wish Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 }}
                    style={{
                      width: '100%',
                      maxWidth: 660,
                      padding: '20px clamp(16px, 3vw, 26px)',
                      borderRadius: 22,
                      border: '2px solid #ffb8d2',
                      background: 'linear-gradient(155deg, #ffffff 0%, #fff1f7 60%, #f6ebff 100%)',
                      boxShadow: '0 14px 32px rgba(226, 95, 149, 0.18)',
                      textAlign: 'center',
                    }}
                  >
                    <div className="glass-pill" style={{ marginBottom: 10 }}>
                      <SparklesIcon size={13} />
                      <span>{CAKE_SURPRISE_WISH.badge}</span>
                    </div>

                    <h4
                      className="font-display text-gradient-magic"
                      style={{ fontSize: 'clamp(1.2rem, 2.6vw, 1.6rem)', marginBottom: 8 }}
                    >
                      {CAKE_SURPRISE_WISH.heading}
                    </h4>

                    <p
                      style={{
                        fontSize: '0.95rem',
                        color: '#4e2760',
                        fontWeight: 600,
                        lineHeight: 1.6,
                        marginBottom: 10,
                      }}
                    >
                      {CAKE_SURPRISE_WISH.surpriseWish}
                    </p>

                    <div className="letter-tanglish-callout" style={{ textAlign: 'left', marginTop: 6 }}>
                      <p
                        className="font-hand"
                        style={{ fontSize: '1.38rem', color: '#7c2b6c', fontWeight: 700, lineHeight: 1.3 }}
                      >
                        “{CAKE_SURPRISE_WISH.tanglishWish}”
                      </p>
                    </div>
                  </motion.div>

                  {/* Interactive Candlelight Surprise Wish Letter */}
                  <div style={{ width: '100%', maxWidth: 660 }}>
                    <AnimatePresence mode="wait">
                      {!wishLetterOpen ? (
                        <motion.div
                          key="cake-letter-closed"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          style={{
                            padding: '18px 20px',
                            borderRadius: 20,
                            border: '2px dashed #e28cb8',
                            background: 'linear-gradient(135deg, #fff8fb 0%, #f7edff 100%)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 10,
                          }}
                        >
                          <div
                            style={{
                              width: 52,
                              height: 52,
                              borderRadius: '50%',
                              background: 'linear-gradient(135deg, #ffd6e6, #eadcff)',
                              border: '2px solid #ffffff',
                              display: 'grid',
                              placeItems: 'center',
                              boxShadow: '0 6px 16px rgba(226, 95, 149, 0.24)',
                            }}
                          >
                            <Mail size={24} color="#b03472" />
                          </div>
                          <p
                            className="font-hand"
                            style={{ fontSize: '1.58rem', color: '#8f3b74', fontWeight: 700 }}
                          >
                            A Secret Birthday Wish Letter Dropped With Your Cake Glow! 💌✨
                          </p>
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.04, y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => {
                              setWishLetterOpen(true);
                              onLetterOpenSound?.();
                              onWishSparkleSound?.();
                            }}
                            className="magic-btn magic-btn-gold animate-pulse-glow"
                            style={{ padding: '12px 24px', fontSize: '0.86rem' }}
                          >
                            <MailOpen size={17} />
                            <span>OPEN SURPRISE WISH LETTER 💌</span>
                          </motion.button>
                        </motion.div>
                      ) : (
                        <motion.article
                          key="cake-letter-open"
                          initial={{ opacity: 0, y: 18, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          className="letter-paper"
                          style={{ padding: 12, textAlign: 'left' }}
                        >
                          <div
                            className="letter-paper-inner-frame"
                            style={{ padding: 'clamp(18px, 3.5vw, 28px)' }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                flexWrap: 'wrap',
                                gap: 8,
                                marginBottom: 14,
                                paddingBottom: 10,
                                borderBottom: '1.5px solid rgba(214, 121, 166, 0.28)',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '0.78rem',
                                  fontWeight: 700,
                                  letterSpacing: '0.09em',
                                  textTransform: 'uppercase',
                                  color: '#9e3b76',
                                }}
                              >
                                {CAKE_SURPRISE_WISH.letterBadge}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  onTapSound?.();
                                  setWishLetterOpen(false);
                                }}
                                style={{
                                  padding: '5px 12px',
                                  borderRadius: 999,
                                  border: '1px solid rgba(156, 82, 181, 0.35)',
                                  background: 'rgba(255, 255, 255, 0.85)',
                                  color: '#73358d',
                                  fontSize: '0.74rem',
                                  fontWeight: 700,
                                  cursor: 'pointer',
                                }}
                              >
                                Fold Letter
                              </button>
                            </div>

                            <p
                              className="font-hand"
                              style={{ fontSize: '1.78rem', color: '#892d82', fontWeight: 700, marginBottom: 10 }}
                            >
                              {CAKE_SURPRISE_WISH.letterGreeting}
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                              {CAKE_SURPRISE_WISH.letterParagraphs.map((para, idx) => (
                                <p
                                  key={idx}
                                  className="font-serif"
                                  style={{
                                    fontSize: 'clamp(0.98rem, 1.9vw, 1.08rem)',
                                    lineHeight: 1.62,
                                    color: '#3c1b54',
                                    fontWeight: 600,
                                  }}
                                >
                                  {para}
                                </p>
                              ))}

                              <div className="letter-tanglish-callout">
                                <p
                                  className="font-hand"
                                  style={{ fontSize: '1.42rem', color: '#5b1e74', fontWeight: 700 }}
                                >
                                  “{CAKE_SURPRISE_WISH.letterTanglish}”
                                </p>
                              </div>
                            </div>

                            <p
                              className="font-hand"
                              style={{
                                fontSize: '1.46rem',
                                color: '#9e3b76',
                                fontWeight: 700,
                                textAlign: 'right',
                                marginTop: 14,
                              }}
                            >
                              {CAKE_SURPRISE_WISH.letterSignature}
                            </p>
                          </div>
                        </motion.article>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Cute Post-Blow Birthday Fortune Wish Picker */}
                  <div
                    style={{
                      maxWidth: 660,
                      width: '100%',
                      padding: '14px 18px',
                      borderRadius: 18,
                      border: '1.5px dashed #ff9bc3',
                      background: '#fff6fa',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    {fortuneIndex !== null && (
                      <motion.p
                        key={fortuneIndex}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{
                          fontSize: '0.94rem',
                          fontWeight: 700,
                          color: '#6b287c',
                        }}
                      >
                        {BIRTHDAY_FORTUNE_NOTES[fortuneIndex]}
                      </motion.p>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        onWishSparkleSound?.();
                        setFortuneIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev + 1) % BIRTHDAY_FORTUNE_NOTES.length
                        );
                      }}
                      style={{
                        padding: '8px 18px',
                        borderRadius: 999,
                        border: '1.5px solid #ff9bc3',
                        background: '#ffffff',
                        color: '#b03472',
                        fontWeight: 700,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                      }}
                    >
                      {fortuneIndex === null
                        ? '🍓 Draw Your Birthday Fortune Wish ✨'
                        : 'Draw Another Cute Fortune 🎀'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetRitual}
                    className="magic-btn magic-btn-ghost"
                  >
                    <RotateCcw size={16} />
                    <span>Relight Candles & Replay Wish</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
