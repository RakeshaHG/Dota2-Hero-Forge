import type { HeroBlueprint } from '../types/hero';

export interface ParsedAttr {
  base: number;
  gain: number;
}

export interface ComputedHeroStats {
  level: number;
  str: number;
  agi: number;
  int: number;
  strGain: number;
  agiGain: number;
  intGain: number;
  health: number;
  healthRegen: number;
  mana: number;
  manaRegen: number;
  armor: number;
  attackMin: number;
  attackMax: number;
  moveSpeed: number;
  attackRange: number;
}

export function parseAttributePair(raw: string, fallbackBase = 20, fallbackGain = 2.2): ParsedAttr {
  const match = raw.match(/(\d+(?:\.\d+)?)\s*\+\s*(\d+(?:\.\d+)?)/);
  if (!match) {
    const single = Number.parseFloat(raw);
    return {
      base: Number.isFinite(single) ? single : fallbackBase,
      gain: fallbackGain,
    };
  }
  const base = Number.parseFloat(match[1]);
  const gain = Number.parseFloat(match[2]);
  return {
    base: Number.isFinite(base) ? base : fallbackBase,
    gain: Number.isFinite(gain) ? gain : fallbackGain,
  };
}

/**
 * Calculates Patch 7.41+ Dota 2 hero attributes and derived combat vitals at any level (1–30).
 */
export function computeHeroStatsAtLevel(hero: HeroBlueprint, rawLevel: number): ComputedHeroStats {
  const level = Math.max(1, Math.min(30, Math.round(rawLevel)));
  const levelsGained = level - 1;

  const strPair = parseAttributePair(hero.baseStats.str, 20, 2.4);
  const agiPair = parseAttributePair(hero.baseStats.agi, 20, 2.2);
  const intPair = parseAttributePair(hero.baseStats.int, 20, 2.2);

  const str = Math.floor(strPair.base + strPair.gain * levelsGained);
  const agi = Math.floor(agiPair.base + agiPair.gain * levelsGained);
  const int = Math.floor(intPair.base + intPair.gain * levelsGained);

  // Dota 2 7.33+ / 7.41 formulas
  const health = 120 + str * 22;
  const healthRegen = Number((0.25 + str * 0.1).toFixed(1));
  const mana = 75 + int * 12;
  const manaRegen = Number((0.0 + int * 0.05).toFixed(1));

  // Base armor already represents Lv 1 armor; each additional 6 Agility grants +1 Armor
  const bonusAgi = Math.max(0, agi - agiPair.base);
  const armor = Number((hero.baseStats.armor + bonusAgi / 6).toFixed(1));

  // Primary attribute attack damage scaling (Universal uses 0.45x all attributes)
  let attackAvg: number;
  if (hero.primaryAttribute === 'Universal') {
    attackAvg = Math.round(24 + (str + agi + int) * 0.45);
  } else if (hero.primaryAttribute === 'Strength') {
    attackAvg = Math.round(32 + str);
  } else if (hero.primaryAttribute === 'Agility') {
    attackAvg = Math.round(30 + agi);
  } else {
    attackAvg = Math.round(29 + int);
  }

  return {
    level,
    str,
    agi,
    int,
    strGain: strPair.gain,
    agiGain: agiPair.gain,
    intGain: intPair.gain,
    health,
    healthRegen,
    mana,
    manaRegen,
    armor,
    attackMin: Math.max(18, attackAvg - 3),
    attackMax: attackAvg + 3,
    moveSpeed: hero.baseStats.moveSpeed,
    attackRange: hero.baseStats.attackRange,
  };
}
