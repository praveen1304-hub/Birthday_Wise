import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import * as THREE from 'three';
import {
  Gift,
  Sparkles as SparklesIcon,
  Heart,
  RotateCcw,
  MailOpen,
  Lock,
} from 'lucide-react';
import { MYSTERY_GIFT_MESSAGES } from '../data/birthdayMessages';
import { FloatingButterfly, FireworksConfettiCanvas } from './ParticleBackground';
import CutePasswordLock from './CutePasswordLock';

function hasWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (c.getContext('webgl') || c.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Cute Animated 3D Teddy Bear sitting inside the gift box holding a glowing Birthday Wish Letter.
 */
function TeddyBear3D({ visible, letterOpened, onClickLetter }) {
  const teddyGroupRef = useRef(null);
  const headRef = useRef(null);
  const rightArmRef = useRef(null);
  const letterRef = useRef(null);
  const riseRef = useRef(0);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const targetRise = visible ? 1 : 0;
    riseRef.current = THREE.MathUtils.lerp(riseRef.current, targetRise, 0.065);

    if (teddyGroupRef.current) {
      // Smooth spring-like rise out of the gift box
      const p = riseRef.current;
      const bounce = p > 0.75 ? Math.sin((p - 0.75) * Math.PI * 4) * 0.05 * (1 - p) : 0;
      teddyGroupRef.current.position.y = THREE.MathUtils.lerp(-0.48, 0.56, p) + bounce + (visible ? Math.sin(t * 2.1) * 0.03 : 0);
      teddyGroupRef.current.scale.setScalar(Math.max(0.01, 0.35 + p * 0.65));
      teddyGroupRef.current.visible = p > 0.05;
    }

    if (headRef.current && visible) {
      headRef.current.rotation.z = Math.sin(t * 1.8) * 0.075;
      headRef.current.rotation.y = Math.sin(t * 1.1) * 0.1;
    }

    if (rightArmRef.current && visible) {
      // Friendly wave animation
      rightArmRef.current.rotation.z = -0.65 + Math.sin(t * 5.2) * 0.32;
    }

    if (letterRef.current && visible) {
      const pulse = letterOpened ? 0.92 : 1 + Math.sin(t * 3.5) * 0.045;
      letterRef.current.scale.setScalar(pulse);
    }
  });

  const plushColor = '#e3ae84';
  const creamColor = '#fff2e6';
  const pinkAccent = '#F4BBD5';

  return (
    <group ref={teddyGroupRef} position={[0, -0.45, 0.04]}>
      {/* Plump Body */}
      <mesh position={[0, 0.02, 0]}>
        <sphereGeometry args={[0.29, 24, 24]} />
        <meshStandardMaterial color={plushColor} roughness={0.78} />
      </mesh>
      {/* Cream Belly Patch */}
      <mesh position={[0, 0.0, 0.21]} scale={[0.85, 0.95, 0.5]}>
        <sphereGeometry args={[0.19, 18, 18]} />
        <meshStandardMaterial color={creamColor} roughness={0.8} />
      </mesh>

      {/* Lavender Bow Tie */}
      <group position={[0, 0.22, 0.23]}>
        <mesh position={[-0.06, 0, 0]} rotation={[0, 0, Math.PI / 6]}>
          <coneGeometry args={[0.045, 0.09, 10]} />
          <meshStandardMaterial color="#C6A7F7" roughness={0.4} />
        </mesh>
        <mesh position={[0.06, 0, 0]} rotation={[0, 0, -Math.PI / 6]}>
          <coneGeometry args={[0.045, 0.09, 10]} />
          <meshStandardMaterial color="#C6A7F7" roughness={0.4} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshStandardMaterial color="#FFE4A3" metalness={0.5} roughness={0.3} />
        </mesh>
      </group>

      {/* Animated Head Group */}
      <group ref={headRef} position={[0, 0.44, 0.02]}>
        {/* Main Head */}
        <mesh>
          <sphereGeometry args={[0.26, 24, 24]} />
          <meshStandardMaterial color={plushColor} roughness={0.76} />
        </mesh>

        {/* Ears */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.21, 0.21, -0.02]}>
            <mesh>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial color={plushColor} roughness={0.78} />
            </mesh>
            <mesh position={[0, 0, 0.045]}>
              <sphereGeometry args={[0.055, 14, 14]} />
              <meshStandardMaterial color={pinkAccent} roughness={0.65} />
            </mesh>
          </group>
        ))}

        {/* Tiny Golden Birthday Crown */}
        <mesh position={[0, 0.29, 0]} rotation={[0, Math.PI / 5, 0]}>
          <coneGeometry args={[0.085, 0.13, 5]} />
          <meshStandardMaterial
            color="#FFE4A3"
            emissive="#ffcf70"
            emissiveIntensity={0.3}
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>

        {/* Snout Muzzle */}
        <mesh position={[0, -0.05, 0.22]} scale={[1.1, 0.85, 0.8]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color={creamColor} roughness={0.75} />
        </mesh>
        {/* Nose */}
        <mesh position={[0, -0.015, 0.3]}>
          <sphereGeometry args={[0.032, 12, 12]} />
          <meshStandardMaterial color="#3b1d2e" roughness={0.3} />
        </mesh>

        {/* Eyes with bright sparkle highlights */}
        {[-1, 1].map((side) => (
          <group key={`eye-${side}`} position={[side * 0.095, 0.055, 0.225]}>
            <mesh>
              <sphereGeometry args={[0.028, 12, 12]} />
              <meshStandardMaterial color="#1f102e" roughness={0.2} />
            </mesh>
            <mesh position={[0.008, 0.01, 0.022]}>
              <sphereGeometry args={[0.009, 8, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}

        {/* Rosy Cheeks */}
        {[-1, 1].map((side) => (
          <mesh key={`cheek-${side}`} position={[side * 0.145, -0.03, 0.2]}>
            <sphereGeometry args={[0.035, 10, 10]} />
            <meshBasicMaterial color="#f497c2" transparent opacity={0.65} />
          </mesh>
        ))}
      </group>

      {/* Left Arm holding the Birthday Wish Letter */}
      <mesh position={[-0.25, 0.08, 0.16]} rotation={[0.45, 0, 0.45]}>
        <capsuleGeometry args={[0.07, 0.18, 6, 12]} />
        <meshStandardMaterial color={plushColor} roughness={0.78} />
      </mesh>

      {/* Right Arm Waving */}
      <group ref={rightArmRef} position={[0.26, 0.14, 0.06]}>
        <mesh position={[0.06, 0.09, 0.04]} rotation={[0.2, 0, -0.4]}>
          <capsuleGeometry args={[0.07, 0.18, 6, 12]} />
          <meshStandardMaterial color={plushColor} roughness={0.78} />
        </mesh>
      </group>

      {/* Cute Paws / Feet */}
      {[-1, 1].map((side) => (
        <group key={`foot-${side}`} position={[side * 0.16, -0.2, 0.2]}>
          <mesh rotation={[Math.PI / 2.2, 0, 0]}>
            <sphereGeometry args={[0.095, 14, 14]} />
            <meshStandardMaterial color={plushColor} roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.01, 0.075]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial color={pinkAccent} roughness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Glowing Birthday Wish Letter held by Teddy */}
      <group
        ref={letterRef}
        position={[-0.08, 0.04, 0.34]}
        rotation={[-0.18, 0.12, -0.08]}
        onClick={(e) => {
          e.stopPropagation();
          onClickLetter?.();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Envelope/Letter Card */}
        <mesh>
          <boxGeometry args={[0.38, 0.25, 0.032]} />
          <meshStandardMaterial
            color="#fff6fb"
            emissive="#f4bbd5"
            emissiveIntensity={0.28}
            roughness={0.3}
          />
        </mesh>
        {/* Golden Trim Border */}
        <mesh position={[0, 0, -0.002]}>
          <boxGeometry args={[0.4, 0.27, 0.022]} />
          <meshStandardMaterial color="#FFE4A3" metalness={0.72} roughness={0.25} />
        </mesh>
        {/* Heart Wax Seal on Teddy's Letter */}
        <mesh position={[0, 0, 0.02]}>
          <sphereGeometry args={[0.038, 12, 12]} />
          <meshStandardMaterial
            color="#e64974"
            emissive="#ff6b9d"
            emissiveIntensity={0.35}
            roughness={0.3}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Interactive 3D Gift Box with physical squash-and-stretch shake, ribbon unraveling,
 * hinged lid reveal, volumetric light beam, and rising Teddy Bear holding a Birthday Letter.
 */
function GiftBox3DScene({ stage, letterOpened, onClickLetter }) {
  const { camera } = useThree();
  const rootRef = useRef(null);
  const ribbonRef = useRef(null);
  const lidGroupRef = useRef(null);
  const beamRef = useRef(null);
  const innerLightRef = useRef(null);
  const auraRingRef = useRef(null);

  const ribbonProgressRef = useRef(0);
  const lidProgressRef = useRef(0);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Smooth Squash & Stretch Shake -> Always face directly toward the viewer screen!
    const targetCamYaw = Math.atan2(camera.position.x, camera.position.z);

    if (rootRef.current) {
      if (stage === 'idle') {
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          targetCamYaw + Math.sin(t * 0.85) * 0.22,
          0.08
        );
      } else {
        // Smoothly turn box & Teddy to face 100% straight at the user's screen
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          targetCamYaw,
          0.12
        );
      }

      if (stage === 'shaking') {
        const squash = 1 + Math.sin(t * 28) * 0.045;
        rootRef.current.scale.set(squash, 1 / squash, squash);
        rootRef.current.position.x = Math.sin(t * 42) * 0.065;
        rootRef.current.position.y = -0.35 + Math.abs(Math.sin(t * 24)) * 0.09;
        rootRef.current.rotation.z = Math.sin(t * 34) * 0.085;
      } else {
        rootRef.current.scale.x = THREE.MathUtils.lerp(rootRef.current.scale.x, 1, 0.14);
        rootRef.current.scale.y = THREE.MathUtils.lerp(rootRef.current.scale.y, 1, 0.14);
        rootRef.current.scale.z = THREE.MathUtils.lerp(rootRef.current.scale.z, 1, 0.14);
        rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, 0, 0.14);
        rootRef.current.position.y = -0.35 + Math.sin(t * 1.4) * 0.035;
        rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, 0.14);
      }
    }

    // Ribbon untying & floating upward into stardust
    const ribbonDone =
      stage === 'untying' ||
      stage === 'opening' ||
      stage === 'teddy' ||
      stage === 'revealed';
    ribbonProgressRef.current = THREE.MathUtils.lerp(
      ribbonProgressRef.current,
      ribbonDone ? 1 : 0,
      0.065
    );
    if (ribbonRef.current) {
      const p = ribbonProgressRef.current;
      ribbonRef.current.position.y = 0.84 + p * 1.25;
      ribbonRef.current.scale.set(
        1 + p * 0.55,
        Math.max(0.01, 1 - p * 0.92),
        1 + p * 0.55
      );
      ribbonRef.current.rotation.y = p * 3.4;
      ribbonRef.current.visible = p < 0.94;
    }

    // Smooth Hinged Lid Swing Back
    const lidDone =
      stage === 'opening' || stage === 'teddy' || stage === 'revealed';
    lidProgressRef.current = THREE.MathUtils.lerp(
      lidProgressRef.current,
      lidDone ? 1 : 0,
      0.06
    );
    if (lidGroupRef.current) {
      lidGroupRef.current.rotation.x = -lidProgressRef.current * 2.05;
    }

    // Magical Golden Light Beam & Inner Glow
    if (beamRef.current) {
      const targetBeam = lidDone ? 1 : 0.001;
      beamRef.current.scale.y = THREE.MathUtils.lerp(
        beamRef.current.scale.y,
        targetBeam,
        0.075
      );
      beamRef.current.visible = beamRef.current.scale.y > 0.02;
      if (beamRef.current.material) {
        beamRef.current.material.opacity = lidDone
          ? 0.34 + Math.sin(t * 3.5) * 0.06
          : 0;
      }
    }

    if (innerLightRef.current) {
      const targetIntensity =
        stage === 'shaking' ? 1.8 : lidDone ? 4.2 : 0.4;
      innerLightRef.current.intensity = THREE.MathUtils.lerp(
        innerLightRef.current.intensity,
        targetIntensity,
        0.08
      );
    }

    if (auraRingRef.current) {
      auraRingRef.current.rotation.z = t * 0.45;
    }
  });

  const bowLoops = useMemo(() => [0, 1, 2, 3], []);
  const showTeddy =
    stage === 'opening' || stage === 'teddy' || stage === 'revealed';

  return (
    <>
      <ambientLight intensity={0.72} color="#f8dceb" />
      <directionalLight position={[4, 6, 4]} intensity={1.15} color="#fff7ea" />
      <pointLight position={[-3, 2, -3]} intensity={0.85} color="#C6A7F7" />

      <group ref={rootRef} position={[0, -0.35, 0]}>
        {/* Rotating Golden Aura Ring beneath Gift Box */}
        <mesh
          ref={auraRingRef}
          position={[0, -0.68, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[1.45, 0.025, 10, 48]} />
          <meshBasicMaterial color="#FFE4A3" transparent opacity={0.58} />
        </mesh>

        {/* Hollow Open-Top Box Walls (so Teddy sits visibly inside!) */}
        {/* Bottom Floor */}
        <mesh position={[0, -0.52, 0]}>
          <boxGeometry args={[1.38, 0.08, 1.38]} />
          <meshStandardMaterial color="#3c1f63" roughness={0.5} />
        </mesh>
        {/* Front & Back Walls */}
        <mesh position={[0, 0.02, 0.65]}>
          <boxGeometry args={[1.38, 1.08, 0.08]} />
          <meshStandardMaterial color="#F4BBD5" roughness={0.36} />
        </mesh>
        <mesh position={[0, 0.02, -0.65]}>
          <boxGeometry args={[1.38, 1.08, 0.08]} />
          <meshStandardMaterial color="#C6A7F7" roughness={0.36} />
        </mesh>
        {/* Left & Right Walls */}
        <mesh position={[-0.65, 0.02, 0]}>
          <boxGeometry args={[0.08, 1.08, 1.38]} />
          <meshStandardMaterial color="#C6A7F7" roughness={0.36} />
        </mesh>
        <mesh position={[0.65, 0.02, 0]}>
          <boxGeometry args={[0.08, 1.08, 1.38]} />
          <meshStandardMaterial color="#F4BBD5" roughness={0.36} />
        </mesh>

        {/* Vertical Golden Ribbons on Box Exterior */}
        <mesh position={[0, 0.02, 0.7]}>
          <boxGeometry args={[0.22, 1.1, 0.02]} />
          <meshStandardMaterial color="#FFE4A3" metalness={0.72} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.02, -0.7]}>
          <boxGeometry args={[0.22, 1.1, 0.02]} />
          <meshStandardMaterial color="#FFE4A3" metalness={0.72} roughness={0.22} />
        </mesh>
        <mesh position={[-0.7, 0.02, 0]}>
          <boxGeometry args={[0.02, 1.1, 0.22]} />
          <meshStandardMaterial color="#FFE4A3" metalness={0.72} roughness={0.22} />
        </mesh>
        <mesh position={[0.7, 0.02, 0]}>
          <boxGeometry args={[0.02, 1.1, 0.22]} />
          <meshStandardMaterial color="#FFE4A3" metalness={0.72} roughness={0.22} />
        </mesh>

        {/* Cute Animated Teddy Bear Inside Box */}
        <TeddyBear3D
          visible={showTeddy}
          letterOpened={letterOpened}
          onClickLetter={onClickLetter}
        />

        {/* Inner Glow & Volumetric Light Beam */}
        <pointLight
          ref={innerLightRef}
          position={[0, 0.45, 0]}
          color="#FFE4A3"
          intensity={0.4}
          distance={5}
        />
        <mesh ref={beamRef} position={[0, 1.35, 0]} scale={[1, 0.001, 1]}>
          <cylinderGeometry args={[1.15, 0.46, 2.35, 28, 1, true]} />
          <meshBasicMaterial
            color="#FFE4A3"
            transparent
            opacity={0.32}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* Hinged Lid */}
        <group ref={lidGroupRef} position={[0, 0.56, -0.72]}>
          <group position={[0, 0.11, 0.72]}>
            <mesh>
              <boxGeometry args={[1.5, 0.24, 1.5]} />
              <meshStandardMaterial color="#F4BBD5" roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.01, 0]}>
              <boxGeometry args={[0.24, 0.25, 1.54]} />
              <meshStandardMaterial color="#FFE4A3" metalness={0.75} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.01, 0]}>
              <boxGeometry args={[1.54, 0.25, 0.24]} />
              <meshStandardMaterial color="#FFE4A3" metalness={0.75} roughness={0.2} />
            </mesh>
          </group>
        </group>

        {/* Sculpted Golden Bow that unties & floats away */}
        <group ref={ribbonRef} position={[0, 0.84, 0]}>
          <mesh>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#FFE4A3" metalness={0.8} roughness={0.2} />
          </mesh>
          {bowLoops.map((idx) => {
            const angle = (idx / 4) * Math.PI * 2 + Math.PI / 4;
            return (
              <mesh
                key={idx}
                position={[Math.cos(angle) * 0.22, 0.06, Math.sin(angle) * 0.22]}
                rotation={[0, -angle, Math.PI / 4]}
              >
                <torusGeometry args={[0.16, 0.045, 12, 24]} />
                <meshStandardMaterial color="#FFE4A3" metalness={0.75} roughness={0.2} />
              </mesh>
            );
          })}
        </group>
      </group>

      <Sparkles
        count={showTeddy ? 95 : 46}
        scale={4.5}
        size={showTeddy ? 3.5 : 2.3}
        speed={stage === 'shaking' ? 1.5 : 0.45}
        color="#FFE4A3"
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate={false}
      />
    </>
  );
}

/**
 * Screen 8 — The Mystery Gift Experience (Main Attraction #2).
 * Shaking gift box -> untying golden ribbon -> opening lid -> Teddy Bear rises from inside
 * holding a Birthday Wish Letter -> opens Teddy's Birthday Wish Letter + hidden "ONE MORE SURPRISE".
 */
export default function MysteryGift({
  onGiftShakeSound,
  onRibbonUntieSound,
  onGiftOpenSound,
  onTeddyPopSound,
  onLetterOpenSound,
  onCelebrationSound,
  onWishSparkleSound,
  onTapSound,
  onUnlockSuccessSound,
  onLockErrorSound,
}) {
  const [webglReady] = useState(hasWebGL);
  const [giftUnlocked, setGiftUnlocked] = useState(false);
  const [showGiftLock, setShowGiftLock] = useState(false);
  const [stage, setStage] = useState('idle'); // idle | shaking | untying | opening | teddy | revealed
  const [letterOpened, setLetterOpened] = useState(false);
  const [showFinalSurprise, setShowFinalSurprise] = useState(false);
  const canvasWrapRef = useRef(null);
  const stageTimersRef = useRef([]);
  const isCanvasInView = useInView(canvasWrapRef, { margin: '200px 0px' });

  const clearStageTimers = () => {
    stageTimersRef.current.forEach(clearTimeout);
    stageTimersRef.current = [];
  };

  useEffect(() => clearStageTimers, []);

  const startGiftOpening = () => {
    if (stage !== 'idle') return;
    clearStageTimers();
    setStage('shaking');
    onGiftShakeSound?.();

    const t1 = setTimeout(() => {
      setStage('untying');
      onRibbonUntieSound?.();
    }, 850);
    const t2 = setTimeout(() => {
      setStage('opening');
      onGiftOpenSound?.();
    }, 1700);
    const t3 = setTimeout(() => {
      setStage('teddy');
      onTeddyPopSound?.();
    }, 2500);
    stageTimersRef.current = [t1, t2, t3];
  };

  const handleOpenGift = () => {
    if (stage !== 'idle') return;
    if (!giftUnlocked) {
      onTapSound?.();
      setShowGiftLock(true);
      return;
    }
    startGiftOpening();
  };

  const handleUnlockGift = () => {
    setGiftUnlocked(true);
    setShowGiftLock(false);
    startGiftOpening();
  };

  const handleOpenTeddyLetter = () => {
    if (letterOpened) return;
    setLetterOpened(true);
    setStage('revealed');
    onLetterOpenSound?.();
    onCelebrationSound?.();
  };

  const handleResetGift = () => {
    clearStageTimers();
    onTapSound?.();
    setStage('idle');
    setGiftUnlocked(false);
    setShowGiftLock(false);
    setLetterOpened(false);
    setShowFinalSurprise(false);
  };

  const isTeddyVisible = stage === 'teddy' || stage === 'revealed';
  const isRevealed = stage === 'revealed';

  return (
    <section id="gift" className="universe-section">
      <FireworksConfettiCanvas active={isRevealed} continuous={false} intensity={1.15} />

      <AnimatePresence>
        {showGiftLock && (
          <CutePasswordLock
            title={MYSTERY_GIFT_MESSAGES.lockTitle}
            subtitle={MYSTERY_GIFT_MESSAGES.lockSubtitle}
            asModal
            onUnlock={handleUnlockGift}
            onClose={() => setShowGiftLock(false)}
            onTapSound={onTapSound}
            onSuccessSound={onUnlockSuccessSound}
            onErrorSound={onLockErrorSound}
          />
        )}
      </AnimatePresence>

      <FloatingButterfly style={{ top: '18%', left: '12%' }} size={42} delay="-1s" />
      <FloatingButterfly
        style={{ bottom: '20%', right: '12%' }}
        size={40}
        delay="-3.2s"
        colorA="#FFE4A3"
        colorB="#C6A7F7"
      />

      <div className="section-inner" style={{ maxWidth: 900 }}>
        <div className="section-header">
          <div className="glass-pill">
            <Gift size={14} />
            <span>Highlight Surprise</span>
          </div>
          <h2 className="section-title text-gradient-magic">THE MYSTERY GIFT</h2>
          <p className="section-subtitle">
            {stage === 'idle'
              ? !giftUnlocked
                ? 'This mystery gift box has a cute password lock! Unlock it with the secret code to see what’s inside 🔐🎀'
                : 'Unlocked! Tap the gift box to unwrap it!'
              : stage === 'shaking'
                ? 'Hold on — something adorable inside is waking up!'
                : stage === 'untying'
                  ? 'Untying the golden ribbon into stardust...'
                  : stage === 'opening'
                    ? 'The lid is opening... look inside!'
                    : stage === 'teddy'
                      ? 'Surprise! Your birthday Teddy has a special letter for you — tap the letter!'
                      : 'Unwrapped with endless love for Dhivya! ✨'}
          </p>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: '26px 22px 36px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Floating hearts burst when letter opens */}
          <AnimatePresence>
            {isRevealed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 4 }}
              >
                {Array.from({ length: 12 }).map((_, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ y: 260, x: `${12 + ((idx * 8) % 76)}%`, opacity: 0 }}
                    animate={{ y: -90, opacity: [0, 1, 0], scale: [0.7, 1.25, 0.8] }}
                    transition={{ duration: 2.6, repeat: Infinity, delay: idx * 0.2 }}
                    style={{ position: 'absolute' }}
                  >
                    <Heart size={18} fill="#F4BBD5" color="#FFE4A3" />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3D Gift + Teddy Scene OR SVG Fallback */}
          <div
            ref={canvasWrapRef}
            onClick={stage === 'idle' ? handleOpenGift : undefined}
            style={{
              width: '100%',
              height: 'clamp(310px, 46vw, 410px)',
              cursor: stage === 'idle' ? 'pointer' : 'default',
              position: 'relative',
              zIndex: 2,
              borderRadius: 22,
              background: 'radial-gradient(circle at 50% 45%, #fff9fc 0%, #ffeef6 55%, #f5eaff 100%)',
              border: '1.5px solid rgba(255, 184, 210, 0.48)',
              overflow: 'hidden',
            }}
          >
            {!giftUnlocked && stage === 'idle' && (
              <div
                style={{
                  position: 'absolute',
                  top: 14,
                  right: 14,
                  zIndex: 8,
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.92)',
                  border: '1.5px solid #ff9bc3',
                  color: '#a33572',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  boxShadow: '0 4px 12px rgba(226, 95, 149, 0.18)',
                }}
              >
                <Lock size={13} />
                <span>Gift Locked (PIN Required)</span>
              </div>
            )}

            {webglReady ? (
              <Canvas
                frameloop={isCanvasInView ? 'always' : 'never'}
                camera={{ position: [0, 1.48, 4.15], fov: 40 }}
                dpr={[1, 1.5]}
              >
                <GiftBox3DScene
                  stage={stage}
                  letterOpened={letterOpened}
                  onClickLetter={handleOpenTeddyLetter}
                />
              </Canvas>
            ) : (
              <div style={{ height: '100%', display: 'grid', placeItems: 'center' }}>
                <motion.div
                  animate={
                    stage === 'shaking'
                      ? { rotate: [-5, 5, -5, 5, 0], scale: [1, 1.06, 1] }
                      : { y: [0, -10, 0] }
                  }
                  transition={{ duration: 0.7, repeat: Infinity }}
                  style={{
                    width: 190,
                    height: 190,
                    borderRadius: 26,
                    background: 'linear-gradient(135deg, #ffd6e6, #eadcff)',
                    border: '3px solid #ffffff',
                    display: 'grid',
                    placeItems: 'center',
                    boxShadow: '0 14px 36px rgba(226, 95, 149, 0.3)',
                    fontSize: isTeddyVisible ? '4.5rem' : '1rem',
                  }}
                >
                  {isTeddyVisible ? '🧸💌' : <Gift size={64} color="#8f3b74" />}
                </motion.div>
              </div>
            )}
          </div>

          {/* Action / Teddy Letter / Final Reveal Area */}
          <div style={{ marginTop: 16, position: 'relative', zIndex: 6 }}>
            {stage === 'idle' && (
              <button
                type="button"
                onClick={handleOpenGift}
                className="magic-btn magic-btn-gold animate-pulse-glow"
              >
                {!giftUnlocked ? <Lock size={17} /> : <SparklesIcon size={18} />}
                <span>
                  {!giftUnlocked
                    ? 'UNLOCK MYSTERY GIFT (PASSWORD) 🔐🎀'
                    : 'OPEN YOUR MYSTERY GIFT ✨'}
                </span>
              </button>
            )}

            {stage === 'teddy' && !letterOpened && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <p
                  className="font-hand"
                  style={{ fontSize: '1.72rem', color: '#c94682', fontWeight: 700 }}
                >
                  Look! Teddy brought a Birthday Wish Letter for you! 🧸✨
                </p>
                <button
                  type="button"
                  onClick={handleOpenTeddyLetter}
                  className="magic-btn magic-btn-gold animate-pulse-glow"
                >
                  <MailOpen size={18} />
                  <span>OPEN TEDDY’S BIRTHDAY LETTER 💌</span>
                </button>
              </motion.div>
            )}

            <AnimatePresence>
              {isRevealed && (
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    maxWidth: 680,
                    margin: '10px auto 0',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 18,
                  }}
                >
                  {/* Unfolded Birthday Wish Card from Teddy */}
                  <div
                    className="letter-paper"
                    style={{ width: '100%', padding: 12, textAlign: 'left' }}
                  >
                    <div className="letter-paper-inner-frame" style={{ padding: '22px 24px' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          marginBottom: 12,
                          borderBottom: '1px solid rgba(214, 121, 166, 0.25)',
                          paddingBottom: 10,
                        }}
                      >
                        <span
                          className="font-display"
                          style={{ fontSize: '0.96rem', color: '#8f3b74', fontWeight: 800 }}
                        >
                          {MYSTERY_GIFT_MESSAGES.teddyLetterGreeting}
                        </span>
                        <Heart size={18} color="#e25f95" fill="#ff9bc3" />
                      </div>

                      <p
                        className="font-serif"
                        style={{
                          fontSize: 'clamp(1.12rem, 2.2vw, 1.3rem)',
                          lineHeight: 1.62,
                          color: '#482158',
                          fontWeight: 600,
                          marginBottom: 14,
                        }}
                      >
                        {MYSTERY_GIFT_MESSAGES.teddyLetterWish}
                      </p>

                      <p
                        className="font-hand"
                        style={{
                          fontSize: '1.55rem',
                          color: '#c94682',
                          fontWeight: 700,
                          textAlign: 'right',
                        }}
                      >
                        {MYSTERY_GIFT_MESSAGES.teddyLetterSign}
                      </p>
                    </div>
                  </div>

                  <h3
                    className="font-display text-gradient-magic"
                    style={{
                      fontSize: 'clamp(1.4rem, 3vw, 2.05rem)',
                      lineHeight: 1.3,
                    }}
                  >
                    “{MYSTERY_GIFT_MESSAGES.primary}”
                  </h3>

                  <p
                    className="font-script"
                    style={{
                      fontSize: '1.58rem',
                      color: '#8f3b74',
                    }}
                  >
                    {MYSTERY_GIFT_MESSAGES.subPrimary}
                  </p>

                  {!showFinalSurprise ? (
                    <button
                      type="button"
                      onClick={() => {
                        onWishSparkleSound?.();
                        setShowFinalSurprise(true);
                      }}
                      className="magic-btn"
                      style={{ marginTop: 4 }}
                    >
                      <Heart size={17} />
                      <span>ONE MORE SURPRISE</span>
                    </button>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 16, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="glass-panel"
                      style={{
                        padding: '22px 24px',
                        borderColor: '#ff9bc3',
                        background: 'linear-gradient(135deg, #fff5fa, #f6ebff)',
                        marginTop: 4,
                      }}
                    >
                      <h4
                        className="font-display"
                        style={{ color: '#c94682', fontSize: '1.15rem', fontWeight: 800, marginBottom: 10 }}
                      >
                        {MYSTERY_GIFT_MESSAGES.finalSurpriseTitle}
                      </h4>
                      <p style={{ color: '#482158', fontWeight: 600, fontSize: '0.98rem', lineHeight: 1.65 }}>
                        {MYSTERY_GIFT_MESSAGES.finalSurpriseBody}
                      </p>
                    </motion.div>
                  )}

                  <button
                    type="button"
                    onClick={handleResetGift}
                    className="magic-btn magic-btn-ghost"
                    style={{ padding: '10px 20px', fontSize: '0.78rem', marginTop: 4 }}
                  >
                    <RotateCcw size={15} />
                    <span>Wrap Gift Again</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
