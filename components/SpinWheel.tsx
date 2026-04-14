'use client';

import { useState, useRef } from 'react';

const ACTIVITIES = [
  { label: 'People Watch', emoji: '👀', color: '#8B5CF6' },
  { label: 'Make Friends', emoji: '🤝', color: '#EC4899' },
  { label: 'Dance Practice', emoji: '💃', color: '#F59E0B' },
  { label: 'Selfie Time', emoji: '🤳', color: '#10B981' },
  { label: 'Merch Hunt', emoji: '👕', color: '#3B82F6' },
  { label: 'Snack Run', emoji: '🍕', color: '#EF4444' },
  { label: 'Sing Warm-Up', emoji: '🎤', color: '#06B6D4' },
  { label: 'Story Time', emoji: '📸', color: '#84CC16' },
];

export default function SpinWheel() {
  const [rotation, setRotation] = useState<number>(0);
  const [spinning, setSpinning] = useState<boolean>(false);
  const [result, setResult] = useState<{ label: string; emoji: string } | null>(null);
  const rotationRef = useRef<number>(0);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    const extraSpins = 5 + Math.floor(Math.random() * 5);
    const degrees = extraSpins * 360 + Math.floor(Math.random() * 360);
    const newRotation = rotationRef.current + degrees;
    rotationRef.current = newRotation;
    setRotation(newRotation);

    setTimeout(() => {
      const segmentAngle = 360 / ACTIVITIES.length;
      const normalizedAngle = ((newRotation % 360) + 360) % 360;
      const index = Math.floor((360 - normalizedAngle) / segmentAngle) % ACTIVITIES.length;
      setResult(ACTIVITIES[index]);
      setSpinning(false);
    }, 3500);
  };

  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 10;
  const segmentAngle = (2 * Math.PI) / ACTIVITIES.length;

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-1">
          🎡 Spin the Wheel
        </h2>
        <p className="text-purple-200/70">Let fate decide your next adventure!</p>
      </div>

      <div className="relative" style={{ width: size, height: size }}>
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
          <div className="w-0 h-0 border-l-8 border-r-8 border-b-16 border-l-transparent border-r-transparent border-b-yellow-400" style={{ borderBottomWidth: '24px' }} />
        </div>

        <svg
          width={size}
          height={size}
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 3.5s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none',
          }}
        >
          {ACTIVITIES.map((activity, i) => {
            const startAngle = i * segmentAngle - Math.PI / 2;
            const endAngle = startAngle + segmentAngle;
            const x1 = cx + radius * Math.cos(startAngle);
            const y1 = cy + radius * Math.sin(startAngle);
            const x2 = cx + radius * Math.cos(endAngle);
            const y2 = cy + radius * Math.sin(endAngle);
            const midAngle = startAngle + segmentAngle / 2;
            const labelRadius = radius * 0.65;
            const lx = cx + labelRadius * Math.cos(midAngle);
            const ly = cy + labelRadius * Math.sin(midAngle);

            return (
              <g key={i}>
                <path
                  d={`M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`}
                  fill={activity.color}
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="2"
                />
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="11"
                  fontWeight="bold"
                  transform={`rotate(${(midAngle * 180) / Math.PI + 90}, ${lx}, ${ly})`}
                >
                  {activity.emoji}
                </text>
                <text
                  x={lx}
                  y={ly + 13}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="9"
                  fontWeight="bold"
                  transform={`rotate(${(midAngle * 180) / Math.PI + 90}, ${lx}, ${ly + 13})`}
                >
                  {activity.label}
                </text>
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r={20} fill="#1F1033" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
          <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize="14">
            🎵
          </text>
        </svg>
      </div>

      <button
        onClick={spin}
        disabled={spinning}
        className={`px-8 py-4 rounded-full font-black text-xl transition-all duration-200 ${
          spinning
            ? 'bg-purple-800/50 text-purple-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:scale-110 hover:shadow-2xl shadow-purple-500/50 shadow-lg'
        }`}
      >
        {spinning ? '🌀 Spinning...' : '🎡 SPIN!'}
      </button>

      {result && (
        <div className="card-glow bg-gradient-to-br from-purple-900/60 to-pink-900/60 border border-purple-500/30 rounded-2xl p-6 text-center animate-bounce">
          <div className="text-6xl mb-2">{result.emoji}</div>
          <p className="text-white font-black text-2xl">{result.label}</p>
          <p className="text-purple-200/70 text-sm mt-1">That&apos;s your mission! Go do it! 🚀</p>
        </div>
      )}

      {/* All Options */}
      <div className="w-full max-w-md">
        <h3 className="text-purple-300 font-bold text-sm mb-3 text-center">All Possible Activities</h3>
        <div className="grid grid-cols-2 gap-2">
          {ACTIVITIES.map((act) => (
            <div
              key={act.label}
              className="flex items-center gap-2 bg-white/5 rounded-xl px-3 py-2 text-sm text-purple-200"
            >
              <span className="text-lg">{act.emoji}</span>
              <span>{act.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
