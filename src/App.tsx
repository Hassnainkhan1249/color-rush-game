import { useState, useEffect, useCallback } from 'react';
import { GameBoard } from './components/GameBoard';
import { GameOver } from './components/GameOver';
import { StartScreen } from './components/StartScreen';
import { InstallPrompt } from './components/InstallPrompt';

export type GameState = 'start' | 'playing' | 'gameOver';

export interface GameStats {
  score: number;
  streak: number;
  lives: number;
  level: number;
  timeRemaining: number;
}

function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [highScore, setHighScore] = useState(0);
  const [stats, setStats] = useState<GameStats>({
    score: 0,
    streak: 0,
    lives: 3,
    level: 1,
    timeRemaining: 100,
  });

  // Load high score from localStorage
  useEffect(() => {
    const savedHighScore = localStorage.getItem('colorRushHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
  }, []);

  const startGame = useCallback(() => {
    setStats({
      score: 0,
      streak: 0,
      lives: 3,
      level: 1,
      timeRemaining: 100,
    });
    setGameState('playing');
  }, []);

  const endGame = useCallback(() => {
    setGameState('gameOver');
    if (stats.score > highScore) {
      setHighScore(stats.score);
      localStorage.setItem('colorRushHighScore', stats.score.toString());
    }
  }, [stats.score, highScore]);

  const returnToStart = useCallback(() => {
    setGameState('start');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {gameState === 'start' && (
          <StartScreen onStart={startGame} highScore={highScore} />
        )}
        {gameState === 'playing' && (
          <GameBoard
            stats={stats}
            setStats={setStats}
            onGameOver={endGame}
          />
        )}
        {gameState === 'gameOver' && (
          <GameOver
            score={stats.score}
            highScore={highScore}
            onRestart={startGame}
            onMainMenu={returnToStart}
          />
        )}
      </div>
      <InstallPrompt />
    </div>
  );
}

export default App;
