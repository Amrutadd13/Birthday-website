import React from 'react';

export default function FloatingHearts() {
  // Pre-calculated deterministic floating hearts for smooth performance
  const hearts = [
    { id: 1, left: '6%', size: 'text-pink-400/40 text-xl', delay: '0s', duration: '14s' },
    { id: 2, left: '18%', size: 'text-purple-300/35 text-2xl', delay: '3s', duration: '18s' },
    { id: 3, left: '28%', size: 'text-rose-300/30 text-lg', delay: '7s', duration: '16s' },
    { id: 4, left: '42%', size: 'text-pink-300/25 text-3xl', delay: '2s', duration: '20s' },
    { id: 5, left: '65%', size: 'text-purple-400/30 text-xl', delay: '5s', duration: '15s' },
    { id: 6, left: '78%', size: 'text-rose-400/35 text-2xl', delay: '1s', duration: '17s' },
    { id: 7, left: '90%', size: 'text-pink-400/30 text-lg', delay: '8s', duration: '19s' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <style>{`
        @keyframes driftUp {
          0% {
            transform: translateY(105vh) scale(0.8) rotate(0deg);
            opacity: 0;
          }
          15% {
            opacity: 0.7;
          }
          85% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(-10vh) scale(1.15) rotate(25deg);
            opacity: 0;
          }
        }
      `}</style>

      {hearts.map((h) => (
        <span
          key={h.id}
          className={`absolute select-none ${h.size}`}
          style={{
            left: h.left,
            bottom: '-40px',
            animation: `driftUp ${h.duration} linear infinite`,
            animationDelay: h.delay,
            filter: 'drop-shadow(0 0 8px rgba(244,114,182,0.4))'
          }}
        >
          💖
        </span>
      ))}
    </div>
  );
}
