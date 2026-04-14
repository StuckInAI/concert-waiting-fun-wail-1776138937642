'use client';

import { useState } from 'react';

type Activity = {
  id: number;
  category: string;
  title: string;
  desc: string;
  emoji: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  time: string;
  solo: boolean;
  group: boolean;
};

const ALL_ACTIVITIES: Activity[] = [
  {
    id: 1,
    category: 'Social',
    title: 'Compliment Bingo',
    desc: 'Give genuine compliments to 5 strangers about their concert outfit. Watch their faces light up!',
    emoji: '💬',
    difficulty: 'Easy',
    time: '10 min',
    solo: true,
    group: true,
  },
  {
    id: 2,
    category: 'Creative',
    title: 'Crowd Portrait',
    desc: 'Draw a quick sketch of the crowd scene around you. Stick figures totally count!',
    emoji: '✏️',
    difficulty: 'Easy',
    time: '15 min',
    solo: true,
    group: false,
  },
  {
    id: 3,
    category: 'Social',
    title: 'Guess the Opener',
    desc: 'Poll everyone around you on what song they think the opening act will start with.',
    emoji: '🎤',
    difficulty: 'Easy',
    time: '5 min',
    solo: false,
    group: true,
  },
  {
    id: 4,
    category: 'Active',
    title: 'Merch Fashion Show',
    desc: 'Scout the coolest merch in the crowd and rate outfits (in your head!) 1–10.',
    emoji: '👕',
    difficulty: 'Easy',
    time: '20 min',
    solo: true,
    group: true,
  },
  {
    id: 5,
    category: 'Creative',
    title: 'Write a Review',
    desc: 'Write a fake Yelp review of the venue right now — be dramatic and hilarious!',
    emoji: '⭐',
    difficulty: 'Easy',
    time: '10 min',
    solo: true,
    group: false,
  },
  {
    id: 6,
    category: 'Game',
    title: 'Two Truths One Lie',
    desc: 'Play Two Truths One Lie with the strangers standing next to you at the barrier.',
    emoji: '🤔',
    difficulty: 'Medium',
    time: '15 min',
    solo: false,
    group: true,
  },
  {
    id: 7,
    category: 'Active',
    title: 'Setlist Prediction',
    desc: 'Write down your predicted setlist. Compare it to the actual one at the end!',
    emoji: '📝',
    difficulty: 'Medium',
    time: '15 min',
    solo: true,
    group: true,
  },
  {
    id: 8,
    category: 'Social',
    title: 'Friendship Bracelets',
    desc: 'Make a quick friendship bracelet from your spare hair ties or grab some beads from the merch stand!',
    emoji: '🧶',
    difficulty: 'Medium',
    time: '20 min',
    solo: false,
    group: true,
  },
  {
    id: 9,
    category: 'Creative',
    title: 'Concert Playlist',
    desc: 'Build the ultimate pregame playlist for this artist. What gets you hyped?',
    emoji: '🎵',
    difficulty: 'Easy',
    time: '15 min',
    solo: true,
    group: false,
  },
  {
    id: 10,
    category: 'Game',
    title: 'Name That Tune',
    desc: 'Hum a song, see if your friends can guess it in under 10 seconds!',
    emoji: '🎶',
    difficulty: 'Easy',
    time: '10 min',
    solo: false,
    group: true,
  },
  {
    id: 11,
    category: 'Active',
    title: 'Hydration Challenge',
    desc: 'Drink a full bottle of water before the show starts. Your future self will thank you during the mosh pit!',
    emoji: '💧',
    difficulty: 'Easy',
    time: '5 min',
    solo: true,
    group: true,
  },
  {
    id: 12,
    category: 'Creative',
    title: 'Sign Making',
    desc: 'Use your phone notes to design the perfect sign for the artist to notice you!',
    emoji: '📱',
    difficulty: 'Easy',
    time: '10 min',
    solo: true,
    group: false,
  },
  {
    id: 13,
    category: 'Social',
    title: 'Spot the Super Fan',
    desc: 'Find the biggest fan in your section. How many clues can you spot? (Merch, signs, face paint!)',
    emoji: '🕵️',
    difficulty: 'Easy',
    time: '5 min',
    solo: true,
    group: true,
  },
  {
    id: 14,
    category: 'Game',
    title: 'Trivia Battle',
    desc: 'Quiz each other on facts about the artist. Who knows the most deep cuts?',
    emoji: '🏆',
    difficulty: 'Hard',
    time: '20 min',
    solo: false,
    group: true,
  },
  {
    id: 15,
    category: 'Active',
    title: 'Dance Warm-Up',
    desc: 'Stretch and do a little dance warm-up. Your legs will thank you during the 3-hour set!',
    emoji: '💃',
    difficulty: 'Easy',
    time: '5 min',
    solo: true,
    group: true,
  },
];

const CATEGORIES = ['All', 'Social', 'Creative', 'Game', 'Active'];
const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];

export default function ActivityCard() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [soloOnly, setSoloOnly] = useState<boolean>(false);
  const [groupOnly, setGroupOnly] = useState<boolean>(false);
  const [done, setDone] = useState<Set<number>>(new Set());

  const filtered = ALL_ACTIVITIES.filter((a) => {
    if (selectedCategory !== 'All' && a.category !== selectedCategory) return false;
    if (selectedDifficulty !== 'All' && a.difficulty !== selectedDifficulty) return false;
    if (soloOnly && !a.solo) return false;
    if (groupOnly && !a.group) return false;
    return true;
  });

  const toggleDone = (id: number) => {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const difficultyColor = (d: string) => {
    if (d === 'Easy') return 'text-green-400 bg-green-900/30';
    if (d === 'Medium') return 'text-yellow-400 bg-yellow-900/30';
    return 'text-red-400 bg-red-900/30';
  };

  return (
    <div>
      <div className="text-center mb-6">
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400 mb-1">
          🎉 Activity Ideas
        </h2>
        <p className="text-purple-200/70">Fun things to do while you wait!</p>
      </div>

      {/* Filters */}
      <div className="bg-white/5 rounded-2xl p-4 mb-6 space-y-3">
        <div>
          <p className="text-purple-300 text-xs font-semibold mb-2">CATEGORY</p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-pink-500 text-white'
                    : 'bg-white/10 text-purple-200 hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-purple-300 text-xs font-semibold mb-2">DIFFICULTY</p>
          <div className="flex flex-wrap gap-2">
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDifficulty(d)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                  selectedDifficulty === d
                    ? 'bg-pink-500 text-white'
                    : 'bg-white/10 text-purple-200 hover:bg-white/20'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={soloOnly}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSoloOnly(e.target.checked)}
              className="rounded"
            />
            <span className="text-purple-200 text-sm">Solo only</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={groupOnly}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGroupOnly(e.target.checked)}
              className="rounded"
            />
            <span className="text-purple-200 text-sm">Group only</span>
          </label>
        </div>
      </div>

      <p className="text-purple-400 text-sm mb-4">
        {filtered.length} activities found • {done.size} completed 🏆
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((activity) => (
          <div
            key={activity.id}
            className={`card-glow border rounded-2xl p-5 transition-all duration-200 ${
              done.has(activity.id)
                ? 'bg-green-900/20 border-green-500/30 opacity-70'
                : 'bg-white/5 border-white/10 hover:border-purple-500/30'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 flex-1">
                <span className="text-3xl">{activity.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="text-white font-bold">{activity.title}</h3>
                    {done.has(activity.id) && <span className="text-green-400 text-sm">✓ Done!</span>}
                  </div>
                  <p className="text-purple-200/70 text-sm leading-relaxed mb-3">{activity.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColor(activity.difficulty)}`}>
                      {activity.difficulty}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-purple-900/40 text-purple-300">
                      ⏱ {activity.time}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-900/40 text-blue-300">
                      {activity.category}
                    </span>
                    {activity.solo && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-purple-200">Solo ✓</span>
                    )}
                    {activity.group && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-purple-200">Group ✓</span>
                    )}
                  </div>
                </div>
              </div>
              <button
                onClick={() => toggleDone(activity.id)}
                className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                  done.has(activity.id)
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'border-purple-500/50 text-purple-500 hover:border-purple-400 hover:text-purple-300'
                }`}
              >
                ✓
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-purple-400">
          <p className="text-4xl mb-3">🤷</p>
          <p>No activities match your filters. Try loosening them up!</p>
        </div>
      )}
    </div>
  );
}
