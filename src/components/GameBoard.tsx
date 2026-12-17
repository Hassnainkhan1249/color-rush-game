import { useState, useEffect, useCallback } from 'react';
import { Heart, Trophy, Flame, Target } from 'lucide-react';
import type { GameStats } from '../App';
import { ProgressBar } from './ProgressBar';
import { Particle } from './Particle';
import { haptics } from '../utils/haptics';

interface GameBoardProps {
  stats: GameStats;
  setStats: React.Dispatch<React.SetStateAction<GameStats>>;
  onGameOver: () => void;
}

interface ColorOption {
  name: string;
  displayColor: string;
  bgColor: string;
}

const COLORS: ColorOption[] = [
  { name: 'RED', displayColor: '#EF4444', bgColor: 'bg-red-500 hover:bg-red-600' },
  { name: 'BLUE', displayColor: '#3B82F6', bgColor: 'bg-blue-500 hover:bg-blue-600' },
  { name: 'GREEN', displayColor: '#10B981', bgColor: 'bg-green-500 hover:bg-green-600' },
  { name: 'YELLOW', displayColor: '#F59E0B', bgColor: 'bg-yellow-500 hover:bg-yellow-600' },
  { name: 'PURPLE', displayColor: '#A855F7', bgColor: 'bg-purple-500 hover:bg-purple-600' },
  { name: 'PINK', displayColor: '#EC4899', bgColor: 'bg-pink-500 hover:bg-pink-600' },
  { name: 'ORANGE', displayColor: '#F97316', bgColor: 'bg-orange-500 hover:bg-orange-600' },
  { name: 'CYAN', displayColor: '#06B6D4', bgColor: 'bg-cyan-500 hover:bg-cyan-600' },
];

export function GameBoard({ stats, setStats, onGameOver }: GameBoardProps) {
  const [targetColor, setTargetColor] = useState<ColorOption>(COLORS[0]);
  const [displayWord, setDisplayWord] = useState<ColorOption>(COLORS[1]);
  const [options, setOptions] = useState<ColorOption[]>([]);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; type: 'correct' | 'wrong' }>>([]);
  const [shake, setShake] = useState(false);

  // Calculate time limit based on level
  const getTimeLimit = useCallback(() => {
    return Math.max(1500, 3000 - (stats.level * 150));
  }, [stats.level]);

  // Generate new round
  const generateRound = useCallback(() => {
    const shuffled = [...COLORS].sort(() => Math.random() - 0.5);
    const target = shuffled[0];
    const wordColor = shuffled[1];
    
    // Select 4 random colors for options (including the target)
    const numOptions = Math.min(4 + Math.floor(stats.level / 3), 6);
    const optionColors = shuffled.slice(0, numOptions);
    
    if (!optionColors.find(c => c.name === target.name)) {
      optionColors[Math.floor(Math.random() * optionColors.length)] = target;
    }
    
    setTargetColor(target);
    setDisplayWord(wordColor);
    setOptions(optionColors.sort(() => Math.random() - 0.5));
    setStats(prev => ({ ...prev, timeRemaining: 100 }));
  }, [stats.level, setStats]);

  // Initialize first round
  useEffect(() => {
    generateRound();
  }, []);

  // Timer
  useEffect(() => {
    const timeLimit = getTimeLimit();
    const interval = setInterval(() => {
      setStats(prev => {
        const newTime = prev.timeRemaining - (100 / (timeLimit / 50));
        if (newTime <= 0) {
          handleWrongAnswer();
          return prev;
        }
        return { ...prev, timeRemaining: newTime };
      });
    }, 50);

    return () => clearInterval(interval);
  }, [stats.level]);

  const handleCorrectAnswer = useCallback((x: number, y: number) => {
    const basePoints = 10 * stats.level;
    const streakBonus = stats.streak * 5;
    const timeBonus = Math.floor(stats.timeRemaining / 10);
    const totalPoints = basePoints + streakBonus + timeBonus;

    setStats(prev => ({
      ...prev,
      score: prev.score + totalPoints,
      streak: prev.streak + 1,
      level: Math.floor((prev.score + totalPoints) / 100) + 1,
    }));

    // Add success particles
    setParticles(prev => [...prev, { id: Date.now(), x, y, type: 'correct' }]);

    // Haptic feedback
    haptics.success();

    // Play success sound (visual feedback)
    setTimeout(() => generateRound(), 200);
  }, [stats, setStats, generateRound]);

  const handleWrongAnswer = useCallback(() => {
    setStats(prev => {
      const newLives = prev.lives - 1;
      if (newLives <= 0) {
        haptics.gameOver();
        setTimeout(() => onGameOver(), 500);
      } else {
        haptics.error();
      }
      return {
        ...prev,
        lives: newLives,
        streak: 0,
        timeRemaining: 100,
      };
    });

    setShake(true);
    setTimeout(() => setShake(false), 500);
    
    if (stats.lives > 1) {
      setTimeout(() => generateRound(), 500);
    }
  }, [setStats, onGameOver, stats.lives, generateRound]);

  const handleColorClick = (color: ColorOption, event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    if (color.name === targetColor.name) {
      handleCorrectAnswer(x, y);
    } else {
      setParticles(prev => [...prev, { id: Date.now(), x, y, type: 'wrong' }]);
      handleWrongAnswer();
    }
  };

  const removeParticle = (id: number) => {
    setParticles(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className={`bg-white/10 backdrop-blur-lg rounded-3xl p-6 md:p-8 shadow-2xl border border-white/20 ${shake ? 'animate-shake' : ''}`}>
      {/* Stats Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white/10 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 text-yellow-400 mb-1">
            <Trophy className="w-4 h-4" />
            <span className="text-xs font-semibold">SCORE</span>
          </div>
          <div className="text-2xl font-bold text-white">{stats.score}</div>
        </div>
        
        <div className="bg-white/10 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 text-orange-400 mb-1">
            <Flame className="w-4 h-4" />
            <span className="text-xs font-semibold">STREAK</span>
          </div>
          <div className="text-2xl font-bold text-white">{stats.streak}</div>
        </div>
        
        <div className="bg-white/10 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 text-pink-400 mb-1">
            <Heart className="w-4 h-4" />
            <span className="text-xs font-semibold">LIVES</span>
          </div>
          <div className="flex justify-center gap-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <Heart
                key={i}
                className={`w-6 h-6 ${i < stats.lives ? 'fill-pink-500 text-pink-500' : 'text-white/20'}`}
              />
            ))}
          </div>
        </div>
        
        <div className="bg-white/10 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 text-purple-400 mb-1">
            <Target className="w-4 h-4" />
            <span className="text-xs font-semibold">LEVEL</span>
          </div>
          <div className="text-2xl font-bold text-white">{stats.level}</div>
        </div>
      </div>

      {/* Progress Bar */}
      <ProgressBar progress={stats.timeRemaining} />

      {/* Question Area */}
      <div className="bg-gradient-to-br from-white/20 to-white/5 rounded-2xl p-8 mb-6 text-center">
        <p className="text-white/80 text-lg mb-4">What color is this word?</p>
        <div className="mb-2">
          <span
            className="text-6xl md:text-7xl font-black drop-shadow-lg"
            style={{ color: displayWord.displayColor }}
          >
            {targetColor.name}
          </span>
        </div>
        <p className="text-white/60 text-sm mt-4">Click the matching color below</p>
      </div>

      {/* Color Options */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {options.map((color) => (
          <button
            key={color.name}
            onClick={(e) => handleColorClick(color, e)}
            className={`${color.bgColor} text-white font-bold text-lg py-6 px-4 rounded-xl shadow-lg transform active:scale-95 transition-all duration-150 touch-manipulation`}
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            {color.name}
          </button>
        ))}
      </div>

      {/* Particles */}
      {particles.map(particle => (
        <Particle
          key={particle.id}
          x={particle.x}
          y={particle.y}
          type={particle.type}
          onComplete={() => removeParticle(particle.id)}
        />
      ))}
    </div>
  );
}
