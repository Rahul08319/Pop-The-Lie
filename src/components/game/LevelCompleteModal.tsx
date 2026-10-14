import { useEffect } from 'react';
import { getLevelConfig } from '@/game/levelData';
import { playButtonClick, playCombo } from '@/game/audioManager';

interface LevelCompleteModalProps {
  level: number;
  stars: number;
  score: number;
  onNextLevel: () => void;
  onReplay: () => void;
  onOpenMap: () => void;
}

export function LevelCompleteModal({
  level,
  stars,
  score,
  onNextLevel,
  onReplay,
  onOpenMap,
}: LevelCompleteModalProps) {
  const config = getLevelConfig(level);
  const isGrandmaster = level >= 100;

  useEffect(() => {
    playCombo();
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 select-none animate-spring-in"
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="bg-[#121829] border-2 border-amber-400/50 rounded-3xl p-6 max-w-sm w-full text-center space-y-4 shadow-[0_0_40px_rgba(245,158,11,0.3)]">
        {/* Victory Header */}
        <div className="space-y-1">
          <div className="inline-block px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 font-arcade text-xs font-bold uppercase tracking-wider">
            {config.worldEmoji} {config.worldName}
          </div>
          <h2 className="font-arcade text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 via-amber-400 to-amber-600 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            {isGrandmaster ? '👑 VICTORY!' : 'STAGE CLEAR!'}
          </h2>
          <p className="font-arcade text-xs text-white/70">
            Level {level} Completed Successfully!
          </p>
        </div>

        {/* 3 Large Animated Stars */}
        <div className="flex items-center justify-center gap-3 py-2">
          {[1, 2, 3].map((starIndex) => {
            const hasStar = stars >= starIndex;
            return (
              <div
                key={starIndex}
                className={`text-5xl transform transition-all duration-300 ${
                  hasStar
                    ? 'text-yellow-400 scale-110 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)] animate-bounce'
                    : 'text-white/15 scale-90'
                }`}
                style={{ animationDelay: `${starIndex * 150}ms` }}
              >
                ★
              </div>
            );
          })}
        </div>

        {/* Score Card */}
        <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-arcade text-white/60 uppercase">Points Earned</span>
            <span className="font-arcade text-2xl font-black text-amber-300">+{score}</span>
          </div>
          <div className="h-px bg-white/10" />
          <div className="flex justify-between items-center text-xs">
            <span className="text-white/60 font-arcade">Rating</span>
            <span className="font-arcade font-bold text-emerald-400">
              {stars === 3 ? '⭐⭐⭐ Flawless!' : stars === 2 ? '⭐⭐ Great Job!' : '⭐ Cleared!'}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-1">
          {level < 100 ? (
            <button
              onClick={() => { playButtonClick(); onNextLevel(); }}
              className="w-full py-4 rounded-2xl arcade-btn-green font-arcade text-white text-lg font-black tracking-wider shadow-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-transform"
            >
              <span>▶</span>
              <span>NEXT LEVEL ({level + 1})</span>
            </button>
          ) : (
            <div className="p-3 rounded-2xl bg-amber-500/20 border border-amber-400 text-amber-300 font-arcade text-xs font-bold">
              🎉 Congratulations! You have conquered all 100 levels!
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={() => { playButtonClick(); onReplay(); }}
              className="flex-1 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 text-white font-arcade text-xs flex items-center justify-center gap-1 shadow-md transition-transform"
            >
              <span>🔄</span> Replay
            </button>
            <button
              onClick={() => { playButtonClick(); onOpenMap(); }}
              className="flex-1 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 text-white font-arcade text-xs flex items-center justify-center gap-1 shadow-md transition-transform"
            >
              <span>🗺️</span> Level Map
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
