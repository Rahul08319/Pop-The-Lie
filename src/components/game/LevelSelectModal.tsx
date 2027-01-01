import { useState } from 'react';
import { WORLDS, getLevelConfig, getUnlockedLevel, getLevelStars, getTotalStars } from '@/game/levelData';
import { playButtonClick } from '@/game/audioManager';

interface LevelSelectModalProps {
  onClose: () => void;
  onSelectLevel: (level: number) => void;
}

export function LevelSelectModal({ onClose, onSelectLevel }: LevelSelectModalProps) {
  const unlockedLevel = getUnlockedLevel();
  const starsMap = getLevelStars();
  const totalStars = getTotalStars();

  // Default to the world containing the player's highest unlocked level
  const initialWorldIndex = Math.min(9, Math.floor((unlockedLevel - 1) / 10));
  const [selectedWorldIndex, setSelectedWorldIndex] = useState(initialWorldIndex);

  const currentWorld = WORLDS[selectedWorldIndex];

  // Levels in current world
  const levelsInWorld: number[] = [];
  for (let l = currentWorld.startLevel; l <= currentWorld.endLevel; l++) {
    levelsInWorld.push(l);
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-spring-in select-none"
      onClick={onClose}
    >
      <div
        className="bg-[#101626] border-2 border-white/20 rounded-3xl p-4 sm:p-6 max-w-lg w-full max-h-[92vh] flex flex-col justify-between shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header: Stars & Title */}
        <div className="flex justify-between items-center border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🗺️</span>
            <div>
              <h2 className="font-arcade text-xl sm:text-2xl text-white font-black leading-none">
                100+ LEVELS MAP
              </h2>
              <span className="text-[11px] font-arcade text-amber-300">
                ⭐ {totalStars} / 300 Stars Collected
              </span>
            </div>
          </div>

          <button
            onClick={() => { playButtonClick(); onClose(); }}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm flex items-center justify-center transition-transform active:scale-90"
          >
            ✕
          </button>
        </div>

        {/* World Tabs Switcher */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {WORLDS.map((world, idx) => {
            const isUnlocked = unlockedLevel >= world.startLevel;
            const isSelected = selectedWorldIndex === idx;
            return (
              <button
                key={world.id}
                onClick={() => { playButtonClick(); setSelectedWorldIndex(idx); }}
                className={`py-1.5 px-3 rounded-xl font-arcade text-xs flex items-center gap-1.5 whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-black shadow-lg scale-105'
                    : isUnlocked
                    ? 'bg-white/10 text-white/80 hover:bg-white/20'
                    : 'bg-black/40 text-white/30 border border-white/5 cursor-not-allowed'
                }`}
              >
                <span>{world.emoji}</span>
                <span>W{world.id}</span>
              </button>
            );
          })}
        </div>

        {/* Current World Info Banner */}
        <div
          className="p-3 rounded-2xl border flex items-center justify-between shadow-inner"
          style={{
            backgroundColor: `${currentWorld.themeColor}15`,
            borderColor: `${currentWorld.themeColor}40`,
          }}
        >
          <div className="flex items-center gap-2.5">
            <span className="text-3xl">{currentWorld.emoji}</span>
            <div>
              <h3 className="font-arcade text-sm font-bold text-white leading-tight">
                World {currentWorld.id}: {currentWorld.name}
              </h3>
              <p className="text-[11px] text-white/70 leading-tight mt-0.5">
                {currentWorld.description}
              </p>
            </div>
          </div>
          <span className="text-[10px] font-arcade font-bold px-2 py-1 rounded-lg bg-black/40 text-white/80">
            Lvl {currentWorld.startLevel}–{currentWorld.endLevel}
          </span>
        </div>

        {/* 10 Level Nodes Grid */}
        <div className="grid grid-cols-5 gap-2.5 sm:gap-3 py-1">
          {levelsInWorld.map((lvl) => {
            const isUnlocked = lvl <= unlockedLevel;
            const stars = starsMap[lvl] || 0;
            const cfg = getLevelConfig(lvl);
            const isBoss = (lvl % 10) === 0;

            return (
              <button
                key={lvl}
                disabled={!isUnlocked}
                onClick={() => {
                  playButtonClick();
                  onSelectLevel(lvl);
                }}
                className={`relative py-3 rounded-2xl border flex flex-col items-center justify-center transition-all ${
                  isUnlocked
                    ? isBoss
                      ? 'bg-gradient-to-b from-amber-500/30 to-yellow-600/30 border-amber-400 text-white shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:scale-105 active:scale-95'
                      : 'bg-white/10 hover:bg-white/20 active:scale-95 border-white/20 text-white shadow-md'
                    : 'bg-black/30 border-white/5 text-white/20 cursor-not-allowed'
                }`}
              >
                {/* Level Number */}
                <div className="flex items-center gap-0.5">
                  <span className="font-arcade text-base font-black">
                    {lvl}
                  </span>
                  {isBoss && <span className="text-xs">👑</span>}
                </div>

                {/* Stars / Lock */}
                {isUnlocked ? (
                  <div className="flex items-center text-[10px] mt-0.5 leading-none">
                    <span className={stars >= 1 ? 'text-amber-300' : 'text-white/20'}>★</span>
                    <span className={stars >= 2 ? 'text-amber-300' : 'text-white/20'}>★</span>
                    <span className={stars >= 3 ? 'text-amber-300' : 'text-white/20'}>★</span>
                  </div>
                ) : (
                  <span className="text-xs mt-0.5 opacity-40">🔒</span>
                )}

                {/* Target lies badge */}
                <span className="text-[9px] font-arcade text-white/50 mt-1">
                  {cfg.targetLies} Lies
                </span>
              </button>
            );
          })}
        </div>

        {/* Footer: Quick Play Highest Level */}
        <button
          onClick={() => {
            playButtonClick();
            onSelectLevel(unlockedLevel);
          }}
          className="w-full py-3.5 rounded-2xl arcade-btn-green font-arcade text-white text-sm font-black shadow-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-transform"
        >
          <span>▶</span>
          <span>CONTINUE AT LEVEL {unlockedLevel}</span>
        </button>
      </div>
    </div>
  );
}
