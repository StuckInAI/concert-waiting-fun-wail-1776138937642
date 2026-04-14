'use client';

import { useState } from 'react';

type Mood = {
  id: string;
  label: string;
  emoji: string;
  color: string;
  activities: string[];
  tip: string;
};

const MOODS: Mood[] = [
  {
    id: 'hyped',
    label: 'HYPED 🔥',
    emoji: '🔥',
    color: 'from-orange-500 to-red-500',
    activities: [
      'Start a wave in your section',
      'Learn the chants and sing along',
      'Make friends with everyone around you',
      'Do a warm-up dance routine',
      'See how loud you can cheer',
    ],
    tip: "You're a concert MVP! Channel that energy into the crowd 🤘",
  },
  {
    id: 'chill',
    label: 'Chill 😌',
    emoji: '😌',
    color: 'from-blue-500 to-cyan-500',
    activities: [
      'Find a great spot and people-watch',
      'Enjoy the opening act with fresh ears',
      'Write a text to the friend who introduced you to this artist',
      'Take aesthetic photos of the venue',
      'Plan your post-concert snack run',
    ],
    tip: 'Good energy! Sometimes watching the vibe is just as fun 🌊',
  },
  {
    id: 'nervous',
    label: 'Nervous 😬',
    emoji: '😬',
    color: 'from-yellow-500 to-amber-500',
    activities: [
      'Take 5 deep breaths and enjoy the anticipation',
      'Hype yourself up with the artist\'s best song on headphones',
      'Chat with a stranger — they\'re nervous too!',
      'Focus on something fun around you',
      'Remind yourself: this is going to be amazing!',
    ],
    tip: "Concert nerves are just excitement in disguise! You've got this 💛",
  },
  {
    id: 'bored',
    label: 'Bored 😴',
    emoji: '😴',
    color: 'from-purple-500 to-violet-500',
    activities: [
      'Play the Spin Wheel for something random to do',
      'Challenge someone to Concert Bingo',
      'Make up a backstory for 3 strangers you can see',
      'Start a game of 20 Questions with your crew',
      'Explore a part of the venue you haven\'t seen yet',
    ],
    tip: "You're here! That's already a win. Time to make your own fun 🎲",
  },
  {
    id: 'social',
    label: 'Social 🤩',
    emoji: '🤩',
    color: 'from-pink-500 to-rose-500',
    activities: [
      'Compliment 5 outfits around you',
      'Start a conversation about your favourite song',
      'Take group photos with new friends',
      'Organise a mini trivia game with your group',
      'Coordinate matching poses for a group shot',
    ],
    tip: 'Social butterfly! Concerts are the best place to make lifelong friends 🦋',
  },
  {
    id: 'creative',
    label: 'Creative 🎨',
    emoji: '🎨',
    color: 'from-green-500 to-teal-500',
    activities: [
      'Sketch the stage setup or crowd',
      'Write a poem about the atmosphere',
      'Come up with your own setlist prediction',
      'Design a fake tour poster in your notes',
      'Write a rave review of the venue smell',
    ],
    tip: 'Your creative eye will make this concert unforgettable 🌟',
  },
];

export default function MoodPicker() {
  const [selected, setSelected] = useState<Mood | null>(null);
  const [doneActivities, setDoneActivities] = useState<Set<number>>(new Set());

  const toggleActivity = (i: number) => {
    setDoneActivities((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const selectMood = (mood: Mood) => {
    setSelected(mood);
    setDoneActivities(new Set());
  };

  return (
    <div>
      <div className="text-center mb-6">
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-1">
          😎 Mood Matcher
        </h2>
        <p className="text-purple-200/70">Tell us your vibe, get personalized activities!</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        {MOODS.map((mood) => (
          <button
            key={mood.id}
            onClick={() => selectMood(mood)}
            className={`rounded-2xl p-4 font-bold transition-all duration-200 hover:scale-105 ${
              selected?.id === mood.id
                ? `bg-gradient-to-br ${mood.color} text-white shadow-lg scale-105`
                : 'bg-white/10 text-purple-200 hover:bg-white/20'
            }`}
          >
            <div className="text-3xl mb-1">{mood.emoji}</div>
            <div className="text-sm">{mood.label}</div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="space-y-4">
          <div className={`bg-gradient-to-br ${selected.color} bg-opacity-20 rounded-2xl p-5`} style={{ background: 'rgba(255,255,255,0.05)' }}>
            <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${selected.color} text-white text-sm font-bold px-3 py-1 rounded-full mb-3`}>
              {selected.emoji} {selected.label} Activities
            </div>
            <ul className="space-y-3">
              {selected.activities.map((act, i) => (
                <li key={i} className="flex items-center gap-3">
                  <button
                    onClick={() => toggleActivity(i)}
                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs transition-all ${
                      doneActivities.has(i)
                        ? `bg-gradient-to-r ${selected.color} border-transparent text-white`
                        : 'border-purple-500/50 text-transparent hover:border-purple-400'
                    }`}
                  >
                    ✓
                  </button>
                  <span className={`text-sm ${doneActivities.has(i) ? 'line-through text-purple-400/50' : 'text-purple-100'}`}>
                    {act}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <p className="text-purple-200 text-sm">
              <span className="text-yellow-400 font-bold">💡 Tip: </span>
              {selected.tip}
            </p>
          </div>

          {doneActivities.size > 0 && (
            <div className="text-center">
              <p className="text-green-400 font-semibold">
                🎉 {doneActivities.size} of {selected.activities.length} activities done!
              </p>
            </div>
          )}
        </div>
      )}

      {!selected && (
        <div className="text-center py-8 text-purple-400/60">
          <p className="text-4xl mb-3">☝️</p>
          <p>Pick your mood to get personalized activity suggestions!</p>
        </div>
      )}
    </div>
  );
}
