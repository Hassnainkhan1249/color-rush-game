import { useEffect } from 'react';

interface ParticleProps {
  x: number;
  y: number;
  type: 'correct' | 'wrong';
  onComplete: () => void;
}

export function Particle({ x, y, type, onComplete }: ParticleProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className="fixed pointer-events-none z-50"
      style={{
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {type === 'correct' ? (
        <div className="animate-float-up">
          <div className="text-4xl font-bold text-green-400 drop-shadow-lg animate-scale-up">
            +10
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-particle-burst"
                style={{
                  transform: `rotate(${i * 45}deg) translateY(-30px)`,
                  animationDelay: `${i * 0.05}s`,
                }}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="animate-shake-once">
          <div className="text-4xl font-bold text-red-400 drop-shadow-lg animate-scale-up">
            ✗
          </div>
        </div>
      )}
    </div>
  );
}
