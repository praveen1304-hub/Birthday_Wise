import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Heart,
  Smile,
  Star,
  Compass,
  Infinity as InfinityIcon,
} from 'lucide-react';
import { INITIAL_TIMELINE_MEMORIES } from '../data/memories';

const ICON_MAP = {
  sparkles: Sparkles,
  heart: Heart,
  smile: Smile,
  star: Star,
  compass: Compass,
  infinity: InfinityIcon,
};

/**
 * Screen 4 — Friendship Story ("OUR LITTLE STORY").
 * Read-only vertical pastel ribbon timeline sourced directly from src/data/memories.js.
 */
export default function FriendshipTimeline() {
  const memories = INITIAL_TIMELINE_MEMORIES;

  return (
    <section id="story" className="universe-section">
      <div
        className="aurora-orb"
        style={{
          width: 460,
          height: 460,
          background: 'radial-gradient(circle, rgba(255,192,221,0.5), transparent 70%)',
          top: '18%',
          right: '-8%',
        }}
      />

      <div className="section-inner">
        <div className="section-header">
          <div className="glass-pill">
            <Heart size={14} />
            <span>Every Chapter With You</span>
          </div>
          <h2 className="section-title text-gradient-magic">OUR LITTLE STORY</h2>
          <p className="section-subtitle">
            From random beginnings to lifelong laughter — every little moment we shared is a treasure. 🎀
          </p>
        </div>

        {/* Vertical Timeline */}
        <div style={{ position: 'relative', maxWidth: 980, margin: '0 auto', padding: '12px 0' }}>
          {/* Center Pastel Ribbon Line */}
          <div
            className="timeline-line"
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 3,
              background:
                'linear-gradient(180deg, rgba(255,184,210,0.3) 0%, #ff85b3 30%, #c6a7f7 65%, rgba(255,184,210,0.3) 100%)',
              borderRadius: 999,
            }}
            aria-hidden="true"
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            {memories.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const IconComp = ICON_MAP[item.icon] || Sparkles;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ type: 'spring', stiffness: 170, damping: 22 }}
                  className="timeline-card-row"
                  style={{
                    position: 'relative',
                    display: 'flex',
                    justifyContent: isLeft ? 'flex-start' : 'flex-end',
                    paddingRight: isLeft ? 'calc(50% + 36px)' : 0,
                    paddingLeft: isLeft ? 0 : 'calc(50% + 36px)',
                  }}
                >
                  {/* Center Dot */}
                  <div
                    className="timeline-node-dot"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: 42,
                      height: 42,
                      borderRadius: '50%',
                      background: '#ffffff',
                      border: '2.5px solid #ff9bc3',
                      boxShadow: '0 6px 18px rgba(232, 134, 178, 0.35)',
                      display: 'grid',
                      placeItems: 'center',
                      zIndex: 4,
                    }}
                  >
                    <IconComp size={18} color="#d64f8a" />
                  </div>

                  {/* Story Card */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="glass-panel"
                    style={{
                      width: '100%',
                      padding: '24px 24px 22px',
                      borderColor: '#ffc6dc',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        flexWrap: 'wrap',
                        marginBottom: 10,
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: '#b84982',
                        }}
                      >
                        {item.chapter} • {item.date}
                      </span>
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          padding: '3px 10px',
                          borderRadius: 999,
                          background: '#ffeef6',
                          border: '1px solid #ffc6dc',
                          color: '#9d2b6b',
                        }}
                      >
                        {item.tag}
                      </span>
                    </div>

                    <h3
                      className="font-display"
                      style={{
                        fontSize: '1.3rem',
                        color: '#482158',
                        marginBottom: 10,
                        fontWeight: 800,
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        fontSize: '0.96rem',
                        color: '#6b477a',
                        fontWeight: 600,
                        marginBottom: 10,
                      }}
                    >
                      “{item.englishCaption}”
                    </p>

                    <p
                      className="font-hand"
                      style={{
                        fontSize: '1.42rem',
                        color: '#c94682',
                        lineHeight: 1.3,
                        fontWeight: 700,
                      }}
                    >
                      {item.tanglishCaption}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
