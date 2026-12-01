import React from 'react';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';

/**
 * Cute floating blush-white music & audio control pill.
 */
export default function MusicPlayer({
  isPlaying,
  isMuted,
  volume,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
}) {
  return (
    <aside
      aria-label="Background music player"
      className="glass-panel glass-hud"
      style={{
        position: 'fixed',
        bottom: 18,
        right: 18,
        zIndex: 75,
        padding: '10px 14px',
        borderRadius: 999,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        border: '1.5px solid rgba(255, 166, 204, 0.65)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          color: '#a33572',
          fontSize: '0.8rem',
          fontWeight: 700,
        }}
      >
        <Music size={15} color="#e25f95" />
        <span className="music-label-text">Sweet Melody</span>
      </div>

      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        style={iconBtnStyle}
      >
        {isPlaying ? <Pause size={15} /> : <Play size={15} />}
      </button>

      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        style={iconBtnStyle}
      >
        {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </button>

      <input
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={isMuted ? 0 : volume}
        onChange={(e) => onVolumeChange(e.target.value)}
        aria-label="Music volume"
        style={{
          width: 68,
          accentColor: '#e25f95',
          cursor: 'pointer',
        }}
      />

      <style>{`
        @media (max-width: 520px) {
          .music-label-text { display: none; }
        }
      `}</style>
    </aside>
  );
}

const iconBtnStyle = {
  width: 32,
  height: 32,
  borderRadius: '50%',
  border: '1.5px solid rgba(255, 166, 204, 0.65)',
  background: '#ffeaf3',
  color: '#a33572',
  display: 'grid',
  placeItems: 'center',
  cursor: 'pointer',
};
