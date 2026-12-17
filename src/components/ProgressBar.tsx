interface ProgressBarProps {
  progress: number;
}

export function ProgressBar({ progress }: ProgressBarProps) {
  const getColor = () => {
    if (progress > 60) return 'bg-green-500';
    if (progress > 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-white/80 text-sm font-semibold">TIME</span>
        <span className="text-white/80 text-sm font-semibold">{Math.ceil(progress)}%</span>
      </div>
      <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden shadow-inner">
        <div
          className={`h-full ${getColor()} transition-all duration-100 ease-linear rounded-full shadow-lg`}
          style={{ width: `${progress}%` }}
        >
          <div className="w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
}
