import { Trophy, RotateCcw, Home, Star } from 'lucide-react';

interface GameOverProps {
  score: number;
  highScore: number;
  onRestart: () => void;
  onMainMenu: () => void;
}

export function GameOver({ score, highScore, onRestart, onMainMenu }: GameOverProps) {
  const isNewHighScore = score === highScore && score > 0;

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20 animate-fade-in">
      <div className="text-center space-y-6">
        {/* Title */}
        <div className="space-y-2">
          {isNewHighScore ? (
            <>
              <div className="text-6xl mb-4 animate-bounce">🎉</div>
              <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
                New High Score!
              </h1>
            </>
          ) : (
            <>
              <div className="text-6xl mb-4">😅</div>
              <h1 className="text-5xl md:text-6xl font-bold text-white">
                Game Over
              </h1>
            </>
          )}
        </div>

        {/* Score Display */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-purple-500/30 to-pink-500/30 border-2 border-purple-400/50 rounded-2xl p-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Star className="w-6 h-6 text-yellow-400" />
              <span className="text-xl text-white/80">Your Score</span>
            </div>
            <div className="text-6xl font-black text-white">{score}</div>
          </div>

          {highScore > 0 && (
            <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-xl p-4">
              <div className="flex items-center justify-center gap-2">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <span className="text-lg text-white/90">Best Score:</span>
                <span className="text-2xl font-bold text-yellow-400">{highScore}</span>
              </div>
            </div>
          )}
        </div>

        {/* Motivational Message */}
        <div className="bg-white/5 rounded-xl p-4">
          <p className="text-white/80 text-lg">
            {score === 0 && "Don't give up! Try again!"}
            {score > 0 && score < 50 && "Good start! You can do better!"}
            {score >= 50 && score < 100 && "Nice work! Keep practicing!"}
            {score >= 100 && score < 200 && "Impressive! You're getting good!"}
            {score >= 200 && score < 500 && "Amazing! You're a pro!"}
            {score >= 500 && "Legendary! You're unstoppable!"}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={onRestart}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white text-xl font-bold py-5 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-6 h-6" />
            Play Again
          </button>
          
          <button
            onClick={onMainMenu}
            className="w-full bg-white/10 hover:bg-white/20 text-white text-lg font-semibold py-4 px-8 rounded-xl border border-white/30 transform hover:scale-105 transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Main Menu
          </button>
        </div>

        {/* Share prompt */}
        <div className="text-white/60 text-sm">
          {isNewHighScore && "🔥 Share your achievement with friends!"}
        </div>
      </div>
    </div>
  );
}
