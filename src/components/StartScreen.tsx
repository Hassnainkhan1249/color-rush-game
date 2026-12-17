import { Sparkles, Trophy, Zap } from 'lucide-react';
import { haptics } from '../utils/haptics';

interface StartScreenProps {
  onStart: () => void;
  highScore: number;
}

export function StartScreen({ onStart, highScore }: StartScreenProps) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20 animate-fade-in">
      <div className="text-center space-y-6">
        {/* Title */}
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500">
              Color Rush
            </h1>
            <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          <p className="text-xl text-white/80">The Ultimate Reflex Challenge</p>
        </div>

        {/* High Score */}
        {highScore > 0 && (
          <div className="flex items-center justify-center gap-2 bg-yellow-500/20 border border-yellow-500/50 rounded-xl p-4">
            <Trophy className="w-6 h-6 text-yellow-400" />
            <span className="text-2xl font-bold text-yellow-400">
              High Score: {highScore}
            </span>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-white/5 rounded-xl p-6 space-y-4 text-left">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Zap className="w-6 h-6 text-yellow-400" />
            How to Play
          </h2>
          <ul className="space-y-3 text-white/90">
            <li className="flex items-start gap-2">
              <span className="text-pink-400 font-bold">1.</span>
              <span>Match the <strong>word color</strong> to one of the buttons</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-400 font-bold">2.</span>
              <span>Click fast before time runs out!</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-400 font-bold">3.</span>
              <span>Build streaks for bonus points</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-400 font-bold">4.</span>
              <span>You have 3 lives - don't lose them all!</span>
            </li>
          </ul>
        </div>

        {/* Start Button */}
        <button
          onClick={() => {
            haptics.tap();
            onStart();
          }}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white text-2xl font-bold py-6 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 active:scale-95"
        >
          🎮 Start Game
        </button>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 text-center text-sm">
          <div className="space-y-1">
            <div className="text-3xl">⚡</div>
            <div className="text-white/70">Fast-Paced</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl">🎯</div>
            <div className="text-white/70">Addictive</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl">🔥</div>
            <div className="text-white/70">Competitive</div>
          </div>
        </div>

        {/* Install Hint for Mobile */}
        <div className="mt-4 bg-blue-500/20 border border-blue-400/30 rounded-xl p-3 text-sm text-white/80">
          💡 <strong>Tip:</strong> Add this to your home screen for quick access! 
          <span className="hidden md:inline"> Look for the install button in your browser.</span>
        </div>
      </div>
    </div>
  );
}
