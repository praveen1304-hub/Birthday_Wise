import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Realistic 3D flickering candle with smooth ignition bloom, expanding golden spark halo,
 * multi-layered luminous flame, and curling smoke wisps when blown out.
 */
export function Candle3D({
  position = [0, 0, 0],
  color = '#F4BBD5',
  lit = false,
  blownOut = false,
  phase = 0,
}) {
  const flameGroupRef = useRef(null);
  const outerFlameRef = useRef(null);
  const innerFlameRef = useRef(null);
  const glowSphereRef = useRef(null);
  const sparkRingRef = useRef(null);
  const lightRef = useRef(null);
  const smokeGroupRef = useRef(null);

  const litStartRef = useRef(null);
  const blowStartRef = useRef(null);

  const smokePuffs = useMemo(
    () => [
      { offsetX: 0.01, speed: 0.34, delay: 0, size: 0.042 },
      { offsetX: -0.022, speed: 0.4, delay: 0.28, size: 0.052 },
      { offsetX: 0.024, speed: 0.32, delay: 0.56, size: 0.06 },
      { offsetX: -0.015, speed: 0.38, delay: 0.85, size: 0.05 },
      { offsetX: 0.018, speed: 0.35, delay: 1.15, size: 0.044 },
    ],
    []
  );

  useFrame(({ clock }) => {
    const now = clock.getElapsedTime();
    const t = now + phase;

    if (lit && !blownOut) {
      blowStartRef.current = null;
      if (litStartRef.current === null) {
        litStartRef.current = now;
      }

      const age = now - litStartRef.current;
      // Smooth elastic bloom during the first 0.45s of ignition
      const bloom = Math.min(1, age / 0.38);
      const popScale =
        bloom < 0.7
          ? (bloom / 0.7) * 1.28
          : 1.28 - ((bloom - 0.7) / 0.3) * 0.28;

      const flicker =
        1 + Math.sin(t * 12.5) * 0.09 + Math.cos(t * 19.8) * 0.06;
      const swayX = Math.sin(t * 6.8) * 0.018;
      const swayZ = Math.cos(t * 6.1) * 0.015;

      if (flameGroupRef.current) {
        flameGroupRef.current.scale.setScalar(popScale);
      }
      if (outerFlameRef.current) {
        outerFlameRef.current.scale.set(
          0.95 + flicker * 0.06,
          flicker * 1.08,
          0.95 + flicker * 0.06
        );
        outerFlameRef.current.position.x = swayX;
        outerFlameRef.current.position.z = swayZ;
      }
      if (innerFlameRef.current) {
        innerFlameRef.current.scale.set(1, flicker, 1);
        innerFlameRef.current.position.x = swayX * 0.65;
        innerFlameRef.current.position.z = swayZ * 0.65;
      }
      if (glowSphereRef.current) {
        const pulse = 1 + Math.sin(t * 8.5) * 0.12;
        glowSphereRef.current.scale.setScalar(pulse * popScale);
      }
      // Expanding golden spark ring right when candle ignites
      if (sparkRingRef.current) {
        if (age < 0.65) {
          sparkRingRef.current.visible = true;
          const p = age / 0.65;
          sparkRingRef.current.scale.setScalar(0.35 + p * 2.2);
          if (sparkRingRef.current.material) {
            sparkRingRef.current.material.opacity = (1 - p) * 0.85;
          }
        } else {
          sparkRingRef.current.visible = false;
        }
      }
      if (lightRef.current) {
        lightRef.current.intensity = (1.35 + Math.sin(t * 15) * 0.22) * bloom;
      }
    } else {
      litStartRef.current = null;
      if (sparkRingRef.current) sparkRingRef.current.visible = false;
      if (lightRef.current) {
        lightRef.current.intensity = THREE.MathUtils.lerp(
          lightRef.current.intensity,
          0,
          0.22
        );
      }
    }

    if (blownOut && smokeGroupRef.current) {
      if (blowStartRef.current === null) {
        blowStartRef.current = now;
      }
      const elapsed = now - blowStartRef.current;

      smokeGroupRef.current.children.forEach((mesh, idx) => {
        const cfg = smokePuffs[idx];
        const age = Math.max(0, elapsed - cfg.delay);
        if (age <= 0 || age > 3.2) {
          mesh.visible = false;
          return;
        }
        mesh.visible = true;
        const progress = age / 3.2;
        mesh.position.y = 0.25 + age * cfg.speed;
        mesh.position.x = cfg.offsetX + Math.sin(age * 3.5 + idx) * 0.045;
        mesh.position.z = Math.cos(age * 2.8 + idx) * 0.03;
        const s = 1 + progress * 1.85;
        mesh.scale.set(s, s * 1.15, s);
        if (mesh.material) {
          mesh.material.opacity = (1 - progress) * 0.48;
        }
      });
    }
  });

  return (
    <group position={position}>
      {/* Candle body */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.05, 0.054, 0.42, 16]} />
        <meshStandardMaterial color={color} roughness={0.32} metalness={0.05} />
      </mesh>
      {/* Decorative gold bands */}
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.053, 0.053, 0.032, 16]} />
        <meshStandardMaterial color="#FFE4A3" roughness={0.2} metalness={0.72} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.052, 0.052, 0.032, 16]} />
        <meshStandardMaterial color="#FFE4A3" roughness={0.2} metalness={0.72} />
      </mesh>
      {/* Cream wax rim on top */}
      <mesh position={[0, 0.41, 0]}>
        <torusGeometry args={[0.045, 0.012, 8, 16]} />
        <meshStandardMaterial color="#fff7fb" roughness={0.3} />
      </mesh>
      {/* Wick */}
      <mesh position={[0, 0.435, 0]}>
        <cylinderGeometry args={[0.007, 0.007, 0.05, 8]} />
        <meshStandardMaterial color="#2a1b3d" />
      </mesh>

      {/* Bright Multi-Layered Flame & Ignition Halo */}
      {lit && !blownOut && (
        <group position={[0, 0.5, 0]}>
          <group ref={flameGroupRef}>
            <mesh ref={outerFlameRef}>
              <coneGeometry args={[0.054, 0.18, 16]} />
              <meshBasicMaterial color="#ff9f43" transparent opacity={0.94} />
            </mesh>
            <mesh ref={innerFlameRef} position={[0, -0.02, 0]}>
              <coneGeometry args={[0.028, 0.11, 14]} />
              <meshBasicMaterial color="#fffbe6" />
            </mesh>
            {/* Soft radiant aura sphere */}
            <mesh ref={glowSphereRef} position={[0, 0.01, 0]}>
              <sphereGeometry args={[0.11, 14, 14]} />
              <meshBasicMaterial
                color="#FFE4A3"
                transparent
                opacity={0.26}
                depthWrite={false}
              />
            </mesh>
          </group>

          {/* Expanding golden spark ring on ignition */}
          <mesh ref={sparkRingRef} rotation={[Math.PI / 2, 0, 0]} visible={false}>
            <ringGeometry args={[0.08, 0.13, 24]} />
            <meshBasicMaterial
              color="#FFE4A3"
              transparent
              opacity={0.85}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>

          <pointLight
            ref={lightRef}
            color="#ffd89b"
            distance={3.6}
            decay={2}
            intensity={1.35}
          />
        </group>
      )}

      {/* Rising smoke wisps after blown out */}
      {blownOut && (
        <group ref={smokeGroupRef} position={[0, 0.22, 0]}>
          {smokePuffs.map((puff, i) => (
            <mesh key={i} visible={false}>
              <sphereGeometry args={[puff.size, 10, 10]} />
              <meshBasicMaterial
                color="#f8dceb"
                transparent
                opacity={0.42}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

/**
 * Realistic CSS/SVG Candle component used in the WebGL fallback cake & GrandFinale mini-cake.
 */
export function CssCandle({
  lit = false,
  blownOut = false,
  color = '#FFE4A3',
  delay = '0s',
}) {
  return (
    <div
      style={{
        position: 'relative',
        width: 12,
        height: 44,
        borderRadius: 5,
        background: `linear-gradient(180deg, #FFFFFF 0%, ${color} 45%, #b583e7 100%)`,
        boxShadow: lit && !blownOut ? '0 0 14px rgba(255, 228, 163, 0.7)' : '0 2px 6px rgba(0,0,0,0.25)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -6,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 2,
          height: 6,
          background: '#2a183f',
        }}
      />

      {lit && !blownOut && (
        <div className="candle-flame" style={{ animationDelay: delay }}>
          <div className="candle-flame-outer" />
          <div className="candle-flame-inner" />
        </div>
      )}

      {blownOut && (
        <>
          <div className="smoke-wisp" style={{ animationDelay: '0s' }} />
          <div className="smoke-wisp" style={{ animationDelay: '0.35s' }} />
        </>
      )}
    </div>
  );
}

/**
 * Complete CSS 3D fallback cake if WebGL is unavailable on the user's device.
 */
export function CssCakeFallback({ litCandles = 0, blownOut = false }) {
  const candleColors = ['#FFE4A3', '#F4BBD5', '#C6A7F7', '#F8DCEB', '#FFE4A3'];
  return (
    <div className="css-cake-stage" aria-label="Three-tier birthday cake">
      <div style={{ display: 'flex', gap: 14, marginBottom: -4, zIndex: 5 }}>
        {candleColors.map((c, idx) => (
          <CssCandle
            key={idx}
            color={c}
            lit={idx < litCandles}
            blownOut={blownOut}
            delay={`${idx * 0.08}s`}
          />
        ))}
      </div>

      <div className="css-cake-tier css-cake-tier-3">
        <div className="css-frosting-drip" />
      </div>

      <div className="css-cake-tier css-cake-tier-2">
        <div className="css-frosting-drip" />
      </div>

      <div className="css-cake-tier css-cake-tier-1">
        <div className="css-frosting-drip" />
      </div>

      <div className="css-cake-plate" />
    </div>
  );
}
