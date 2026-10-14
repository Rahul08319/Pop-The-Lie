import { LevelConfig, WorldInfo } from './types';
import { platformManager } from '@/platforms/platformManager';

export const WORLDS: WorldInfo[] = [
  {
    id: 1,
    name: 'Number Sprouts',
    emoji: '🌱',
    startLevel: 1,
    endLevel: 10,
    themeColor: '#34d399',
    description: 'Learn the ropes! Single-digit addition and subtraction.',
  },
  {
    id: 2,
    name: 'Double Trouble',
    emoji: '⚡',
    startLevel: 11,
    endLevel: 20,
    themeColor: '#60a5fa',
    description: 'Double-digit numbers and slightly faster balloon breezes.',
  },
  {
    id: 3,
    name: 'Multiplication Rush',
    emoji: '✖️',
    startLevel: 21,
    endLevel: 30,
    themeColor: '#a78bfa',
    description: 'Times tables from 2× up to 10×. Spot the calculation traps!',
  },
  {
    id: 4,
    name: 'Division Dash',
    emoji: '➗',
    startLevel: 31,
    endLevel: 40,
    themeColor: '#f472b6',
    description: 'Clean division problems mixed with quick multiplications.',
  },
  {
    id: 5,
    name: 'Negative Zone',
    emoji: '❄️',
    startLevel: 41,
    endLevel: 50,
    themeColor: '#38bdf8',
    description: 'Negative numbers and sign tricks. Watch out for minus minus!',
  },
  {
    id: 6,
    name: 'Mixed Mayhem',
    emoji: '🌪️',
    startLevel: 51,
    endLevel: 60,
    themeColor: '#fb923c',
    description: 'Rapid random swapping between +, -, ×, and ÷.',
  },
  {
    id: 7,
    name: 'Order of Operations',
    emoji: '🧩',
    startLevel: 61,
    endLevel: 70,
    themeColor: '#facc15',
    description: 'PEMDAS 2-step calculations (e.g. 2 + 3 × 4 = 14).',
  },
  {
    id: 8,
    name: 'Squares & Roots',
    emoji: '📐',
    startLevel: 71,
    endLevel: 80,
    themeColor: '#4ade80',
    description: 'Exponents and radicals: squares (5² = 25) and roots (√64 = 8).',
  },
  {
    id: 9,
    name: 'Speed Vortex',
    emoji: '🚀',
    startLevel: 81,
    endLevel: 90,
    themeColor: '#e879f9',
    description: 'High-speed floating frenzy! Rapid reflex slicing.',
  },
  {
    id: 10,
    name: 'Grandmaster Trials',
    emoji: '👑',
    startLevel: 91,
    endLevel: 100,
    themeColor: '#f59e0b',
    description: 'The ultimate math championship. Conquer all 100 levels!',
  },
];

// Generate 100 level configs with progressive math and difficulty curves
export function getLevelConfig(level: number): LevelConfig {
  const clampedLevel = Math.max(1, Math.min(100, level));
  const worldIndex = Math.min(9, Math.floor((clampedLevel - 1) / 10));
  const world = WORLDS[worldIndex];
  const levelInWorld = ((clampedLevel - 1) % 10) + 1; // 1 to 10

  // Math type mapping based on world
  const mathTypes: LevelConfig['mathType'][] = [
    'single_add_sub',
    'double_add_sub',
    'multiplication',
    'division',
    'negative_numbers',
    'mixed_arithmetic',
    'order_of_operations',
    'squares_and_roots',
    'speed_vortex',
    'grandmaster',
  ];

  // Target lies to pop: starts at 5 at level 1, scales to 22 at level 100
  const targetLies = Math.min(25, 4 + Math.floor(clampedLevel * 0.18) + (levelInWorld === 10 ? 3 : 0));

  // Base speed: starts at 80, scales smoothly to 190
  const speed = 75 + clampedLevel * 1.15 + (levelInWorld === 10 ? 15 : 0);

  // Spawn interval (seconds): 1.6s at lvl 1 down to 0.75s at lvl 100
  const spawnInterval = Math.max(0.7, 1.65 - clampedLevel * 0.009);

  // Lie chance: between 0.42 and 0.52
  const lieChance = 0.44 + (clampedLevel % 5) * 0.015;

  const isBoss = levelInWorld === 10;
  const description = isBoss
    ? `👑 World ${world.id} Boss Trial: Pop ${targetLies} lies to conquer ${world.name}!`
    : `Stage ${clampedLevel}: Pop ${targetLies} false equations in ${world.name}.`;

  return {
    level: clampedLevel,
    worldId: world.id,
    worldName: world.name,
    worldEmoji: world.emoji,
    targetLies,
    speed,
    spawnInterval,
    lieChance,
    description,
    mathType: mathTypes[worldIndex],
  };
}

// ─── Storage & Progress Helpers ───

const UNLOCKED_KEY = 'popTheLie_unlockedLevel';
const STARS_KEY = 'popTheLie_levelStars';

export function getUnlockedLevel(): number {
  try {
    const val = parseInt(localStorage.getItem(UNLOCKED_KEY) || '1', 10);
    return isNaN(val) || val < 1 ? 1 : Math.min(100, val);
  } catch {
    return 1;
  }
}

export function saveUnlockedLevel(level: number): void {
  const current = getUnlockedLevel();
  if (level > current) {
    const nextUnlocked = Math.min(100, level);
    localStorage.setItem(UNLOCKED_KEY, String(nextUnlocked));
    void platformManager.getAdapter().saveData({
      version: 1,
      highScore: parseInt(localStorage.getItem('popTheLie_highScore') || '0', 10) || 0,
      lastSavedAt: Date.now(),
    });
  }
}

export function getLevelStars(): Record<number, number> {
  try {
    return JSON.parse(localStorage.getItem(STARS_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveLevelStars(level: number, stars: number): void {
  const current = getLevelStars();
  const existing = current[level] || 0;
  if (stars > existing) {
    current[level] = stars;
    localStorage.setItem(STARS_KEY, JSON.stringify(current));
  }
}

export function getTotalStars(): number {
  const starsMap = getLevelStars();
  return Object.values(starsMap).reduce((sum, s) => sum + s, 0);
}

export function calculateStars(livesLeft: number, maxLives: number, bestCombo: number): number {
  if (livesLeft <= 0) return 0;
  if (livesLeft === maxLives || bestCombo >= 5) return 3;
  if (livesLeft >= 2 || bestCombo >= 3) return 2;
  return 1;
}
