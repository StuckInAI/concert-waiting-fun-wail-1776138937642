'use client';

import { useState, useEffect } from 'react';
import SpinWheel from '@/components/SpinWheel';
import ActivityCard from '@/components/ActivityCard';
import QuickGame from '@/components/QuickGame';
import SetlistBingo from '@/components/SetlistBingo';
import MoodPicker from '@/components/MoodPicker';
import Confetti from '@/components/Confetti';

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const [floatingNotes, setFloatingNotes] = useState<Array<{ id: number; x: number; emoji: string; delay: number }>>([]);

  useEffect(() => {
    const notes = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      emoji: ['🎵', '🎶', '🎸', '🥁', '🎤', '🎹', '🎺', '🎻'][Math.floor(Math.random() * 8)],
      delay: Math.random() * 5,
    }));
    setFloatingNotes(notes);
  }, []);

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const sections = [
    { id: 'home', label: '🏠 Home', emoji: '🏠' },
    { id: 'wheel', label: '🎡 Spin Wheel', emoji: '🎡' },
    { id: 'activities', label: '🎉 Activities', emoji: '🎉' },
    { id: 'games', label: '🎮 Games', emoji: '🎮' },
    { id: 'bingo', label: '🎰 Bingo', emoji: '🎰' },
    { id: 'mood', label: '😎 Mood', emoji: '😎' },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Floating music notes background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {floatingNotes.map((note) => (
          <div
            key={note.id}
            className="absolute text-2xl opacity-10 animate-bounce"
            style={{
              left: `${note.x}%`,
              bottom: '-50px',
              animationDuration: `${3 + note.delay}s`,
              animationDelay: `${note.delay}s`,
            }}
          >
            {note.emoji}
          </div>
        ))}
      </div>

      {showConfetti && <Confetti />}

      {/* Header */}
      <header className="relative z-10 pt-8 pb-4 px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-purple-900/40 border border-purple-500/30 rounded-full px-4 py-1.5 mb-4">
          <span className="text-purple-300 text-sm font-medium animate-pulse">🔴 LIVE — Show starts soon!</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 neon-text mb-2">
          ConcertWait
        </h1>
        <p className="text-lg md:text-xl text-purple-200/80 max-w-xl mx-auto">
          Beat the boredom before the beat drops 🎶
        </p>
        <button
          onClick={triggerConfetti}
          className="mt-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold px-6 py-2 rounded-full text-sm hover:scale-105 transition-transform shadow-lg"
        >
          🎉 Hype Me Up!
        </button>
      </header>

      {/* Nav */}
      <nav className="relative z-10 flex overflow-x-auto scrollbar-hide gap-2 px-4 py-3 justify-center flex-wrap max-w-4xl mx-auto">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
              activeSection === section.id
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                : 'bg-white/10 text-purple-200 hover:bg-white/20 hover:text-white'
            }`}
          >
            {section.label}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 py-6">
        {activeSection === 'home' && <HomeSection onNavigate={setActiveSection} />}
        {activeSection === 'wheel' && <SpinWheel />}
        {activeSection === 'activities' && <ActivityCard />}
        {activeSection === 'games' && <QuickGame />}
        {activeSection === 'bingo' && <SetlistBingo />}
        {activeSection === 'mood' && <MoodPicker />}
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-purple-400/60 text-sm">
        <p>Made with 🎵 for concert lovers everywhere</p>
        <p className="mt-1">Remember: The best part is still coming!</p>
      </footer>
    </div>
  );
}

function HomeSection({ onNavigate }: { onNavigate: (section: string) => void }) {
  const features = [
    {
      id: 'wheel',
      icon: '🎡',
      title: 'Spin the Wheel',
      desc: 'Let fate decide what you do next! Spin for a random activity.',
      color: 'from-purple-500 to-indigo-600',
      bg: 'from-purple-900/40 to-indigo-900/40',
    },
    {
      id: 'activities',
      icon: '🎉',
      title: 'Activity Ideas',
      desc: 'Browse fun things to do while you wait — solo or with friends!',
      color: 'from-pink-500 to-rose-600',
      bg: 'from-pink-900/40 to-rose-900/40',
    },
    {
      id: 'games',
      icon: '🎮',
      title: 'Quick Games',
      desc: 'Play simple games right in your browser — no downloads needed.',
      color: 'from-yellow-500 to-orange-600',
      bg: 'from-yellow-900/40 to-orange-900/40',
    },
    {
      id: 'bingo',
      icon: '🎰',
      title: 'Concert Bingo',
      desc: 'Classic concert bingo — spot these things during the show!',
      color: 'from-green-500 to-teal-600',
      bg: 'from-green-900/40 to-teal-900/40',
    },
    {
      id: 'mood',
      icon: '😎',
      title: 'Mood Matcher',
      desc: 'Tell us your vibe and get personalized concert activities!',
      color: 'from-cyan-500 to-blue-600',
      bg: 'from-cyan-900/40 to-blue-900/40',
    },
  ];

  return (
    <div>
      <div className="text-center mb-8">
        <p className="text-purple-200 text-lg">What do you want to do while you wait? 👇</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feat) => (
          <button
            key={feat.id}
            onClick={() => onNavigate(feat.id)}
            className={`card-glow bg-gradient-to-br ${feat.bg} border border-white/10 rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}
          >
            <div className={`text-4xl mb-3 group-hover:scale-110 transition-transform duration-200 inline-block`}>
              {feat.icon}
            </div>
            <h3 className={`text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${feat.color} mb-2`}>
              {feat.title}
            </h3>
            <p className="text-purple-200/70 text-sm leading-relaxed">{feat.desc}</p>
          </button>
        ))}
        {/* Fun Fact Card */}
        <div className="card-glow bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-white/10 rounded-2xl p-6">
          <div className="text-4xl mb-3">⚡</div>
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
            Fun Fact
          </h3>
          <p className="text-purple-200/70 text-sm leading-relaxed">
            The average concert-goer waits <span className="text-yellow-400 font-bold">45–90 minutes</span> before the
            main act performs. That&apos;s a LOT of time for fun! 🤘
          </p>
        </div>
      </div>

      {/* Tips Banner */}
      <div className="mt-8 bg-gradient-to-r from-pink-900/30 to-purple-900/30 border border-pink-500/20 rounded-2xl p-5">
        <h3 className="text-pink-300 font-bold text-lg mb-3">🔥 Top Tips for the Wait</h3>
        <ul className="space-y-2 text-purple-200/80 text-sm">
          <li className="flex items-start gap-2"><span className="text-yellow-400">★</span> Make friends with the people around you — you already have something in common!</li>
          <li className="flex items-start gap-2"><span className="text-yellow-400">★</span> Grab merch early before the lines get crazy long</li>
          <li className="flex items-start gap-2"><span className="text-yellow-400">★</span> Check out the opening act — they might become your new favourite band</li>
          <li className="flex items-start gap-2"><span className="text-yellow-400">★</span> Hydrate! Dancing is a workout. Drink water now, thank yourself later</li>
          <li className="flex items-start gap-2"><span className="text-yellow-400">★</span> Take a photo of where you parked / your meetup spot</li>
        </ul>
      </div>
    </div>
  );
}
