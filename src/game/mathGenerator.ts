import { MathEquation } from './types';

type Rand = () => number;
const defaultRand: Rand = Math.random;

function randInt(min: number, max: number, rand: Rand = defaultRand): number {
  return Math.floor(rand() * (max - min + 1)) + min;
}

export function generateEquation(
  level: number = 1,
  lieChance: number = 0.45,
  rand: Rand = defaultRand
): MathEquation {
  const isCorrect = rand() > lieChance;
  const clampedLevel = Math.max(1, Math.min(100, level));
  const worldIndex = Math.min(9, Math.floor((clampedLevel - 1) / 10));

  let equationText = '';
  let correctAnswer = 0;
  let falseAnswer = 0;

  switch (worldIndex) {
    case 0: {
      // World 1 (Lvl 1-10): Single-digit Addition & Subtraction
      const op = rand() > 0.5 ? '+' : '-';
      const a = randInt(1, 9, rand);
      const b = randInt(1, 9, rand);
      if (op === '+') {
        correctAnswer = a + b;
        equationText = `${a} + ${b}`;
      } else {
        const big = Math.max(a, b);
        const small = Math.min(a, b);
        correctAnswer = big - small;
        equationText = `${big} - ${small}`;
      }
      break;
    }

    case 1: {
      // World 2 (Lvl 11-20): Double-digit Addition & Subtraction
      const op = rand() > 0.5 ? '+' : '-';
      const a = randInt(10, 45, rand);
      const b = randInt(5, 30, rand);
      if (op === '+') {
        correctAnswer = a + b;
        equationText = `${a} + ${b}`;
      } else {
        const big = Math.max(a, b);
        const small = Math.min(a, b);
        correctAnswer = big - small;
        equationText = `${big} - ${small}`;
      }
      break;
    }

    case 2: {
      // World 3 (Lvl 21-30): Multiplication Rush (Times tables 2 to 12)
      const a = randInt(2, 12, rand);
      const b = randInt(2, 12, rand);
      correctAnswer = a * b;
      equationText = `${a} × ${b}`;
      break;
    }

    case 3: {
      // World 4 (Lvl 31-40): Division Dash
      const divisor = randInt(2, 12, rand);
      correctAnswer = randInt(2, 12, rand);
      const dividend = divisor * correctAnswer;
      equationText = `${dividend} ÷ ${divisor}`;
      break;
    }

    case 4: {
      // World 5 (Lvl 41-50): Negative Zone
      const type = randInt(1, 3, rand);
      if (type === 1) {
        // -a + b
        const a = randInt(2, 15, rand);
        const b = randInt(1, 15, rand);
        correctAnswer = -a + b;
        equationText = `-${a} + ${b}`;
      } else if (type === 2) {
        // a - b (where b > a)
        const a = randInt(1, 12, rand);
        const b = randInt(a + 1, a + 12, rand);
        correctAnswer = a - b;
        equationText = `${a} - ${b}`;
      } else {
        // -a × b
        const a = randInt(2, 6, rand);
        const b = randInt(2, 6, rand);
        correctAnswer = -a * b;
        equationText = `-${a} × ${b}`;
      }
      break;
    }

    case 5: {
      // World 6 (Lvl 51-60): Mixed Arithmetic (+, -, ×, ÷)
      const opChoice = randInt(1, 4, rand);
      if (opChoice === 1) {
        const a = randInt(15, 60, rand);
        const b = randInt(10, 50, rand);
        correctAnswer = a + b;
        equationText = `${a} + ${b}`;
      } else if (opChoice === 2) {
        const a = randInt(25, 80, rand);
        const b = randInt(10, a, rand);
        correctAnswer = a - b;
        equationText = `${a} - ${b}`;
      } else if (opChoice === 3) {
        const a = randInt(4, 14, rand);
        const b = randInt(3, 9, rand);
        correctAnswer = a * b;
        equationText = `${a} × ${b}`;
      } else {
        const b = randInt(3, 10, rand);
        correctAnswer = randInt(3, 12, rand);
        const a = b * correctAnswer;
        equationText = `${a} ÷ ${b}`;
      }
      break;
    }

    case 6: {
      // World 7 (Lvl 61-70): Order of Operations (PEMDAS: a + b × c)
      const a = randInt(2, 9, rand);
      const b = randInt(2, 7, rand);
      const c = randInt(2, 6, rand);
      const isAddFirst = rand() > 0.5;

      if (isAddFirst) {
        // a + b × c = a + (b * c)
        correctAnswer = a + b * c;
        equationText = `${a} + ${b} × ${c}`;
        // Common trap: (a + b) * c
        falseAnswer = (a + b) * c;
      } else {
        // a × b - c = (a * b) - c
        correctAnswer = a * b - c;
        equationText = `${a} × ${b} - ${c}`;
        // Common trap: a * (b - c)
        falseAnswer = a * (b - c);
      }
      break;
    }

    case 7: {
      // World 8 (Lvl 71-80): Squares & Square Roots
      if (rand() > 0.5) {
        // a²
        const a = randInt(3, 15, rand);
        correctAnswer = a * a;
        equationText = `${a}²`;
      } else {
        // √N
        const a = randInt(2, 14, rand);
        const n = a * a;
        correctAnswer = a;
        equationText = `√${n}`;
      }
      break;
    }

    case 8: {
      // World 9 (Lvl 81-90): Speed Vortex (Mixed high-speed math)
      const type = randInt(1, 3, rand);
      if (type === 1) {
        const a = randInt(12, 16, rand);
        const b = randInt(3, 8, rand);
        correctAnswer = a * b;
        equationText = `${a} × ${b}`;
      } else if (type === 2) {
        const a = randInt(40, 99, rand);
        const b = randInt(20, 80, rand);
        correctAnswer = a + b;
        equationText = `${a} + ${b}`;
      } else {
        const a = randInt(4, 12, rand);
        correctAnswer = a * a;
        equationText = `${a}²`;
      }
      break;
    }

    default: {
      // World 10 (Lvl 91-100+): Grandmaster Trials (All categories combined)
      const category = randInt(1, 4, rand);
      if (category === 1) {
        // PEMDAS 2-step
        const a = randInt(3, 10, rand);
        const b = randInt(2, 6, rand);
        const c = randInt(2, 5, rand);
        correctAnswer = a + b * c;
        equationText = `${a} + ${b} × ${c}`;
      } else if (category === 2) {
        // Roots & Squares
        const a = randInt(6, 16, rand);
        correctAnswer = a * a;
        equationText = `${a}²`;
      } else if (category === 3) {
        // Multiplication & Division
        const a = randInt(12, 18, rand);
        const b = randInt(4, 9, rand);
        correctAnswer = a * b;
        equationText = `${a} × ${b}`;
      } else {
        // Negative math
        const a = randInt(10, 30, rand);
        const b = randInt(20, 50, rand);
        correctAnswer = a - b;
        equationText = `${a} - ${b}`;
      }
      break;
    }
  }

  // Generate plausible wrong answer if false
  if (!falseAnswer || falseAnswer === correctAnswer) {
    let offset = randInt(1, Math.max(3, Math.floor(Math.abs(correctAnswer) * 0.25) + 1), rand);
    if (rand() > 0.5) offset = -offset;
    falseAnswer = correctAnswer + offset;
    if (falseAnswer === correctAnswer) falseAnswer = correctAnswer + 1;
  }

  if (isCorrect) {
    return { display: `${equationText} = ${correctAnswer}`, isCorrect: true };
  } else {
    return { display: `${equationText} = ${falseAnswer}`, isCorrect: false };
  }
}
