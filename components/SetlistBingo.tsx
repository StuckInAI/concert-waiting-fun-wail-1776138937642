'use client';

import { useState } from 'react';

const BINGO_ITEMS = [
  'Crowd surfing',
  'Mosh pit',
  'Phone flashlights',
  'Confetti drop',
  'Guitarist solo',
  'Artist on catwalk',
  'Ballad sing-along',
  'Pyrotechnics',
  'Smoke machine',
  'Band intro',
  'Drumstick thrown',
  'Security dancing',
  'FREE',
  'Merch plug',
  'Encore chant',
  'Emotional speech',
  'Fan sign noticed',
  'Acoustic surprise',
  'Stage dive',
  'Confetti cannons',
  'Costume change',
  'Duet with fan',
  'Dropped mic',
  'Rain effect',
  'Laser show',
];

function getBingoLines(marked: Set<number>): number[][] {
  const lines: number[][] = [];
  // Rows
  for (let r = 0; r < 5; r++) {
    lines.push([r * 5, r * 5 + 1, r * 5 + 2, r * 5 + 3, r * 5 + 4]);
  }
  // Cols
  for (let c = 0; c < 5; c++) {
    lines.push([c, c + 5, c + 10, c + 15, c + 20]);
  }
  // Diagonals
  lines.push([0, 6, 12, 18, 24]);
  lines.push([4, 8, 12, 16, 20]);
  return lines.filter((line) => line.every((i) => marked.has(i)));
}

export default function SetlistBingo() {
  const [marked, setMarked] = useState<Set<number>>(new Set([12]));
  const [celebrated, setCelebrated] = useState<boolean>(false);

  const toggle = (i: number) => {
    if (i === 12) return; // FREE space
    setMarked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const winningLines = getBingoLines(marked);
  const winningCells = new Set(winningLines.flat());
  const hasBingo = winningLines.length > 0;

  const reset = () => {
    setMarked(new Set([12]));
    setCelebrated(false);
  };

  if (hasBingo && !celebrated) {
    setCelebrated(true);
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400 mb-1">
          🎰 Concert Bingo
        </h2>
        <p className="text-purple-200/70">Mark things off as they happen during the show!</p>
      </div>

      {hasBingo && (
        <div className="bg-green-900/40 border border-green-500/30 rounded-2xl p-4 text-center animate-bounce">
          <p className="text-green-400 font-black text-2xl">🎉 BINGO! 🎉</p>
          <p className="text-green-300 text-sm mt-1">
            You got {winningLines.length} line{winningLines.length > 1 ? 's' : ''}!
          </p>
        </div>
      )}

      {/* BINGO Header */}
      <div className="grid grid-cols-5 gap-1 md:gap-2 w-full max-w-sm md:max-w-md">
        {['B', 'I', 'N', 'G', 'O'].map((letter) => (
          <div
            key={letter}
            className="flex items-center justify-center h-10 md:h-12 rounded-lg font-black text-xl md:text-2xl bg-gradient-to-b from-purple-600 to-purple-800 text-white"
          >
            {letter}
          </div>
        ))}

        {BINGO_ITEMS.map((item, i) => {
          const isMarked = marked.has(i);
          const isWinning = winningCells.has(i);
          const isFree = i === 12;

          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              className={`flex items-center justify-center h-14 md:h-16 rounded-lg text-center transition-all duration-200 text-xs font-semibold leading-tight px-0.5 ${
                isFree
                  ? 'bg-gradient-to-br from-yellow-500 to-orange-500 text-white cursor-default'
                  : isWinning
                  ? 'bg-gradient-to-br from-green-500 to-teal-500 text-white scale-105'
                  : isMarked
                  ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white'
                  : 'bg-white/10 text-purple-200 hover:bg-white/20 hover:text-white'
              }`}
            >
              <span className="text-center leading-tight">
                {isFree ? '⭐ FREE' : item}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex gap-4">
        <div className="text-center">
          <p className="text-purple-300 text-sm">Marked</p>
          <p className="text-2xl font-black text-white">{marked.size}</p>
        </div>
        <div className="w-px bg-white/10" />
        <div className="text-center">
          <p className="text-purple-300 text-sm">Bingos</p>
          <p className="text-2xl font-black text-white">{winningLines.length}</p>
        </div>
        <div className="w-px bg-white/10" />
        <div className="text-center">
          <p className="text-purple-300 text-sm">Remaining</p>
          <p className="text-2xl font-black text-white">{25 - marked.size}</p>
        </div>
      </div>

      <button
        onClick={reset}
        className="bg-white/10 text-purple-200 hover:bg-white/20 px-6 py-2 rounded-full text-sm font-medium transition-all"
      >
        Reset Board
      </button>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-purple-200/70 max-w-sm text-center">
        <p>💡 Tip: Open this page as soon as the show starts and mark items off as you spot them!</p>
      </div>
    </div>
  );
}
