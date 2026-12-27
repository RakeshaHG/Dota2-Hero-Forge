export type PrimaryAttribute = 'Strength' | 'Agility' | 'Intelligence' | 'Universal';
export type AttackType = 'Melee' | 'Ranged';
export type Faction = 'Radiant' | 'Dire' | 'Neutral';
export type HeroRole =
  | 'Carry'
  | 'Support'
  | 'Nuker'
  | 'Disabler'
  | 'Durable'
  | 'Escape'
  | 'Pusher'
  | 'Initiator';
export type AbilitySlot = 'Q' | 'W' | 'E' | 'R';
export type AbilityType = 'Active' | 'Passive' | 'Toggle';
export type TalentLevel = 10 | 15 | 20 | 25;

export type HeroSilhouette =
  | 'duelist'
  | 'vanguard'
  | 'arcanist'
  | 'ranger'
  | 'colossus'
  | 'phantom'
  | 'warden'
  | 'artificer';

export type HeroHeadgear =
  | 'hood'
  | 'horned_helm'
  | 'visored_helm'
  | 'crown'
  | 'mask'
  | 'halo'
  | 'bare_crest';

export type HeroWeapon =
  | 'tether_blades'
  | 'greatsword'
  | 'spear_lance'
  | 'arcane_staff'
  | 'longbow'
  | 'molten_gauntlets'
  | 'twin_daggers'
  | 'warhammer'
  | 'floating_orbs'
  | 'chain_whip';

export type HeroAura =
  | 'tether_arcs'
  | 'molten_embers'
  | 'frost_shards'
  | 'venom_mist'
  | 'arcane_runes'
  | 'storm_lightning'
  | 'shadow_wisps'
  | 'radiant_flare';

export type SpellIconMotif =
  | 'tether_link'
  | 'slash_cleave'
  | 'bolt_strike'
  | 'shield_ward'
  | 'vortex_pull'
  | 'ember_slam'
  | 'frost_lance'
  | 'blink_dash'
  | 'arcane_orb'
  | 'chain_snare'
  | 'eye_vision'
  | 'blade_flurry'
  | 'meteor_fall'
  | 'rune_nova'
  | 'spectral_veil'
  | 'hammer_crush'
  | 'arrow_volley'
  | 'pulse_ring'
  | 'crown_aura'
  | 'venom_fang';

export type SpellIconBackdrop =
  | 'radial_burst'
  | 'vortex_swirl'
  | 'fractured_stone'
  | 'arcane_grid'
  | 'diagonal_surge'
  | 'celestial_halo';

export interface HeroVisualDesign {
  silhouette: HeroSilhouette;
  headgear: HeroHeadgear;
  weapon: HeroWeapon;
  aura: HeroAura;
  primaryColor: string;
  secondaryColor: string;
  artCaption: string;
}

export interface AbilityIconDesign {
  motif: SpellIconMotif;
  backdrop: SpellIconBackdrop;
  primaryColor: string;
  accentColor: string;
}

export interface HeroBaseStats {
  str: string;
  agi: string;
  int: string;
  moveSpeed: number;
  armor: number;
  attackRange: number;
}

export interface HeroNamedFeature {
  name: string;
  summary: string;
}

export interface TalentTier {
  level: TalentLevel;
  left: string;
  right: string;
}

export interface HeroAbility {
  slot: AbilitySlot;
  name: string;
  type: AbilityType;
  cooldown: string;
  manaCost: string;
  summary: string;
  iconArt?: AbilityIconDesign;
}

export interface HeroAghanims {
  shard: string;
  scepter: string;
}

export interface HeroBlueprint {
  name: string;
  title: string;
  primaryAttribute: PrimaryAttribute;
  attackType: AttackType;
  faction: Faction;
  complexity: 1 | 2 | 3;
  roles: HeroRole[];
  baseStats: HeroBaseStats;
  innate: HeroNamedFeature;
  talents: [TalentTier, TalentTier, TalentTier, TalentTier];
  abilities: [HeroAbility, HeroAbility, HeroAbility, HeroAbility];
  aghanims: HeroAghanims;
  lore: string;
  voiceLines: [string, string, string];
  visuals?: HeroVisualDesign;
}

export interface ForgePreset {
  id: string;
  label: string;
  concept: string;
  avoidNotes: string;
}

export const DEFAULT_CONCEPT = 'Universal tempo mid duelist with tether mechanics';

export const FORGE_PRESETS: ForgePreset[] = [
  {
    id: 'universal-mid',
    label: 'Universal Mid',
    concept: 'Universal tempo mid duelist with tether mechanics',
    avoidNotes: 'Avoid Io tether healing, Windranger shackles, or generic shadow assassins.',
  },
  {
    id: 'strength-offlane',
    label: 'Strength Offlane',
    concept: 'Strength offlane vanguard who reshapes choke points with molten basalt armor and counter-initiation pulses',
    avoidNotes: 'Avoid Earthshaker Fissure clones, Axe Berserker Call copies, or plain passive damage aura tanks.',
  },
  {
    id: 'ranged-support',
    label: 'Ranged Support',
    concept: 'Ranged position 4/5 tactical support who manipulates vision corridors, projectile speed, and delayed ally saves',
    avoidNotes: 'Avoid Dazzle Shallow Grave, Oracle False Promise, or simple point-click heal bots.',
  },
];

export const VALID_ATTRIBUTES: readonly PrimaryAttribute[] = [
  'Strength',
  'Agility',
  'Intelligence',
  'Universal',
];

export const VALID_ATTACK_TYPES: readonly AttackType[] = ['Melee', 'Ranged'];

export const VALID_FACTIONS: readonly Faction[] = ['Radiant', 'Dire', 'Neutral'];

export const VALID_ROLES: readonly HeroRole[] = [
  'Carry',
  'Support',
  'Nuker',
  'Disabler',
  'Durable',
  'Escape',
  'Pusher',
  'Initiator',
];

export const VALID_SLOTS: readonly AbilitySlot[] = ['Q', 'W', 'E', 'R'];

export const VALID_ABILITY_TYPES: readonly AbilityType[] = ['Active', 'Passive', 'Toggle'];

export const VALID_TALENT_LEVELS: readonly TalentLevel[] = [10, 15, 20, 25];

export const VALID_SILHOUETTES: readonly HeroSilhouette[] = [
  'duelist',
  'vanguard',
  'arcanist',
  'ranger',
  'colossus',
  'phantom',
  'warden',
  'artificer',
];

export const VALID_HEADGEAR: readonly HeroHeadgear[] = [
  'hood',
  'horned_helm',
  'visored_helm',
  'crown',
  'mask',
  'halo',
  'bare_crest',
];

export const VALID_WEAPONS: readonly HeroWeapon[] = [
  'tether_blades',
  'greatsword',
  'spear_lance',
  'arcane_staff',
  'longbow',
  'molten_gauntlets',
  'twin_daggers',
  'warhammer',
  'floating_orbs',
  'chain_whip',
];

export const VALID_AURAS: readonly HeroAura[] = [
  'tether_arcs',
  'molten_embers',
  'frost_shards',
  'venom_mist',
  'arcane_runes',
  'storm_lightning',
  'shadow_wisps',
  'radiant_flare',
];

export const VALID_SPELL_MOTIFS: readonly SpellIconMotif[] = [
  'tether_link',
  'slash_cleave',
  'bolt_strike',
  'shield_ward',
  'vortex_pull',
  'ember_slam',
  'frost_lance',
  'blink_dash',
  'arcane_orb',
  'chain_snare',
  'eye_vision',
  'blade_flurry',
  'meteor_fall',
  'rune_nova',
  'spectral_veil',
  'hammer_crush',
  'arrow_volley',
  'pulse_ring',
  'crown_aura',
  'venom_fang',
];

export const VALID_SPELL_BACKDROPS: readonly SpellIconBackdrop[] = [
  'radial_burst',
  'vortex_swirl',
  'fractured_stone',
  'arcane_grid',
  'diagonal_surge',
  'celestial_halo',
];

export const HERO_BLUEPRINT_JSON_SCHEMA = {
  type: 'object',
  properties: {
    name: {
      type: 'string',
      description: 'Distinctive Dota 2 hero name (1-2 words, e.g. "Vespera", "Cinderwright").',
    },
    title: {
      type: 'string',
      description: 'Evocative hero epithet/title (e.g. "The Conduit Duelist").',
    },
    primaryAttribute: {
      type: 'string',
      enum: ['Strength', 'Agility', 'Intelligence', 'Universal'],
    },
    attackType: {
      type: 'string',
      enum: ['Melee', 'Ranged'],
    },
    faction: {
      type: 'string',
      enum: ['Radiant', 'Dire', 'Neutral'],
    },
    complexity: {
      type: 'integer',
      minimum: 1,
      maximum: 3,
      description: 'Hero mechanical complexity from 1 (straightforward) to 3 (high skill ceiling).',
    },
    roles: {
      type: 'array',
      minItems: 2,
      maxItems: 4,
      items: {
        type: 'string',
        enum: ['Carry', 'Support', 'Nuker', 'Disabler', 'Durable', 'Escape', 'Pusher', 'Initiator'],
      },
      description: '2 to 4 official Dota 2 hero roles.',
    },
    baseStats: {
      type: 'object',
      properties: {
        str: {
          type: 'string',
          description: 'Strength base and gain formatted strictly as "<base> + <gain>", e.g. "21 + 2.4".',
        },
        agi: {
          type: 'string',
          description: 'Agility base and gain formatted strictly as "<base> + <gain>", e.g. "22 + 2.6".',
        },
        int: {
          type: 'string',
          description: 'Intelligence base and gain formatted strictly as "<base> + <gain>", e.g. "19 + 2.1".',
        },
        moveSpeed: {
          type: 'integer',
          minimum: 270,
          maximum: 340,
          description: 'Base movement speed between 270 and 340.',
        },
        armor: {
          type: 'number',
          minimum: -2,
          maximum: 9,
          description: 'Total level 1 starting armor (plausible Dota 2 baseline, typically -1 to 7).',
        },
        attackRange: {
          type: 'integer',
          minimum: 150,
          maximum: 700,
          description: 'Base attack range: 150-200 for Melee, 350-700 for Ranged.',
        },
      },
      required: ['str', 'agi', 'int', 'moveSpeed', 'armor', 'attackRange'],
    },
    visuals: {
      type: 'object',
      description: 'Visual concept summary and accent colors for the hero portrait.',
      properties: {
        primaryColor: {
          type: 'string',
          description: 'Hex color for armor/energy primary accent, e.g. "#D99B38".',
        },
        secondaryColor: {
          type: 'string',
          description: 'Hex color for rim light and secondary VFX, e.g. "#38BDF8".',
        },
        artCaption: {
          type: 'string',
          description: 'One concise sentence describing the hero appearance, armor, and signature weapons.',
        },
      },
      required: ['primaryColor', 'secondaryColor', 'artCaption'],
    },
    innate: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        summary: {
          type: 'string',
          description:
            'Crisp Patch 7.41+ Innate passive description: constant bonus or scales strictly with hero level (never with other ability levels). Include whether Break disables it. No lore fluff.',
        },
      },
      required: ['name', 'summary'],
    },
    talents: {
      type: 'array',
      minItems: 4,
      maxItems: 4,
      description: 'Exactly 4 Dota 2 Talent Tree tiers for levels 10, 15, 20, and 25.',
      items: {
        type: 'object',
        properties: {
          level: {
            type: 'integer',
            minimum: 10,
            maximum: 25,
          },
          left: {
            type: 'string',
            description: 'Concise left talent choice (e.g. "+1.5 Mana Regen" or "-2s Tether Cooldown").',
          },
          right: {
            type: 'string',
            description: 'Concise right talent choice offering a distinct build path.',
          },
        },
        required: ['level', 'left', 'right'],
      },
    },
    abilities: {
      type: 'array',
      minItems: 4,
      maxItems: 4,
      items: {
        type: 'object',
        properties: {
          slot: {
            type: 'string',
            enum: ['Q', 'W', 'E', 'R'],
          },
          name: { type: 'string' },
          type: {
            type: 'string',
            enum: ['Active', 'Passive', 'Toggle'],
          },
          cooldown: {
            type: 'string',
            description: 'Scaled cooldown string across levels (e.g. "16/14/12/10s", "90/75/60s", or "Passive").',
          },
          manaCost: {
            type: 'string',
            description: 'Scaled mana cost string (e.g. "80/95/110/125", "150/200/250", or "0").',
          },
          summary: {
            type: 'string',
            description:
              'Crisp mechanics-only tooltip: include targeting, cast point if relevant, damage type, scaling numbers, dispel rule, and debuff-immunity interaction.',
          },
        },
        required: ['slot', 'name', 'type', 'cooldown', 'manaCost', 'summary'],
      },
      description: 'Exactly 4 abilities ordered Q, W, E, R.',
    },
    aghanims: {
      type: 'object',
      properties: {
        shard: {
          type: 'string',
          description: "Aghanim's Shard (1400g) upgrade or new sub-ability with concrete mechanics.",
        },
        scepter: {
          type: 'string',
          description: "Aghanim's Scepter (4200g) transformative upgrade with concrete mechanics.",
        },
      },
      required: ['shard', 'scepter'],
    },
    lore: {
      type: 'string',
      description: 'Concise, grounded Dota 2 hero biography (1-2 paragraphs) completely separate from ability mechanics.',
    },
    voiceLines: {
      type: 'array',
      minItems: 3,
      maxItems: 3,
      items: { type: 'string' },
      description: 'Exactly 3 memorable in-character Dota 2 voice lines (e.g. spawn, kill, or rare line).',
    },
  },
  required: [
    'name',
    'title',
    'primaryAttribute',
    'attackType',
    'faction',
    'complexity',
    'roles',
    'baseStats',
    'visuals',
    'innate',
    'talents',
    'abilities',
    'aghanims',
    'lore',
    'voiceLines',
  ],
} as const;

export interface ValidationResult {
  valid: boolean;
  hero?: HeroBlueprint;
  errors: string[];
}

function isNonEmptyString(val: unknown): val is string {
  return typeof val === 'string' && val.trim().length > 0;
}

function isValidHexColor(val: unknown): val is string {
  return typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val.trim());
}

function normalizeStatGain(val: unknown): string | null {
  if (!isNonEmptyString(val)) return null;
  const cleaned = val.trim().replace(/\s*\+\s*/g, ' + ');
  if (/^\d+(\.\d+)?\s\+\s\d+(\.\d+)?$/.test(cleaned)) {
    return cleaned;
  }
  return cleaned;
}

const ATTRIBUTE_DEFAULT_COLORS: Record<PrimaryAttribute, { primary: string; secondary: string }> = {
  Strength: { primary: '#E0483B', secondary: '#F97316' },
  Agility: { primary: '#22C55E', secondary: '#34D399' },
  Intelligence: { primary: '#38BDF8', secondary: '#818CF8' },
  Universal: { primary: '#D99B38', secondary: '#38BDF8' },
};

export function inferHeroVisuals(
  hero: Pick<HeroBlueprint, 'name' | 'title' | 'primaryAttribute' | 'attackType' | 'faction' | 'roles' | 'lore'>
): HeroVisualDesign {
  const corpus = `${hero.name} ${hero.title} ${hero.lore} ${hero.roles.join(' ')}`.toLowerCase();
  const defaults = ATTRIBUTE_DEFAULT_COLORS[hero.primaryAttribute];

  let silhouette: HeroSilhouette = 'duelist';
  if (hero.primaryAttribute === 'Strength')
    silhouette =
      corpus.includes('titan') || corpus.includes('golem') || corpus.includes('molten')
        ? 'colossus'
        : 'vanguard';
  else if (hero.primaryAttribute === 'Intelligence')
    silhouette = corpus.includes('clock') || corpus.includes('forge') ? 'artificer' : 'arcanist';
  else if (hero.primaryAttribute === 'Agility')
    silhouette =
      hero.attackType === 'Ranged'
        ? 'ranger'
        : corpus.includes('shadow') || corpus.includes('phantom')
        ? 'phantom'
        : 'duelist';
  else silhouette = hero.roles.includes('Support') ? 'warden' : 'duelist';

  let headgear: HeroHeadgear = 'visored_helm';
  if (corpus.includes('hood') || corpus.includes('cloak') || corpus.includes('shadow'))
    headgear = 'hood';
  else if (corpus.includes('horn') || corpus.includes('demon') || hero.faction === 'Dire')
    headgear = 'horned_helm';
  else if (corpus.includes('crown') || corpus.includes('king') || corpus.includes('queen'))
    headgear = 'crown';
  else if (corpus.includes('astral') || corpus.includes('radiant') || corpus.includes('oracle'))
    headgear = 'halo';
  else if (corpus.includes('mask') || corpus.includes('duelist')) headgear = 'mask';

  let weapon: HeroWeapon = 'greatsword';
  if (corpus.includes('tether') || corpus.includes('thread') || corpus.includes('loom'))
    weapon = 'tether_blades';
  else if (corpus.includes('chain') || corpus.includes('whip') || corpus.includes('shackle'))
    weapon = 'chain_whip';
  else if (corpus.includes('hammer') || corpus.includes('maul')) weapon = 'warhammer';
  else if (
    corpus.includes('gauntlet') ||
    corpus.includes('fist') ||
    corpus.includes('molten') ||
    corpus.includes('basalt')
  )
    weapon = 'molten_gauntlets';
  else if (corpus.includes('spear') || corpus.includes('lance') || corpus.includes('halberd'))
    weapon = 'spear_lance';
  else if (hero.attackType === 'Ranged' && hero.primaryAttribute === 'Agility') weapon = 'longbow';
  else if (hero.attackType === 'Ranged' && hero.primaryAttribute === 'Intelligence')
    weapon = 'arcane_staff';
  else if (hero.attackType === 'Ranged') weapon = 'floating_orbs';
  else if (hero.primaryAttribute === 'Agility') weapon = 'twin_daggers';

  let aura: HeroAura = 'arcane_runes';
  if (corpus.includes('tether') || corpus.includes('bond') || corpus.includes('link'))
    aura = 'tether_arcs';
  else if (
    corpus.includes('molten') ||
    corpus.includes('fire') ||
    corpus.includes('flame') ||
    corpus.includes('cinder')
  )
    aura = 'molten_embers';
  else if (corpus.includes('frost') || corpus.includes('ice') || corpus.includes('glacier'))
    aura = 'frost_shards';
  else if (corpus.includes('venom') || corpus.includes('poison') || corpus.includes('toxic'))
    aura = 'venom_mist';
  else if (corpus.includes('storm') || corpus.includes('lightning') || corpus.includes('volt'))
    aura = 'storm_lightning';
  else if (corpus.includes('shadow') || corpus.includes('void') || hero.faction === 'Dire')
    aura = 'shadow_wisps';
  else if (hero.faction === 'Radiant') aura = 'radiant_flare';

  return {
    silhouette,
    headgear,
    weapon,
    aura,
    primaryColor: defaults.primary,
    secondaryColor: defaults.secondary,
    artCaption: `${hero.faction} ${hero.primaryAttribute.toLowerCase()} ${hero.attackType.toLowerCase()} silhouette forged in dark plate and signature ${weapon.replace('_', ' ')}.`,
  };
}

export function inferAbilityIconArt(
  ability: Pick<HeroAbility, 'slot' | 'name' | 'type' | 'summary'>,
  primaryAttribute: PrimaryAttribute
): AbilityIconDesign {
  const text = `${ability.name} ${ability.summary}`.toLowerCase();
  const baseColors = ATTRIBUTE_DEFAULT_COLORS[primaryAttribute];

  let motif: SpellIconMotif = 'pulse_ring';
  if (text.includes('tether') || text.includes('link') || text.includes('bond'))
    motif = 'tether_link';
  else if (
    text.includes('chain') ||
    text.includes('shackle') ||
    text.includes('root') ||
    text.includes('snare')
  )
    motif = 'chain_snare';
  else if (
    text.includes('dash') ||
    text.includes('blink') ||
    text.includes('leap') ||
    text.includes('teleport') ||
    text.includes('lunge')
  )
    motif = 'blink_dash';
  else if (
    text.includes('shield') ||
    text.includes('armor') ||
    text.includes('barrier') ||
    text.includes('block') ||
    text.includes('save')
  )
    motif = 'shield_ward';
  else if (
    text.includes('vision') ||
    text.includes('sight') ||
    text.includes('reveal') ||
    text.includes('eye') ||
    text.includes('corridor')
  )
    motif = 'eye_vision';
  else if (
    text.includes('vortex') ||
    text.includes('pull') ||
    text.includes('gravity') ||
    text.includes('singularity')
  )
    motif = 'vortex_pull';
  else if (
    text.includes('molten') ||
    text.includes('basalt') ||
    text.includes('slam') ||
    text.includes('fissure') ||
    text.includes('volcan')
  )
    motif = 'ember_slam';
  else if (
    text.includes('frost') ||
    text.includes('ice') ||
    text.includes('chill') ||
    text.includes('freeze')
  )
    motif = 'frost_lance';
  else if (
    text.includes('lightning') ||
    text.includes('bolt') ||
    text.includes('shock') ||
    text.includes('spark')
  )
    motif = 'bolt_strike';
  else if (
    text.includes('meteor') ||
    text.includes('sky') ||
    text.includes('astral') ||
    text.includes('star')
  )
    motif = 'meteor_fall';
  else if (
    text.includes('veil') ||
    text.includes('invisible') ||
    text.includes('phase') ||
    text.includes('cloak') ||
    text.includes('shadow')
  )
    motif = 'spectral_veil';
  else if (
    text.includes('venom') ||
    text.includes('poison') ||
    text.includes('acid') ||
    text.includes('fang')
  )
    motif = 'venom_fang';
  else if (
    text.includes('arrow') ||
    text.includes('volley') ||
    text.includes('projectile') ||
    text.includes('shot')
  )
    motif = 'arrow_volley';
  else if (text.includes('hammer') || text.includes('crush') || text.includes('smash'))
    motif = 'hammer_crush';
  else if (text.includes('flurry') || text.includes('combo') || text.includes('rapid'))
    motif = 'blade_flurry';
  else if (
    text.includes('slash') ||
    text.includes('cleave') ||
    text.includes('strike') ||
    text.includes('blade')
  )
    motif = 'slash_cleave';
  else if (text.includes('orb') || text.includes('sphere') || text.includes('rune'))
    motif = 'arcane_orb';
  else if (ability.slot === 'R') motif = 'rune_nova';
  else if (ability.type === 'Passive') motif = 'crown_aura';

  const backdropsBySlot: Record<AbilitySlot, SpellIconBackdrop> = {
    Q: 'diagonal_surge',
    W: 'arcane_grid',
    E: 'vortex_swirl',
    R: 'celestial_halo',
  };

  let primaryColor = baseColors.primary;
  let accentColor = baseColors.secondary;
  if (text.includes('pure damage')) {
    primaryColor = '#F59E0B';
    accentColor = '#FEF08A';
  } else if (text.includes('magical damage')) {
    primaryColor = '#38BDF8';
    accentColor = '#BAE6FD';
  } else if (text.includes('physical damage')) {
    primaryColor = '#E0483B';
    accentColor = '#FCA5A5';
  } else if (ability.slot === 'R') {
    primaryColor = '#D99B38';
    accentColor = '#FDE68A';
  }

  return {
    motif,
    backdrop:
      text.includes('stone') || text.includes('basalt') || text.includes('earth')
        ? 'fractured_stone'
        : backdropsBySlot[ability.slot],
    primaryColor,
    accentColor,
  };
}

function parseVisualDesign(
  raw: unknown,
  fallbackHero: Pick<
    HeroBlueprint,
    'name' | 'title' | 'primaryAttribute' | 'attackType' | 'faction' | 'roles' | 'lore'
  >
): HeroVisualDesign {
  const inferred = inferHeroVisuals(fallbackHero);
  if (!raw || typeof raw !== 'object') return inferred;
  const obj = raw as Record<string, unknown>;
  return {
    silhouette: VALID_SILHOUETTES.includes(obj.silhouette as HeroSilhouette)
      ? (obj.silhouette as HeroSilhouette)
      : inferred.silhouette,
    headgear: VALID_HEADGEAR.includes(obj.headgear as HeroHeadgear)
      ? (obj.headgear as HeroHeadgear)
      : inferred.headgear,
    weapon: VALID_WEAPONS.includes(obj.weapon as HeroWeapon)
      ? (obj.weapon as HeroWeapon)
      : inferred.weapon,
    aura: VALID_AURAS.includes(obj.aura as HeroAura) ? (obj.aura as HeroAura) : inferred.aura,
    primaryColor: isValidHexColor(obj.primaryColor)
      ? obj.primaryColor.trim()
      : inferred.primaryColor,
    secondaryColor: isValidHexColor(obj.secondaryColor)
      ? obj.secondaryColor.trim()
      : inferred.secondaryColor,
    artCaption: isNonEmptyString(obj.artCaption) ? obj.artCaption.trim() : inferred.artCaption,
  };
}

function parseAbilityIconDesign(
  raw: unknown,
  ability: Pick<HeroAbility, 'slot' | 'name' | 'type' | 'summary'>,
  primaryAttribute: PrimaryAttribute
): AbilityIconDesign {
  const inferred = inferAbilityIconArt(ability, primaryAttribute);
  if (!raw || typeof raw !== 'object') return inferred;
  const obj = raw as Record<string, unknown>;
  return {
    motif: VALID_SPELL_MOTIFS.includes(obj.motif as SpellIconMotif)
      ? (obj.motif as SpellIconMotif)
      : inferred.motif,
    backdrop: VALID_SPELL_BACKDROPS.includes(obj.backdrop as SpellIconBackdrop)
      ? (obj.backdrop as SpellIconBackdrop)
      : inferred.backdrop,
    primaryColor: isValidHexColor(obj.primaryColor)
      ? obj.primaryColor.trim()
      : inferred.primaryColor,
    accentColor: isValidHexColor(obj.accentColor) ? obj.accentColor.trim() : inferred.accentColor,
  };
}

export function extractJsonCandidate(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const body = fenced ? fenced[1].trim() : trimmed;
  const firstBrace = body.indexOf('{');
  const lastBrace = body.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return body.slice(firstBrace, lastBrace + 1);
  }
  return body;
}

export function validateHeroBlueprint(raw: unknown): ValidationResult {
  const errors: string[] = [];
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { valid: false, errors: ['Root response must be a JSON object.'] };
  }

  const obj = raw as Record<string, unknown>;

  if (!isNonEmptyString(obj.name)) errors.push('Missing or empty "name".');
  if (!isNonEmptyString(obj.title)) errors.push('Missing or empty "title".');

  if (!VALID_ATTRIBUTES.includes(obj.primaryAttribute as PrimaryAttribute)) {
    errors.push(`Invalid "primaryAttribute": expected one of ${VALID_ATTRIBUTES.join(', ')}.`);
  }
  if (!VALID_ATTACK_TYPES.includes(obj.attackType as AttackType)) {
    errors.push('Invalid "attackType": expected Melee or Ranged.');
  }
  if (!VALID_FACTIONS.includes(obj.faction as Faction)) {
    errors.push('Invalid "faction": expected Radiant, Dire, or Neutral.');
  }

  const complexityNum = Number(obj.complexity);
  if (!Number.isInteger(complexityNum) || complexityNum < 1 || complexityNum > 3) {
    errors.push('Invalid "complexity": must be an integer 1, 2, or 3.');
  }

  const rolesRaw = Array.isArray(obj.roles) ? obj.roles : [];
  const validRoles = Array.from(
    new Set(rolesRaw.filter((r): r is HeroRole => VALID_ROLES.includes(r as HeroRole)))
  ).slice(0, 4);
  if (validRoles.length < 2) {
    errors.push(`"roles" must contain 2 to 4 valid Dota 2 roles (${VALID_ROLES.join(', ')}).`);
  }

  const statsObj = (obj.baseStats && typeof obj.baseStats === 'object' ? obj.baseStats : null) as
    | Record<string, unknown>
    | null;
  let baseStats: HeroBaseStats | null = null;
  if (!statsObj) {
    errors.push('Missing "baseStats" object.');
  } else {
    const str = normalizeStatGain(statsObj.str);
    const agi = normalizeStatGain(statsObj.agi);
    const int = normalizeStatGain(statsObj.int);
    const moveSpeed = Math.round(Number(statsObj.moveSpeed));
    const armor = Number(statsObj.armor);
    const attackRange = Math.round(Number(statsObj.attackRange));

    if (!str) errors.push('baseStats.str must be a "base + gain" string.');
    if (!agi) errors.push('baseStats.agi must be a "base + gain" string.');
    if (!int) errors.push('baseStats.int must be a "base + gain" string.');
    if (!Number.isFinite(moveSpeed) || moveSpeed < 270 || moveSpeed > 340) {
      errors.push('baseStats.moveSpeed must be a number between 270 and 340.');
    }
    if (!Number.isFinite(armor)) {
      errors.push('baseStats.armor must be a valid number.');
    }
    if (!Number.isFinite(attackRange) || attackRange < 150 || attackRange > 700) {
      errors.push('baseStats.attackRange must be a number between 150 and 700.');
    }

    if (
      str &&
      agi &&
      int &&
      Number.isFinite(moveSpeed) &&
      Number.isFinite(armor) &&
      Number.isFinite(attackRange)
    ) {
      baseStats = {
        str,
        agi,
        int,
        moveSpeed,
        armor: Math.round(armor * 10) / 10,
        attackRange,
      };
    }
  }

  const innateObj = (obj.innate && typeof obj.innate === 'object' ? obj.innate : null) as
    | Record<string, unknown>
    | null;
  if (!innateObj || !isNonEmptyString(innateObj.name) || !isNonEmptyString(innateObj.summary)) {
    errors.push('Missing valid "innate" object with name and summary.');
  }

  const talentsRaw = Array.isArray(obj.talents) ? obj.talents : [];
  const talentsByLevel = new Map<TalentLevel, TalentTier>();
  for (const t of talentsRaw) {
    if (t && typeof t === 'object') {
      const tObj = t as Record<string, unknown>;
      const level = Number(tObj.level) as TalentLevel;
      if (
        VALID_TALENT_LEVELS.includes(level) &&
        isNonEmptyString(tObj.left) &&
        isNonEmptyString(tObj.right)
      ) {
        talentsByLevel.set(level, {
          level,
          left: tObj.left.trim(),
          right: tObj.right.trim(),
        });
      }
    }
  }
  const orderedTalents = VALID_TALENT_LEVELS.map((lvl) => talentsByLevel.get(lvl)).filter(
    (t): t is TalentTier => Boolean(t)
  );
  if (orderedTalents.length !== 4) {
    errors.push(
      '"talents" must contain exactly 4 tiers for levels 10, 15, 20, and 25 with left and right strings.'
    );
  }

  const primaryAttr = VALID_ATTRIBUTES.includes(obj.primaryAttribute as PrimaryAttribute)
    ? (obj.primaryAttribute as PrimaryAttribute)
    : 'Universal';

  const abilitiesRaw = Array.isArray(obj.abilities) ? obj.abilities : [];
  const abilitiesBySlot = new Map<AbilitySlot, HeroAbility>();
  for (const a of abilitiesRaw) {
    if (a && typeof a === 'object') {
      const aObj = a as Record<string, unknown>;
      const slot = String(aObj.slot ?? '').toUpperCase() as AbilitySlot;
      const type = aObj.type as AbilityType;
      if (
        VALID_SLOTS.includes(slot) &&
        isNonEmptyString(aObj.name) &&
        VALID_ABILITY_TYPES.includes(type) &&
        isNonEmptyString(aObj.cooldown) &&
        isNonEmptyString(aObj.manaCost) &&
        isNonEmptyString(aObj.summary)
      ) {
        const baseAbility = {
          slot,
          name: aObj.name.trim(),
          type,
          cooldown: aObj.cooldown.trim(),
          manaCost: aObj.manaCost.trim(),
          summary: aObj.summary.trim(),
        };
        abilitiesBySlot.set(slot, {
          ...baseAbility,
          iconArt: parseAbilityIconDesign(aObj.iconArt, baseAbility, primaryAttr),
        });
      }
    }
  }
  const orderedAbilities = VALID_SLOTS.map((slot) => abilitiesBySlot.get(slot)).filter(
    (a): a is HeroAbility => Boolean(a)
  );
  if (orderedAbilities.length !== 4) {
    errors.push(
      '"abilities" must contain exactly 4 valid entries for slots Q, W, E, and R with name, type (Active|Passive|Toggle), cooldown, manaCost, and summary.'
    );
  }

  const aghsObj = (obj.aghanims && typeof obj.aghanims === 'object' ? obj.aghanims : null) as
    | Record<string, unknown>
    | null;
  if (!aghsObj || !isNonEmptyString(aghsObj.shard) || !isNonEmptyString(aghsObj.scepter)) {
    errors.push('Missing valid "aghanims" object with shard and scepter strings.');
  }

  if (!isNonEmptyString(obj.lore)) {
    errors.push('Missing or empty "lore" string.');
  }

  const voiceLinesRaw = Array.isArray(obj.voiceLines) ? obj.voiceLines : [];
  const validVoiceLines = voiceLinesRaw
    .filter((v): v is string => isNonEmptyString(v))
    .map((v) => v.trim().replace(/^["']|["']$/g, ''));
  if (validVoiceLines.length !== 3) {
    errors.push('"voiceLines" must contain exactly 3 non-empty strings.');
  }

  if (errors.length > 0 || !baseStats || !innateObj || !aghsObj) {
    return { valid: false, errors };
  }

  const heroCore = {
    name: (obj.name as string).trim(),
    title: (obj.title as string).trim(),
    primaryAttribute: obj.primaryAttribute as PrimaryAttribute,
    attackType: obj.attackType as AttackType,
    faction: obj.faction as Faction,
    complexity: complexityNum as 1 | 2 | 3,
    roles: validRoles,
    baseStats,
    innate: {
      name: (innateObj.name as string).trim(),
      summary: (innateObj.summary as string).trim(),
    },
    talents: [
      orderedTalents[0],
      orderedTalents[1],
      orderedTalents[2],
      orderedTalents[3],
    ] as [TalentTier, TalentTier, TalentTier, TalentTier],
    abilities: [
      orderedAbilities[0],
      orderedAbilities[1],
      orderedAbilities[2],
      orderedAbilities[3],
    ] as [HeroAbility, HeroAbility, HeroAbility, HeroAbility],
    aghanims: {
      shard: (aghsObj.shard as string).trim(),
      scepter: (aghsObj.scepter as string).trim(),
    },
    lore: (obj.lore as string).trim(),
    voiceLines: [validVoiceLines[0], validVoiceLines[1], validVoiceLines[2]] as [
      string,
      string,
      string,
    ],
  };

  return {
    valid: true,
    errors: [],
    hero: {
      ...heroCore,
      visuals: parseVisualDesign(obj.visuals, heroCore),
    },
  };
}

export function heroToSlug(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'custom-dota2-hero';
}

export function heroToMarkdown(hero: HeroBlueprint): string {
  const complexityPips = '◆'.repeat(hero.complexity) + '◇'.repeat(3 - hero.complexity);
  const lines: string[] = [
    `# ${hero.name} — ${hero.title}`,
    '',
    `**Primary Attribute:** ${hero.primaryAttribute} | **Attack Type:** ${hero.attackType} | **Faction:** ${hero.faction} | **Complexity:** ${complexityPips} (${hero.complexity}/3)`,
    `**Roles:** ${hero.roles.join(' · ')}`,
    '',
  ];

  if (hero.visuals?.artCaption) {
    lines.push(`*Visual Concept:* ${hero.visuals.artCaption}`, '');
  }

  lines.push(
    '## Base Stats',
    '',
    '| STR | AGI | INT | Move Speed | Armor | Attack Range |',
    '| --- | --- | --- | --- | --- | --- |',
    `| ${hero.baseStats.str} | ${hero.baseStats.agi} | ${hero.baseStats.int} | ${hero.baseStats.moveSpeed} | ${hero.baseStats.armor} | ${hero.baseStats.attackRange} |`,
    '',
    `## Innate — ${hero.innate.name}`,
    '',
    hero.innate.summary,
    '',
    '## Talent Tree',
    '',
    '| Left Talent | Level | Right Talent |',
    '| --- | :---: | --- |',
    ...[...hero.talents]
      .sort((a, b) => b.level - a.level)
      .map((t) => `| ${t.left} | **${t.level}** | ${t.right} |`),
    '',
    '## Abilities',
    ''
  );

  for (const ability of hero.abilities) {
    lines.push(
      `### [${ability.slot}] ${ability.name} (${ability.type})`,
      `- **Cooldown:** ${ability.cooldown} | **Mana Cost:** ${ability.manaCost}`,
      '',
      ability.summary,
      ''
    );
  }

  lines.push(
    "## Aghanim's Upgrades",
    '',
    `- **Aghanim's Shard:** ${hero.aghanims.shard}`,
    `- **Aghanim's Scepter:** ${hero.aghanims.scepter}`,
    '',
    '## Lore',
    '',
    hero.lore,
    '',
    '## Voice Lines',
    '',
    ...hero.voiceLines.map((line, i) => `${i + 1}. "${line}"`),
    ''
  );

  return lines.join('\n');
}
