'use client';

import { useState } from 'react';

type Game = 'menu' | 'reaction' | 'memory' | 'trivia';

const TRIVIA: Array<{ question: string; answers: string[]; correct: number }> = [
  {
    question: 'What does a "mosh pit" typically involve?',
    answers: ['Aggressive dancing & pushing', 'Standing still quietly', 'Sitting in a circle', 'Eating snacks'],
    correct: 0,
  },
  {
    question: 'What is the term for when a performer jumps into the crowd?',
    answers: ['Stage fright', 'Crowd surfing', 'Encore diving', 'Fan launch'],
    correct: 1,
  },
  {
    question: 'What does it mean when a crowd chants "One more song!"?',
    answers: ["They're bored", 'They want an encore', 'They want to leave', 'They want food'],
    correct: 1,
  },
  {
    question: 'Which item is commonly waved at concerts?',
    answers: ['Umbrellas', 'Flags', 'Lighters / Phone lights', 'Newspapers'],
    correct: 2,
  },
  {
    question: 'What is a "setlist"?',
    answers: ['A seating chart', 'The list of songs performed', 'A VIP pass list', 'Stage equipment list'],
    correct: 1,
  },
  {
    question: 'What is backstage access called?',
    answers: ['Front Row Pass', 'Backstage Badge', 'All Access Pass', 'VIP Lanyard'],
    correct: 2,
  },
  {
    question: 'What does GA stand for at a concert?',
    answers: ['Grand Arena', 'General Admission', 'Guest Area', 'Guitar Amplifier'],
    correct: 1,
  },
  {
    question: 'What is a "tour rider"?',
    answers: ['The tour bus driver', 'A list of artist requirements', 'A fan club member', 'A roadie job title'],
    correct: 1,
  },
];

const MEMORY_EMOJIS = ['🎵', '🎸', '🥁', '🎤', '🎹', '🎺', '🎻', '🪗'];

export default function QuickGame() {
  const [game, setGame] = useState<Game>('menu');

  return (
    <div>
      <div className="text-center mb-6">
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 mb-1">
          🎮 Quick Games
        </h2>
        <p className="text-purple-200/70">Play right now, no downloads needed!</p>
      </div>

      {game === 'menu' && <GameMenu onSelect={setGame} />}
      {game === 'reaction' && <ReactionGame onBack={() => setGame('menu')} />}
      {game === 'memory' && <MemoryGame onBack={() => setGame('menu')} />}
      {game === 'trivia' && <TriviaGame onBack={() => setGame('menu')} />}
    </div>
  );
}

function GameMenu({ onSelect }: { onSelect: (game: Game) => void }) {
  const games = [
    {
      id: 'reaction' as Game,
      emoji: '⚡',
      title: 'Reaction Test',
      desc: 'How fast are your reflexes? Click as fast as you can!',
      color: 'from-yellow-900/40 to-orange-900/40',
      border: 'border-yellow-500/20',
    },
    {
      id: 'memory' as Game,
      emoji: '🧠',
      title: 'Music Memory',
      desc: 'Match the music emoji pairs. How good is your memory?',
      color: 'from-purple-900/40 to-blue-900/40',
      border: 'border-purple-500/20',
    },
    {
      id: 'trivia' as Game,
      emoji: '🏆',
      title: 'Concert Trivia',
      desc: 'Test your concert knowledge with fun trivia questions!',
      color: 'from-pink-900/40 to-rose-900/40',
      border: 'border-pink-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {games.map((g) => (
        <button
          key={g.id}
          onClick={() => onSelect(g.id)}
          className={`card-glow bg-gradient-to-br ${g.color} border ${g.border} rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}
        >
          <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{g.emoji}</div>
          <h3 className="text-white font-bold text-lg mb-2">{g.title}</h3>
          <p className="text-purple-200/70 text-sm">{g.desc}</p>
        </button>
      ))}
    </div>
  );
}

function ReactionGame({ onBack }: { onBack: () => void }) {
  const [state, setState] = useState<'waiting' | 'ready' | 'clicked' | 'tooEarly'>('waiting');
  const [startTime, setStartTime] = useState<number>(0);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(null);
  const timerRef = useState<ReturnType<typeof setTimeout> | null>(null);

  const start = () => {
    setState('waiting');
    setReactionTime(null);
    const delay = 1500 + Math.random() * 3000;
    const t = setTimeout(() => {
      setState('ready');
      setStartTime(Date.now());
    }, delay);
    timerRef[1](t);
    setState('waiting');
  };

  const handleClick = () => {
    if (state === 'ready') {
      const time = Date.now() - startTime;
      setReactionTime(time);
      setBest((prev) => (prev === null ? time : Math.min(prev, time)));
      setState('clicked');
      if (timerRef[0]) clearTimeout(timerRef[0]);
    } else if (state === 'waiting') {
      setState('tooEarly');
      if (timerRef[0]) clearTimeout(timerRef[0]);
    }
  };

  const getRating = (ms: number) => {
    if (ms < 200) return { label: '🔥 Superhuman!', color: 'text-yellow-400' };
    if (ms < 300) return { label: '⚡ Lightning fast!', color: 'text-green-400' };
    if (ms < 400) return { label: '👍 Pretty good!', color: 'text-blue-400' };
    if (ms < 600) return { label: '😊 Average', color: 'text-purple-400' };
    return { label: '🐢 A bit slow...', color: 'text-orange-400' };
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <button onClick={onBack} className="self-start text-purple-400 hover:text-purple-200 text-sm flex items-center gap-1">
        ← Back to Games
      </button>
      <h3 className="text-2xl font-bold text-white">⚡ Reaction Test</h3>
      {best !== null && (
        <p className="text-yellow-400 text-sm">Personal Best: {best}ms</p>
      )}
      <button
        onClick={state === 'waiting' ? handleClick : state === 'ready' ? handleClick : start}
        className={`w-64 h-64 rounded-full text-2xl font-black transition-all duration-200 ${
          state === 'ready'
            ? 'bg-green-500 hover:bg-green-400 text-white scale-110 animate-pulse'
            : state === 'tooEarly'
            ? 'bg-red-600 text-white'
            : state === 'clicked'
            ? 'bg-blue-600 text-white'
            : 'bg-purple-700 hover:bg-purple-600 text-white'
        }`}
      >
        {state === 'waiting' && '👀 Wait for green...'}
        {state === 'ready' && '🟢 CLICK NOW!'}
        {state === 'tooEarly' && '❌ Too early! Tap to retry'}
        {state === 'clicked' && reactionTime !== null && (
          <span>
            {reactionTime}ms
            <br />
            <span className="text-lg">{getRating(reactionTime).label}</span>
          </span>
        )}
      </button>
      {state === 'waiting' && (
        <p className="text-purple-300 text-sm">Tap the button to start, then wait for green!</p>
      )}
      {(state === 'clicked' || state === 'tooEarly') && (
        <button
          onClick={start}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold px-6 py-3 rounded-full hover:scale-105 transition-transform"
        >
          Try Again!
        </button>
      )}
    </div>
  );
}

function MemoryGame({ onBack }: { onBack: () => void }) {
  const shuffle = () => {
    const pairs = [...MEMORY_EMOJIS, ...MEMORY_EMOJIS]
      .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
      .sort(() => Math.random() - 0.5);
    return pairs;
  };

  const [cards, setCards] = useState(() => shuffle());
  const [selected, setSelected] = useState<number[]>([]);
  const [locked, setLocked] = useState<boolean>(false);
  const [moves, setMoves] = useState<number>(0);
  const [won, setWon] = useState<boolean>(false);

  const flipCard = (index: number) => {
    if (locked || cards[index].flipped || cards[index].matched) return;
    const newCards = [...cards];
    newCards[index] = { ...newCards[index], flipped: true };
    setCards(newCards);
    const newSelected = [...selected, index];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const [a, b] = newSelected;
      if (newCards[a].emoji === newCards[b].emoji) {
        const matched = newCards.map((c, i) =>
          i === a || i === b ? { ...c, matched: true } : c
        );
        setCards(matched);
        setSelected([]);
        setLocked(false);
        if (matched.every((c) => c.matched)) setWon(true);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) =>
              i === a || i === b ? { ...c, flipped: false } : c
            )
          );
          setSelected([]);
          setLocked(false);
        }, 800);
      }
    }
  };

  const reset = () => {
    setCards(shuffle());
    setSelected([]);
    setLocked(false);
    setMoves(0);
    setWon(false);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <button onClick={onBack} className="self-start text-purple-400 hover:text-purple-200 text-sm flex items-center gap-1">
        ← Back to Games
      </button>
      <h3 className="text-2xl font-bold text-white">🧠 Music Memory</h3>
      <p className="text-purple-300 text-sm">Moves: {moves}</p>
      {won && (
        <div className="bg-green-900/40 border border-green-500/30 rounded-2xl p-4 text-center">
          <p className="text-green-400 font-black text-xl">🎉 You won in {moves} moves!</p>
          <button onClick={reset} className="mt-2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold">
            Play Again
          </button>
        </div>
      )}
      <div className="grid grid-cols-4 gap-3">
        {cards.map((card, i) => (
          <button
            key={card.id}
            onClick={() => flipCard(i)}
            className={`w-16 h-16 md:w-20 md:h-20 rounded-xl text-3xl flex items-center justify-center transition-all duration-300 font-bold ${
              card.flipped || card.matched
                ? card.matched
                  ? 'bg-green-700/60 border-2 border-green-500'
                  : 'bg-purple-700/60 border-2 border-purple-500'
                : 'bg-white/10 border-2 border-white/20 hover:bg-white/20 cursor-pointer'
            }`}
          >
            {card.flipped || card.matched ? card.emoji : '🎵'}
          </button>
        ))}
      </div>
      {!won && (
        <button onClick={reset} className="text-purple-400 hover:text-purple-200 text-sm mt-2">
          Reset Game
        </button>
      )}
    </div>
  );
}

function TriviaGame({ onBack }: { onBack: () => void }) {
  const [index, setIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState<boolean>(false);

  const questions = TRIVIA;
  const current = questions[index];

  const answer = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === current.correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const reset = () => {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="flex flex-col items-center gap-6">
        <button onClick={onBack} className="self-start text-purple-400 hover:text-purple-200 text-sm">
          ← Back to Games
        </button>
        <div className="text-center">
          <div className="text-7xl mb-4">{pct >= 70 ? '🏆' : pct >= 40 ? '😊' : '😅'}</div>
          <h3 className="text-3xl font-black text-white mb-2">Quiz Complete!</h3>
          <p className="text-purple-200 text-lg">
            You scored <span className="text-yellow-400 font-bold">{score}/{questions.length}</span>
          </p>
          <p className="text-purple-300 text-sm mt-1">
            {pct >= 70 ? 'Concert pro! 🤘' : pct >= 40 ? 'Not bad! Keep going!' : "Time to go to more concerts!"}
          </p>
        </div>
        <button
          onClick={reset}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold px-8 py-3 rounded-full hover:scale-105 transition-transform"
        >
          Try Again!
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 max-w-lg mx-auto">
      <button onClick={onBack} className="self-start text-purple-400 hover:text-purple-200 text-sm">
        ← Back to Games
      </button>
      <div className="w-full flex justify-between text-sm text-purple-300">
        <span>Question {index + 1} of {questions.length}</span>
        <span>Score: {score} 🏆</span>
      </div>
      <div className="w-full bg-white/10 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${((index) / questions.length) * 100}%` }}
        />
      </div>
      <div className="card-glow bg-white/5 border border-white/10 rounded-2xl p-6 w-full">
        <p className="text-white font-bold text-lg text-center">{current.question}</p>
      </div>
      <div className="grid grid-cols-1 gap-3 w-full">
        {current.answers.map((ans, i) => (
          <button
            key={i}
            onClick={() => answer(i)}
            className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all ${
              selected === null
                ? 'bg-white/10 text-purple-200 hover:bg-white/20 hover:text-white'
                : i === current.correct
                ? 'bg-green-600/50 border-2 border-green-500 text-white'
                : selected === i
                ? 'bg-red-600/50 border-2 border-red-500 text-white'
                : 'bg-white/5 text-purple-400'
            }`}
          >
            <span className="mr-2">{['A', 'B', 'C', 'D'][i]}.</span>{ans}
          </button>
        ))}
      </div>
      {selected !== null && (
        <button
          onClick={next}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold px-8 py-3 rounded-full hover:scale-105 transition-transform"
        >
          {index + 1 >= questions.length ? 'See Results!' : 'Next Question →'}
        </button>
      )}
    </div>
  );
}
