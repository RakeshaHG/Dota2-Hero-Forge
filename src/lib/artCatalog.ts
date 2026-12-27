import type {
  AbilitySlot,
  AttackType,
  Faction,
  HeroAbility,
  HeroBlueprint,
  HeroRole,
  PrimaryAttribute,
} from '../types/hero';

export type HeroPortraitId = string;

export interface HeroPortraitGrid {
  col: number;
  row: number;
  gridSize: number;
  cropPercent: number;
}

export interface HeroPortraitEntry {
  id: HeroPortraitId;
  label: string;
  url: string;
  grid?: HeroPortraitGrid;
  attributes: PrimaryAttribute[];
  attackTypes: AttackType[];
  factions: Faction[];
  roles: HeroRole[];
  keywords: string[];
}

export type SpellTileId = string;

export interface SpellTileSpec {
  id: SpellTileId;
  sheet: string;
  col: number;
  row: number;
  gridSize?: number;
  gridRows?: number;
  cropPercent: number;
  label: string;
  glowColor: string;
  keywords: string[];
}

function heroGridEntry(
  id: string,
  label: string,
  url: string,
  col: number,
  row: number,
  gridSize: number,
  cropPercent: number,
  attributes: PrimaryAttribute[],
  attackTypes: AttackType[],
  factions: Faction[],
  roles: HeroRole[],
  keywords: string[]
): HeroPortraitEntry {
  return {
    id,
    label,
    url,
    grid: { col, row, gridSize, cropPercent },
    attributes,
    attackTypes,
    factions,
    roles,
    keywords,
  };
}

function spellGridEntry(
  id: string,
  sheet: string,
  col: number,
  row: number,
  gridSize: number,
  cropPercent: number,
  label: string,
  glowColor: string,
  keywords: string[],
  gridRows?: number
): SpellTileSpec {
  return { id, sheet, col, row, gridSize, gridRows, cropPercent, label, glowColor, keywords };
}

export const HERO_PORTRAIT_CATALOG: readonly HeroPortraitEntry[] = [
  {
    id: 'universal_duelist',
    label: 'Astral Tether Duelist',
    url: '/src/assets/images/dota_hero_universal_1798381165746.webp',
    attributes: ['Universal'],
    attackTypes: ['Melee'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Carry', 'Escape', 'Initiator'],
    keywords: ['tether', 'duelist', 'tempo', 'loom', 'thread', 'bond', 'blade', 'mid', 'astral', 'conduit', 'universal'],
  },
  {
    id: 'strength_colossus',
    label: 'Molten Basalt Colossus',
    url: '/src/assets/images/dota_hero_strength_1798381168601.webp',
    attributes: ['Strength'],
    attackTypes: ['Melee'],
    factions: ['Dire', 'Neutral'],
    roles: ['Durable', 'Initiator'],
    keywords: ['molten', 'basalt', 'lava', 'magma', 'volcan', 'golem', 'colossus', 'titan', 'stone', 'earth', 'forge', 'ember', 'vanguard', 'juggernaut'],
  },
  {
    id: 'intelligence_mystic',
    label: 'Sapphire Astrolabe Mystic',
    url: '/src/assets/images/dota_hero_intelligence_1798381168014.webp',
    attributes: ['Intelligence', 'Universal'],
    attackTypes: ['Ranged'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Support', 'Nuker', 'Disabler'],
    keywords: ['arcane', 'mystic', 'oracle', 'vision', 'corridor', 'star', 'astrolabe', 'staff', 'mage', 'wizard', 'crystal', 'mana', 'seer', 'sage', 'tactical'],
  },
  {
    id: 'agility_assassin',
    label: 'Emerald Shadow Stalker',
    url: '/src/assets/images/dota_hero_agility_1798381169248.webp',
    attributes: ['Agility'],
    attackTypes: ['Melee'],
    factions: ['Dire', 'Neutral'],
    roles: ['Carry', 'Escape', 'Nuker'],
    keywords: ['assassin', 'shadow', 'venom', 'poison', 'toxic', 'viper', 'dagger', 'stalker', 'phantom', 'stealth', 'ninja', 'agile', 'rogue', 'forest'],
  },
  {
    id: 'frost_warden',
    label: 'Glacial Frost Sovereign',
    url: '/src/assets/images/dota_hero_frost_warden_1798382028668.webp',
    attributes: ['Strength', 'Intelligence'],
    attackTypes: ['Melee'],
    factions: ['Dire', 'Neutral'],
    roles: ['Durable', 'Disabler', 'Initiator'],
    keywords: ['frost', 'ice', 'glacier', 'winter', 'cold', 'frozen', 'chill', 'snow', 'lich', 'halberd', 'king', 'sovereign', 'cryo', 'tundra'],
  },
  {
    id: 'demon_warlock',
    label: 'Abyssal Demon Warlock',
    url: '/src/assets/images/dota_hero_demon_warlock_1798382031737.webp',
    attributes: ['Intelligence', 'Universal'],
    attackTypes: ['Ranged'],
    factions: ['Dire'],
    roles: ['Nuker', 'Disabler', 'Support', 'Pusher'],
    keywords: ['demon', 'warlock', 'abyss', 'hell', 'devil', 'necromancer', 'undead', 'skull', 'soul', 'blood', 'curse', 'hex', 'grimoire', 'fiend', 'infernal', 'doom', 'dark'],
  },
  {
    id: 'radiant_paladin',
    label: 'Solar Radiant Paladin',
    url: '/src/assets/images/dota_hero_radiant_paladin_1798382032113.webp',
    attributes: ['Strength', 'Universal'],
    attackTypes: ['Melee'],
    factions: ['Radiant'],
    roles: ['Durable', 'Support', 'Initiator'],
    keywords: ['paladin', 'holy', 'solar', 'sun', 'light', 'radiant', 'divine', 'knight', 'shield', 'hammer', 'templar', 'guardian', 'heal', 'crusader', 'angel', 'celestial', 'warden'],
  },
  {
    id: 'mech_artificer',
    label: 'Storm Rail Artificer',
    url: '/src/assets/images/dota_hero_mech_artificer_1798382031366.webp',
    attributes: ['Agility', 'Intelligence', 'Universal'],
    attackTypes: ['Ranged'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Carry', 'Nuker', 'Pusher'],
    keywords: ['artificer', 'clockwork', 'mech', 'engineer', 'sniper', 'marksman', 'crossbow', 'gun', 'rifle', 'bow', 'ranger', 'lightning', 'storm', 'volt', 'coil', 'gadget', 'tinker', 'archer', 'hunter'],
  },
  {
    id: 'abyssal_corsair',
    label: 'Abyssal Tide Corsair',
    url: '/src/assets/images/dota_hero_abyssal_corsair_1798382455488.webp',
    attributes: ['Strength', 'Agility', 'Universal'],
    attackTypes: ['Melee'],
    factions: ['Dire', 'Neutral'],
    roles: ['Initiator', 'Disabler', 'Carry', 'Durable'],
    keywords: ['pirate', 'corsair', 'tide', 'sea', 'ocean', 'water', 'wave', 'ghost', 'captain', 'kraken', 'anchor', 'ship', 'cutlass', 'lantern', 'abyssal', 'drowned', 'mariner', 'brine'],
  },
  {
    id: 'verdant_druid',
    label: 'Verdant Forest Druid',
    url: '/src/assets/images/dota_hero_verdant_druid_1798382454941.webp',
    attributes: ['Intelligence', 'Universal', 'Strength'],
    attackTypes: ['Ranged', 'Melee'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Support', 'Disabler', 'Pusher', 'Durable'],
    keywords: ['druid', 'nature', 'forest', 'tree', 'treant', 'bark', 'vine', 'root', 'leaf', 'antler', 'wisp', 'beast', 'wolf', 'spirit', 'totem', 'grove', 'verdant', 'wild', 'summon'],
  },
  {
    id: 'void_reaver',
    label: 'Cosmic Void Reaver',
    url: '/src/assets/images/dota_hero_void_reaver_1798382457603.webp',
    attributes: ['Universal', 'Agility', 'Intelligence'],
    attackTypes: ['Melee'],
    factions: ['Dire', 'Neutral'],
    roles: ['Carry', 'Escape', 'Initiator', 'Disabler'],
    keywords: ['void', 'cosmic', 'space', 'gravity', 'rift', 'galaxy', 'star', 'astral', 'scythe', 'chrono', 'dimension', 'nebula', 'celestial', 'reaver', 'phantom', 'entropy', 'singularity'],
  },
  {
    id: 'dragon_lancer',
    label: 'Draconic Sky-Lancer',
    url: '/src/assets/images/dota_hero_dragon_lancer_1798382457892.webp',
    attributes: ['Strength', 'Agility', 'Universal'],
    attackTypes: ['Melee'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Carry', 'Initiator', 'Durable', 'Nuker'],
    keywords: ['dragon', 'draconic', 'wyrm', 'lancer', 'spear', 'halberd', 'scale', 'flame', 'fire', 'wing', 'sky', 'knight', 'polearm', 'ember', 'crimson', 'warlord', 'pike'],
  },
  // Batch 4 — 2x2 Hero Portrait Grids (16 Heroes across 4 sheets)
  {
    id: 'desert_pharaoh',
    label: 'Desert Sun-Pharaoh',
    url: '/src/assets/images/dota_heroes_grid_sand_storm_1798383022431.webp',
    grid: { col: 0, row: 0, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Universal', 'Strength', 'Agility'],
    attackTypes: ['Melee'],
    factions: ['Neutral', 'Dire'],
    roles: ['Carry', 'Initiator', 'Durable'],
    keywords: ['desert', 'sand', 'pharaoh', 'jackal', 'anubis', 'dune', 'gold', 'khopesh', 'sun', 'ancient', 'tomb', 'scarab', 'warlord', 'mirage'],
  },
  {
    id: 'tempest_monk',
    label: 'Tempest Cloud Monk',
    url: '/src/assets/images/dota_heroes_grid_sand_storm_1798383022431.webp',
    grid: { col: 1, row: 0, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Agility', 'Universal', 'Intelligence'],
    attackTypes: ['Melee', 'Ranged'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Escape', 'Nuker', 'Carry', 'Initiator'],
    keywords: ['monk', 'storm', 'tempest', 'lightning', 'thunder', 'wind', 'cloud', 'martial', 'spirit', 'fist', 'spark', 'static', 'zephyr', 'tempo'],
  },
  {
    id: 'forge_smith',
    label: 'Volcanic Forge-Smith',
    url: '/src/assets/images/dota_heroes_grid_sand_storm_1798383022431.webp',
    grid: { col: 0, row: 1, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Strength'],
    attackTypes: ['Melee'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Durable', 'Initiator', 'Disabler'],
    keywords: ['forge', 'smith', 'anvil', 'hammer', 'dwarf', 'iron', 'molten', 'magma', 'furnace', 'lava', 'armor', 'craft', 'brawler', 'offlane'],
  },
  {
    id: 'serpent_huntress',
    label: 'Jade Serpent Huntress',
    url: '/src/assets/images/dota_heroes_grid_sand_storm_1798383022431.webp',
    grid: { col: 1, row: 1, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Agility', 'Universal'],
    attackTypes: ['Melee'],
    factions: ['Dire', 'Neutral'],
    roles: ['Carry', 'Escape', 'Nuker'],
    keywords: ['serpent', 'jade', 'viper', 'snake', 'huntress', 'venom', 'poison', 'jungle', 'blade', 'emerald', 'scale', 'assassin', 'agile', 'strike'],
  },
  {
    id: 'vampire_lord',
    label: 'Crimson Vampire Lord',
    url: '/src/assets/images/dota_heroes_grid_shadow_blood_1798383021207.webp',
    grid: { col: 0, row: 0, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Agility', 'Strength', 'Universal'],
    attackTypes: ['Melee'],
    factions: ['Dire'],
    roles: ['Carry', 'Escape', 'Durable', 'Nuker'],
    keywords: ['vampire', 'blood', 'crimson', 'rapier', 'duelist', 'night', 'bat', 'lifesteal', 'gothic', 'lord', 'fencer', 'sanguine', 'drain'],
  },
  {
    id: 'plague_doctor',
    label: 'Plague Alchemist Doctor',
    url: '/src/assets/images/dota_heroes_grid_shadow_blood_1798383021207.webp',
    grid: { col: 1, row: 0, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Intelligence', 'Universal'],
    attackTypes: ['Ranged'],
    factions: ['Dire', 'Neutral'],
    roles: ['Support', 'Nuker', 'Disabler'],
    keywords: ['plague', 'alchemist', 'doctor', 'potion', 'flask', 'acid', 'toxic', 'chemical', 'vial', 'beak', 'lantern', 'blight', 'rot', 'brew'],
  },
  {
    id: 'death_knight',
    label: 'Skeletal Death Knight',
    url: '/src/assets/images/dota_heroes_grid_shadow_blood_1798383021207.webp',
    grid: { col: 0, row: 1, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Strength', 'Universal'],
    attackTypes: ['Melee'],
    factions: ['Dire'],
    roles: ['Durable', 'Initiator', 'Carry', 'Disabler'],
    keywords: ['skeleton', 'death', 'knight', 'undead', 'lich', 'bone', 'grave', 'wraith', 'soul', 'greatsword', 'rune', 'spectral', 'reaper'],
  },
  {
    id: 'nightmare_illusionist',
    label: 'Nightmare Illusionist',
    url: '/src/assets/images/dota_heroes_grid_shadow_blood_1798383021207.webp',
    grid: { col: 1, row: 1, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Intelligence', 'Universal'],
    attackTypes: ['Ranged'],
    factions: ['Dire', 'Neutral'],
    roles: ['Disabler', 'Nuker', 'Support', 'Escape'],
    keywords: ['illusion', 'mirror', 'mask', 'nightmare', 'dream', 'psychic', 'mind', 'clone', 'phantom', 'prism', 'violet', 'deceive', 'trickster'],
  },
  {
    id: 'valkyrie_seraph',
    label: 'Valkyrie Sky-Seraph',
    url: '/src/assets/images/dota_heroes_grid_wild_sky_1798383022194.webp',
    grid: { col: 0, row: 0, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Strength', 'Agility', 'Universal'],
    attackTypes: ['Melee'],
    factions: ['Radiant'],
    roles: ['Initiator', 'Support', 'Carry', 'Durable'],
    keywords: ['valkyrie', 'seraph', 'angel', 'wing', 'sky', 'spear', 'dawn', 'light', 'radiant', 'shield', 'holy', 'warrior', 'divine', 'flight'],
  },
  {
    id: 'totem_berserker',
    label: 'Savage Totem Berserker',
    url: '/src/assets/images/dota_heroes_grid_wild_sky_1798383022194.webp',
    grid: { col: 1, row: 0, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Strength', 'Agility'],
    attackTypes: ['Melee'],
    factions: ['Neutral', 'Dire'],
    roles: ['Carry', 'Durable', 'Initiator'],
    keywords: ['berserker', 'axe', 'wolf', 'tribal', 'savage', 'rage', 'fury', 'totem', 'barbarian', 'beast', 'brawler', 'frenzy', 'warlord'],
  },
  {
    id: 'crystal_sentinel',
    label: 'Crystal Golem Sentinel',
    url: '/src/assets/images/dota_heroes_grid_wild_sky_1798383022194.webp',
    grid: { col: 0, row: 1, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Strength', 'Intelligence', 'Universal'],
    attackTypes: ['Melee', 'Ranged'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Durable', 'Disabler', 'Initiator', 'Nuker'],
    keywords: ['crystal', 'golem', 'sentinel', 'gem', 'shard', 'prism', 'sapphire', 'amethyst', 'stone', 'arcane', 'construct', 'guardian', 'core'],
  },
  {
    id: 'starlight_ranger',
    label: 'Starlight Owl Ranger',
    url: '/src/assets/images/dota_heroes_grid_wild_sky_1798383022194.webp',
    grid: { col: 1, row: 1, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Agility', 'Intelligence'],
    attackTypes: ['Ranged'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Carry', 'Nuker', 'Escape', 'Support'],
    keywords: ['ranger', 'archer', 'bow', 'arrow', 'owl', 'moon', 'starlight', 'night', 'lunar', 'silver', 'hunter', 'marksman', 'sniper', 'feather'],
  },
  {
    id: 'chrono_archivist',
    label: 'Chrono-Mage Archivist',
    url: '/src/assets/images/dota_heroes_grid_arcane_iron_1798383023040.webp',
    grid: { col: 0, row: 0, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Intelligence', 'Universal'],
    attackTypes: ['Ranged'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Support', 'Disabler', 'Nuker'],
    keywords: ['chrono', 'time', 'archivist', 'sage', 'elder', 'wizard', 'astrolabe', 'clock', 'ring', 'hourglass', 'scholar', 'arcane', 'orbit'],
  },
  {
    id: 'siege_juggernaut',
    label: 'Ironclad Siege Juggernaut',
    url: '/src/assets/images/dota_heroes_grid_arcane_iron_1798383023040.webp',
    grid: { col: 1, row: 0, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Strength', 'Universal'],
    attackTypes: ['Melee', 'Ranged'],
    factions: ['Dire', 'Neutral'],
    roles: ['Durable', 'Pusher', 'Initiator', 'Nuker'],
    keywords: ['siege', 'cannon', 'mortar', 'iron', 'ironclad', 'juggernaut', 'fortress', 'steel', 'tank', 'bomb', 'artillery', 'mech', 'armor'],
  },
  {
    id: 'coral_siren',
    label: 'Coral Reef Siren',
    url: '/src/assets/images/dota_heroes_grid_arcane_iron_1798383023040.webp',
    grid: { col: 0, row: 1, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Agility', 'Intelligence', 'Universal'],
    attackTypes: ['Melee', 'Ranged'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Support', 'Disabler', 'Carry', 'Escape'],
    keywords: ['siren', 'coral', 'reef', 'ocean', 'sea', 'water', 'trident', 'naga', 'tide', 'song', 'deep', 'pearl', 'aquatic', 'wave'],
  },
  {
    id: 'phoenix_pyromancer',
    label: 'Cinder Phoenix Pyromancer',
    url: '/src/assets/images/dota_heroes_grid_arcane_iron_1798383023040.webp',
    grid: { col: 1, row: 1, cropPercent: 1.4, gridSize: 2 },
    attributes: ['Intelligence', 'Universal'],
    attackTypes: ['Ranged'],
    factions: ['Radiant', 'Neutral'],
    roles: ['Nuker', 'Support', 'Initiator', 'Pusher'],
    keywords: ['phoenix', 'fire', 'flame', 'pyromancer', 'cinder', 'ash', 'ember', 'sun', 'burn', 'inferno', 'solar', 'blaze', 'rebirth', 'heat'],
  },
  // Batch 5 — 3x3 Hero Portrait Grids (27 Heroes across 3 WebP sheets)
  heroGridEntry('minotaur_gladiator', 'Magma Minotaur Gladiator', '/src/assets/images/dota_heroes_3x3_realm_one_1798383766257.webp', 0, 0, 3, 1.0, ['Strength'], ['Melee'], ['Dire', 'Neutral'], ['Initiator', 'Durable', 'Carry'], ['minotaur', 'tauren', 'bull', 'horn', 'gladiator', 'axe', 'magma', 'brawler', 'brute', 'arena']),
  heroGridEntry('banshee_queen', 'Spectral Banshee Queen', '/src/assets/images/dota_heroes_3x3_realm_one_1798383766257.webp', 1, 0, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Dire'], ['Nuker', 'Disabler', 'Support'], ['banshee', 'ghost', 'wraith', 'spirit', 'specter', 'queen', 'shroud', 'scream', 'silence', 'haunt']),
  heroGridEntry('lion_paladin', 'Solar Lion Paladin', '/src/assets/images/dota_heroes_3x3_realm_one_1798383766257.webp', 2, 0, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant'], ['Durable', 'Support', 'Initiator'], ['lion', 'paladin', 'golden', 'shield', 'sun', 'radiant', 'royal', 'guardian', 'knight', 'aura']),
  heroGridEntry('crow_assassin', 'Shadow Crow Assassin', '/src/assets/images/dota_heroes_3x3_realm_one_1798383766257.webp', 0, 1, 3, 1.0, ['Agility'], ['Melee'], ['Dire', 'Neutral'], ['Carry', 'Escape', 'Nuker'], ['crow', 'raven', 'assassin', 'shadow', 'dagger', 'hood', 'stealth', 'violet', 'rogue', 'feather']),
  heroGridEntry('mountain_treant', 'Mossy Mountain Treant', '/src/assets/images/dota_heroes_3x3_realm_one_1798383766257.webp', 1, 1, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant', 'Neutral'], ['Durable', 'Support', 'Disabler', 'Initiator'], ['treant', 'tree', 'moss', 'forest', 'giant', 'bark', 'ancient', 'nature', 'protector', 'root']),
  heroGridEntry('crimson_ronin', 'Blazing Samurai Ronin', '/src/assets/images/dota_heroes_3x3_realm_one_1798383766257.webp', 2, 1, 3, 1.0, ['Agility', 'Universal'], ['Melee'], ['Neutral', 'Dire'], ['Carry', 'Escape', 'Nuker'], ['samurai', 'ronin', 'katana', 'blade', 'shogun', 'oni', 'mask', 'duelist', 'fire', 'crimson']),
  heroGridEntry('goblin_sapper', 'Plasma Goblin Sapper', '/src/assets/images/dota_heroes_3x3_realm_one_1798383766257.webp', 0, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Neutral', 'Dire'], ['Nuker', 'Pusher', 'Disabler'], ['goblin', 'sapper', 'bomb', 'explosive', 'plasma', 'goggles', 'tinker', 'mine', 'grenade', 'engineer']),
  heroGridEntry('frost_witch_queen', 'Glacial Frost Witch', '/src/assets/images/dota_heroes_3x3_realm_one_1798383766257.webp', 1, 2, 3, 1.0, ['Intelligence'], ['Ranged'], ['Dire', 'Radiant'], ['Nuker', 'Disabler', 'Support'], ['frost', 'ice', 'witch', 'queen', 'crystal', 'snow', 'winter', 'freeze', 'cold', 'blizzard']),
  heroGridEntry('beetle_knight', 'Emerald Carapace Knight', '/src/assets/images/dota_heroes_3x3_realm_one_1798383766257.webp', 2, 2, 3, 1.0, ['Strength', 'Agility'], ['Melee'], ['Dire', 'Neutral'], ['Initiator', 'Durable', 'Disabler'], ['beetle', 'scarab', 'insect', 'carapace', 'chitin', 'emerald', 'spear', 'knight', 'burrow', 'shell']),
  heroGridEntry('dragonborn_warlord', 'Bronze Dragonborn Warlord', '/src/assets/images/dota_heroes_3x3_realm_two_1798383770565.webp', 0, 0, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Neutral', 'Radiant'], ['Durable', 'Initiator', 'Nuker'], ['dragon', 'dragonborn', 'drake', 'wyrm', 'breath', 'flame', 'bronze', 'scale', 'warlord', 'fire']),
  heroGridEntry('blind_oracle', 'Indigo Fate Oracle', '/src/assets/images/dota_heroes_3x3_realm_two_1798383770565.webp', 1, 0, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant', 'Neutral'], ['Support', 'Disabler', 'Nuker'], ['oracle', 'seer', 'blind', 'fate', 'fortune', 'rune', 'tarot', 'prophecy', 'mystic', 'vision']),
  heroGridEntry('kraken_brute', 'Abyssal Kraken Brute', '/src/assets/images/dota_heroes_3x3_realm_two_1798383770565.webp', 2, 0, 3, 1.0, ['Strength'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Initiator', 'Disabler'], ['kraken', 'leviathan', 'tide', 'anchor', 'sea', 'ocean', 'tentacle', 'barnacle', 'abyss', 'brute']),
  heroGridEntry('spider_matriarch', 'Venom Spider Matriarch', '/src/assets/images/dota_heroes_3x3_realm_two_1798383770565.webp', 0, 1, 3, 1.0, ['Agility', 'Universal'], ['Melee'], ['Dire'], ['Pusher', 'Carry', 'Escape'], ['spider', 'brood', 'web', 'venom', 'fang', 'arachnid', 'chitin', 'swarm', 'poison', 'stalk']),
  heroGridEntry('obsidian_gargoyle', 'Obsidian Stone Gargoyle', '/src/assets/images/dota_heroes_3x3_realm_two_1798383770565.webp', 1, 1, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Dire', 'Neutral'], ['Initiator', 'Durable', 'Escape'], ['gargoyle', 'stone', 'obsidian', 'wing', 'statue', 'demon', 'fly', 'rock', 'crag', 'sentinel']),
  heroGridEntry('wind_dancer', 'Desert Wind-Dancer', '/src/assets/images/dota_heroes_3x3_realm_two_1798383770565.webp', 2, 1, 3, 1.0, ['Agility'], ['Melee'], ['Radiant', 'Neutral'], ['Carry', 'Escape', 'Nuker'], ['wind', 'dancer', 'scimitar', 'blade', 'desert', 'nimble', 'duelist', 'silk', 'agile', 'dash']),
  heroGridEntry('clockwork_automaton', 'Brass Clockwork Automaton', '/src/assets/images/dota_heroes_3x3_realm_two_1798383770565.webp', 0, 2, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant', 'Neutral'], ['Initiator', 'Durable', 'Disabler'], ['clockwork', 'automaton', 'golem', 'robot', 'brass', 'gear', 'mech', 'core', 'construct', 'iron']),
  heroGridEntry('snow_leopard_hunter', 'Tundra Snow-Leopard Hunter', '/src/assets/images/dota_heroes_3x3_realm_two_1798383770565.webp', 1, 2, 3, 1.0, ['Agility', 'Strength'], ['Melee'], ['Neutral', 'Radiant'], ['Carry', 'Escape', 'Initiator'], ['leopard', 'tiger', 'cat', 'snow', 'frost', 'beast', 'hunter', 'spear', 'feral', 'tundra']),
  heroGridEntry('cosmic_jellyfish', 'Eldritch Astral Jellyfish', '/src/assets/images/dota_heroes_3x3_realm_two_1798383770565.webp', 2, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Neutral', 'Dire'], ['Support', 'Disabler', 'Nuker'], ['jellyfish', 'cosmic', 'astral', 'eldritch', 'nebula', 'tentacle', 'void', 'star', 'bioluminescent', 'float']),
  heroGridEntry('star_valkyrie', 'Starlight Valkyrie Archer', '/src/assets/images/dota_heroes_3x3_realm_three_1798383771740.webp', 0, 0, 3, 1.0, ['Agility', 'Universal'], ['Ranged'], ['Radiant'], ['Carry', 'Nuker', 'Escape'], ['valkyrie', 'archer', 'bow', 'star', 'celestial', 'light', 'arrow', 'golden', 'radiant', 'ranger']),
  heroGridEntry('swamp_witch_doctor', 'Voodoo Swamp Doctor', '/src/assets/images/dota_heroes_3x3_realm_three_1798383771740.webp', 1, 0, 3, 1.0, ['Intelligence'], ['Ranged'], ['Dire', 'Neutral'], ['Support', 'Nuker', 'Disabler'], ['witch', 'doctor', 'voodoo', 'swamp', 'totem', 'curse', 'bone', 'shaman', 'heal', 'hex']),
  heroGridEntry('lava_knight', 'Volcanic Lava Knight', '/src/assets/images/dota_heroes_3x3_realm_three_1798383771740.webp', 2, 0, 3, 1.0, ['Strength'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Initiator', 'Nuker'], ['lava', 'magma', 'volcanic', 'knight', 'obsidian', 'fire', 'ember', 'armor', 'burn', 'inferno']),
  heroGridEntry('vampire_duchess', 'Crimson Vampire Duchess', '/src/assets/images/dota_heroes_3x3_realm_three_1798383771740.webp', 0, 1, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Dire'], ['Nuker', 'Support', 'Disabler'], ['vampire', 'duchess', 'blood', 'crimson', 'goblet', 'charm', 'sanguine', 'night', 'drain', 'regal']),
  heroGridEntry('thunder_rhino', 'Stormhorn Rhino Shaman', '/src/assets/images/dota_heroes_3x3_realm_three_1798383771740.webp', 1, 1, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Neutral', 'Radiant'], ['Initiator', 'Disabler', 'Durable'], ['rhino', 'magnus', 'thunder', 'lightning', 'storm', 'horn', 'shaman', 'totem', 'charge', 'stampede']),
  heroGridEntry('lantern_ferryman', 'Phantom Soul Ferryman', '/src/assets/images/dota_heroes_3x3_realm_three_1798383771740.webp', 2, 1, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged', 'Melee'], ['Dire', 'Neutral'], ['Support', 'Disabler', 'Nuker'], ['ferryman', 'lantern', 'soul', 'phantom', 'reaper', 'hood', 'ghost', 'death', 'guide', 'spirit']),
  heroGridEntry('jade_monk', 'Emerald Spirit Monk', '/src/assets/images/dota_heroes_3x3_realm_three_1798383771740.webp', 0, 2, 3, 1.0, ['Universal', 'Strength', 'Agility'], ['Melee'], ['Radiant', 'Neutral'], ['Initiator', 'Escape', 'Disabler'], ['jade', 'emerald', 'monk', 'beads', 'spirit', 'chi', 'martial', 'meditate', 'zen', 'palm']),
  heroGridEntry('pit_demon_lord', 'Infernal Pit Overlord', '/src/assets/images/dota_heroes_3x3_realm_three_1798383771740.webp', 1, 2, 3, 1.0, ['Strength'], ['Melee'], ['Dire'], ['Durable', 'Initiator', 'Disabler', 'Pusher'], ['pit', 'demon', 'overlord', 'abyss', 'hell', 'doom', 'infernal', 'horn', 'iron', 'tyrant']),
  heroGridEntry('griffon_knight', 'Royal Griffon Halberdier', '/src/assets/images/dota_heroes_3x3_realm_three_1798383771740.webp', 2, 2, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant'], ['Durable', 'Initiator', 'Carry'], ['griffon', 'knight', 'royal', 'halberd', 'paladin', 'sapphire', 'silver', 'guard', 'commander', 'shield']),
  // Batch 6 — 3x3 Hero Portrait Grids (27 Heroes across 3 WebP sheets)
  heroGridEntry('astral_centaur', 'Astral Centaur Lancer', '/src/assets/images/dota_heroes_3x3_batch6_a_1798384104516.webp', 0, 0, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant'], ['Initiator', 'Durable', 'Carry'], ['centaur', 'lancer', 'spear', 'silver', 'knight', 'astral', 'charge', 'paladin', 'cavalry', 'lance']),
  heroGridEntry('fungal_elder', 'Bioluminescent Spore Elder', '/src/assets/images/dota_heroes_3x3_batch6_a_1798384104516.webp', 1, 0, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Neutral', 'Radiant'], ['Support', 'Disabler', 'Nuker'], ['mushroom', 'fungal', 'spore', 'elder', 'forest', 'nature', 'toxic', 'glow', 'cyan', 'mycelium']),
  heroGridEntry('hellhound_knight', 'Infernal Hellhound Knight', '/src/assets/images/dota_heroes_3x3_batch6_a_1798384104516.webp', 2, 0, 3, 1.0, ['Strength'], ['Melee'], ['Dire'], ['Initiator', 'Durable', 'Carry'], ['hellhound', 'hound', 'dog', 'wolf', 'demon', 'flail', 'chain', 'fire', 'obsidian', 'berserker']),
  heroGridEntry('angler_shaman', 'Deep-Sea Angler Shaman', '/src/assets/images/dota_heroes_3x3_batch6_a_1798384104516.webp', 0, 1, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged', 'Melee'], ['Dire', 'Neutral'], ['Disabler', 'Support', 'Nuker'], ['angler', 'fish', 'abyss', 'deep', 'sea', 'ocean', 'lure', 'slark', 'tide', 'bite']),
  heroGridEntry('falcon_duelist', 'Gilded Falcon Duelist', '/src/assets/images/dota_heroes_3x3_batch6_a_1798384104516.webp', 1, 1, 3, 1.0, ['Agility', 'Universal'], ['Melee'], ['Radiant'], ['Carry', 'Escape', 'Initiator'], ['falcon', 'hawk', 'duelist', 'saber', 'golden', 'light', 'blade', 'fencer', 'radiant', 'twin']),
  heroGridEntry('plague_rat', 'Sewer Plague-Rat Alchemist', '/src/assets/images/dota_heroes_3x3_batch6_a_1798384104516.webp', 2, 1, 3, 1.0, ['Agility', 'Intelligence'], ['Ranged', 'Melee'], ['Dire', 'Neutral'], ['Nuker', 'Escape', 'Pusher'], ['rat', 'skaven', 'plague', 'alchemist', 'poison', 'sewer', 'acid', 'vial', 'toxic', 'rodent']),
  heroGridEntry('polar_guardian', 'Glacial Polar Bear Titan', '/src/assets/images/dota_heroes_3x3_batch6_a_1798384104516.webp', 0, 2, 3, 1.0, ['Strength'], ['Melee'], ['Radiant', 'Neutral'], ['Durable', 'Initiator', 'Carry'], ['bear', 'polar', 'ursa', 'frost', 'ice', 'shield', 'rune', 'guardian', 'winter', 'beast']),
  heroGridEntry('eclipse_dancer', 'Eclipse Crescent Dancer', '/src/assets/images/dota_heroes_3x3_batch6_a_1798384104516.webp', 1, 2, 3, 1.0, ['Agility', 'Universal'], ['Melee'], ['Dire', 'Neutral'], ['Carry', 'Escape', 'Nuker'], ['eclipse', 'moon', 'crescent', 'mask', 'shadow', 'silver', 'dancer', 'assassin', 'night', 'phantom']),
  heroGridEntry('molten_brass_golem', 'Molten Brass Colossus', '/src/assets/images/dota_heroes_3x3_batch6_a_1798384104516.webp', 2, 2, 3, 1.0, ['Strength'], ['Melee'], ['Neutral', 'Dire'], ['Durable', 'Initiator', 'Pusher'], ['golem', 'brass', 'molten', 'lava', 'gold', 'forge', 'titan', 'colossus', 'construct', 'iron']),
  heroGridEntry('storm_eagle', 'Tempest Storm-Eagle', '/src/assets/images/dota_heroes_3x3_batch6_b_1798384106451.webp', 0, 0, 3, 1.0, ['Intelligence', 'Agility'], ['Ranged'], ['Radiant', 'Neutral'], ['Nuker', 'Escape', 'Initiator'], ['eagle', 'hawk', 'bird', 'storm', 'lightning', 'thunder', 'sky', 'wing', 'tempest', 'wind']),
  heroGridEntry('mummy_pharaoh', 'Cursed Mummy Pharaoh-Lich', '/src/assets/images/dota_heroes_3x3_batch6_b_1798384106451.webp', 1, 0, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Dire', 'Neutral'], ['Nuker', 'Disabler', 'Pusher'], ['mummy', 'pharaoh', 'undead', 'lich', 'desert', 'curse', 'tomb', 'ancient', 'sand', 'necromancer']),
  heroGridEntry('iron_boar', 'Iron War-Boar Juggernaut', '/src/assets/images/dota_heroes_3x3_batch6_b_1798384106451.webp', 2, 0, 3, 1.0, ['Strength'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Initiator', 'Carry'], ['boar', 'tuskar', 'bristle', 'war', 'iron', 'maul', 'mace', 'beast', 'charge', 'brawler']),
  heroGridEntry('sun_priestess', 'Radiant Solar Priestess', '/src/assets/images/dota_heroes_3x3_batch6_b_1798384106451.webp', 0, 1, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant'], ['Support', 'Nuker', 'Disabler'], ['priestess', 'sun', 'solar', 'oracle', 'heal', 'fire', 'desert', 'veil', 'golden', 'blessing']),
  heroGridEntry('mantis_assassin', 'Venom Mantis Scythe-Blade', '/src/assets/images/dota_heroes_3x3_batch6_b_1798384106451.webp', 1, 1, 3, 1.0, ['Agility'], ['Melee'], ['Dire', 'Neutral'], ['Carry', 'Escape', 'Nuker'], ['mantis', 'insect', 'scythe', 'blade', 'emerald', 'assassin', 'jungle', 'slash', 'chitin', 'ambush']),
  heroGridEntry('owl_archmage', 'Starlight Owl Archmage', '/src/assets/images/dota_heroes_3x3_batch6_b_1798384106451.webp', 2, 1, 3, 1.0, ['Intelligence'], ['Ranged'], ['Radiant', 'Neutral'], ['Nuker', 'Support', 'Disabler'], ['owl', 'archmage', 'wizard', 'mage', 'star', 'arcane', 'wisdom', 'orb', 'bird', 'scholar']),
  heroGridEntry('ashen_executioner', 'Ashen Runed Executioner', '/src/assets/images/dota_heroes_3x3_batch6_b_1798384106451.webp', 0, 2, 3, 1.0, ['Strength', 'Agility'], ['Melee'], ['Dire'], ['Carry', 'Initiator', 'Nuker'], ['executioner', 'axe', 'headsman', 'mask', 'crimson', 'hood', 'rune', 'reaper', 'execute', 'blade']),
  heroGridEntry('shark_marauder', 'Abyssal Shark Marauder', '/src/assets/images/dota_heroes_3x3_batch6_b_1798384106451.webp', 1, 2, 3, 1.0, ['Strength', 'Agility'], ['Melee'], ['Dire', 'Neutral'], ['Carry', 'Durable', 'Initiator'], ['shark', 'pirate', 'marauder', 'coral', 'sea', 'ocean', 'cleaver', 'tide', 'captain', 'jaws']),
  heroGridEntry('nebula_titan', 'Cosmic Nebula Singularity', '/src/assets/images/dota_heroes_3x3_batch6_b_1798384106451.webp', 2, 2, 3, 1.0, ['Universal', 'Intelligence'], ['Ranged'], ['Neutral'], ['Initiator', 'Disabler', 'Nuker'], ['nebula', 'cosmic', 'galaxy', 'enigma', 'void', 'space', 'star', 'gravity', 'ring', 'celestial']),
  heroGridEntry('flame_fox', 'Crimson Flame-Fox Mystic', '/src/assets/images/dota_heroes_3x3_batch6_c_1798384105833.webp', 0, 0, 3, 1.0, ['Intelligence', 'Agility'], ['Ranged'], ['Radiant', 'Neutral'], ['Nuker', 'Escape', 'Disabler'], ['fox', 'kitsune', 'flame', 'fire', 'spirit', 'illusion', 'orb', 'amber', 'trickster', 'tail']),
  heroGridEntry('rune_dwarf', 'Runic Mountain Dwarf', '/src/assets/images/dota_heroes_3x3_batch6_c_1798384105833.webp', 1, 0, 3, 1.0, ['Strength'], ['Melee'], ['Radiant'], ['Durable', 'Initiator', 'Disabler'], ['dwarf', 'hammer', 'rune', 'mountain', 'beard', 'iron', 'thunder', 'forge', 'guardian', 'sentinel']),
  heroGridEntry('vampire_bat', 'Nocturnal Bat-Fiend Stalker', '/src/assets/images/dota_heroes_3x3_batch6_c_1798384105833.webp', 2, 0, 3, 1.0, ['Agility', 'Strength'], ['Melee'], ['Dire'], ['Initiator', 'Escape', 'Carry'], ['bat', 'night', 'stalker', 'vampire', 'wing', 'sonar', 'dark', 'fiend', 'shadow', 'hunt']),
  heroGridEntry('bamboo_master', 'Jade Bamboo Spear-Master', '/src/assets/images/dota_heroes_3x3_batch6_c_1798384105833.webp', 0, 1, 3, 1.0, ['Agility', 'Universal'], ['Melee'], ['Radiant', 'Neutral'], ['Carry', 'Escape', 'Initiator'], ['bamboo', 'jade', 'spear', 'staff', 'monk', 'martial', 'emerald', 'agile', 'monkey', 'warrior']),
  heroGridEntry('steam_gunslinger', 'Volt Steampunk Gunslinger', '/src/assets/images/dota_heroes_3x3_batch6_c_1798384105833.webp', 1, 1, 3, 1.0, ['Agility', 'Universal'], ['Ranged'], ['Neutral', 'Radiant'], ['Carry', 'Nuker', 'Escape'], ['gunslinger', 'revolver', 'pistol', 'gun', 'sniper', 'steampunk', 'brass', 'lightning', 'cowboy', 'marksman']),
  heroGridEntry('dread_necro_lich', 'Soul-Chain Dread Lich', '/src/assets/images/dota_heroes_3x3_batch6_c_1798384105833.webp', 2, 1, 3, 1.0, ['Intelligence'], ['Ranged'], ['Dire'], ['Nuker', 'Disabler', 'Support'], ['lich', 'necro', 'skeleton', 'chain', 'soul', 'undead', 'death', 'curse', 'hood', 'skull']),
  heroGridEntry('cinder_salamander', 'Obsidian Cinder Salamander', '/src/assets/images/dota_heroes_3x3_batch6_c_1798384105833.webp', 0, 2, 3, 1.0, ['Strength', 'Agility'], ['Melee', 'Ranged'], ['Dire', 'Neutral'], ['Nuker', 'Durable', 'Pusher'], ['salamander', 'lizard', 'drake', 'dragon', 'lava', 'fire', 'cinder', 'scale', 'burn', 'ember']),
  heroGridEntry('silver_stag_knight', 'Moonlit Silver Stag-Knight', '/src/assets/images/dota_heroes_3x3_batch6_c_1798384105833.webp', 1, 2, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant'], ['Durable', 'Support', 'Initiator'], ['stag', 'deer', 'antler', 'silver', 'moon', 'knight', 'forest', 'paladin', 'sword', 'noble']),
  heroGridEntry('void_beholder', 'Eldritch Void Eye-Tyrant', '/src/assets/images/dota_heroes_3x3_batch6_c_1798384105833.webp', 2, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Dire', 'Neutral'], ['Disabler', 'Nuker', 'Support'], ['beholder', 'eye', 'void', 'eldritch', 'gaze', 'tentacle', 'arcane', 'laser', 'vision', 'horror']),
  // Batch 7 — 3x3 Hero Portrait Grids (27 Heroes across 3 WebP sheets)
  heroGridEntry('arcane_djinn', 'Azure Arcane Djinn', '/src/assets/images/dota_heroes_3x3_batch7_a_1798384353984.webp', 0, 0, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Neutral', 'Radiant'], ['Nuker', 'Escape', 'Disabler'], ['djinn', 'genie', 'lamp', 'wish', 'mist', 'azure', 'spirit', 'magic', 'desert', 'elemental']),
  heroGridEntry('tundra_mammoth', 'Tundra Mammoth Chieftain', '/src/assets/images/dota_heroes_3x3_batch7_a_1798384353984.webp', 1, 0, 3, 1.0, ['Strength'], ['Melee'], ['Neutral', 'Radiant'], ['Durable', 'Initiator', 'Disabler'], ['mammoth', 'tusk', 'tundra', 'frost', 'chieftain', 'club', 'giant', 'charge', 'stampede', 'ice']),
  heroGridEntry('obsidian_wasp', 'Obsidian Amber Wasp', '/src/assets/images/dota_heroes_3x3_batch7_a_1798384353984.webp', 2, 0, 3, 1.0, ['Agility'], ['Melee'], ['Dire', 'Neutral'], ['Carry', 'Escape', 'Nuker'], ['wasp', 'hornet', 'bee', 'sting', 'stinger', 'insect', 'wing', 'amber', 'fly', 'assassin']),
  heroGridEntry('scarecrow_hexer', 'Lantern Scarecrow Hexer', '/src/assets/images/dota_heroes_3x3_batch7_a_1798384353984.webp', 0, 1, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Dire'], ['Disabler', 'Support', 'Nuker'], ['scarecrow', 'lantern', 'hex', 'fear', 'straw', 'harvest', 'curse', 'crow', 'spooky', 'pumpkin']),
  heroGridEntry('dragon_turtle', 'Runed Dragon-Turtle Guardian', '/src/assets/images/dota_heroes_3x3_batch7_a_1798384353984.webp', 1, 1, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant', 'Neutral'], ['Durable', 'Support', 'Initiator'], ['turtle', 'tortoise', 'shell', 'jade', 'water', 'rune', 'guardian', 'armor', 'ancient', 'sea']),
  heroGridEntry('scarlet_duelist', 'Scarlet Rose Swashbuckler', '/src/assets/images/dota_heroes_3x3_batch7_a_1798384353984.webp', 2, 1, 3, 1.0, ['Agility', 'Universal'], ['Melee'], ['Radiant', 'Neutral'], ['Carry', 'Escape', 'Initiator'], ['swashbuckler', 'rapier', 'duelist', 'pirate', 'rose', 'scarlet', 'fencer', 'blade', 'parry', 'agile']),
  heroGridEntry('sand_scorpion', 'Venomous Sand Scorpion', '/src/assets/images/dota_heroes_3x3_batch7_a_1798384353984.webp', 0, 2, 3, 1.0, ['Strength', 'Agility'], ['Melee'], ['Dire', 'Neutral'], ['Initiator', 'Disabler', 'Escape'], ['scorpion', 'sand', 'desert', 'sting', 'venom', 'burrow', 'tail', 'chitin', 'toxic', 'stalker']),
  heroGridEntry('starlight_muse', 'Constellation Harp Muse', '/src/assets/images/dota_heroes_3x3_batch7_a_1798384353984.webp', 1, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant'], ['Support', 'Disabler', 'Nuker'], ['muse', 'bard', 'harp', 'lyre', 'music', 'song', 'starlight', 'celestial', 'constellation', 'heal']),
  heroGridEntry('brimstone_cyclops', 'Brimstone Magma Cyclops', '/src/assets/images/dota_heroes_3x3_batch7_a_1798384353984.webp', 2, 2, 3, 1.0, ['Strength'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Nuker', 'Initiator'], ['cyclops', 'giant', 'ogre', 'eye', 'magma', 'brimstone', 'gaze', 'brute', 'crush', 'volcano']),
  heroGridEntry('emerald_dryad', 'Emerald Dryad Javelineer', '/src/assets/images/dota_heroes_3x3_batch7_b_1798384323602.webp', 0, 0, 3, 1.0, ['Intelligence', 'Agility'], ['Ranged'], ['Radiant'], ['Support', 'Carry', 'Nuker'], ['dryad', 'elf', 'forest', 'nature', 'spear', 'javelin', 'emerald', 'leaf', 'ranger', 'enchantress']),
  heroGridEntry('wolf_knight', 'Frostfang Wolf Commander', '/src/assets/images/dota_heroes_3x3_batch7_b_1798384323602.webp', 1, 0, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant', 'Neutral'], ['Durable', 'Initiator', 'Carry'], ['wolf', 'knight', 'claymore', 'frost', 'steel', 'commander', 'paladin', 'sword', 'winter', 'helm']),
  heroGridEntry('void_moth', 'Indigo Void-Moth Enchantress', '/src/assets/images/dota_heroes_3x3_batch7_b_1798384323602.webp', 2, 0, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Dire', 'Neutral'], ['Disabler', 'Support', 'Escape'], ['moth', 'lunar', 'void', 'wing', 'dust', 'sleep', 'enchantress', 'violet', 'night', 'illusion']),
  heroGridEntry('scarab_guard', 'Gilded Scarab Sun-Guard', '/src/assets/images/dota_heroes_3x3_batch7_b_1798384323602.webp', 0, 1, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant', 'Neutral'], ['Durable', 'Initiator', 'Support'], ['scarab', 'sun', 'shield', 'desert', 'gold', 'lapis', 'guardian', 'pharaoh', 'radiant', 'armor']),
  heroGridEntry('abyssal_eel', 'Abyssal Volt-Eel Mystic', '/src/assets/images/dota_heroes_3x3_batch7_b_1798384323602.webp', 1, 1, 3, 1.0, ['Agility', 'Intelligence'], ['Ranged', 'Melee'], ['Dire', 'Neutral'], ['Nuker', 'Escape', 'Disabler'], ['eel', 'electric', 'volt', 'lightning', 'abyss', 'sea', 'ocean', 'shock', 'serpent', 'cyan']),
  heroGridEntry('puppet_master', 'Clockwork Marionette Mage', '/src/assets/images/dota_heroes_3x3_batch7_b_1798384323602.webp', 2, 1, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Neutral', 'Dire'], ['Disabler', 'Support', 'Nuker'], ['puppet', 'marionette', 'string', 'thread', 'tether', 'clockwork', 'porcelain', 'control', 'doll', 'mind']),
  heroGridEntry('blood_werewolf', 'Blood-Moon Werewolf Alpha', '/src/assets/images/dota_heroes_3x3_batch7_b_1798384323602.webp', 0, 2, 3, 1.0, ['Strength', 'Agility'], ['Melee'], ['Dire'], ['Carry', 'Pusher', 'Escape'], ['werewolf', 'lycan', 'wolf', 'blood', 'moon', 'claw', 'fang', 'feral', 'beast', 'alpha']),
  heroGridEntry('crystal_fae', 'Prismatic Crystal Fae', '/src/assets/images/dota_heroes_3x3_batch7_b_1798384323602.webp', 1, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant'], ['Support', 'Escape', 'Nuker'], ['fae', 'fairy', 'puck', 'willow', 'butterfly', 'prism', 'crystal', 'sparkle', 'trickster', 'wing']),
  heroGridEntry('plague_knight', 'Ashen Blight-Knight', '/src/assets/images/dota_heroes_3x3_batch7_b_1798384323602.webp', 2, 2, 3, 1.0, ['Strength'], ['Melee'], ['Dire'], ['Durable', 'Disabler', 'Pusher'], ['plague', 'blight', 'knight', 'rust', 'toxic', 'poison', 'smoke', 'undead', 'armor', 'rot']),
  heroGridEntry('sky_captain', 'Aether Airship Captain', '/src/assets/images/dota_heroes_3x3_batch7_c_1798384325229.webp', 0, 0, 3, 1.0, ['Agility', 'Universal'], ['Ranged'], ['Radiant', 'Neutral'], ['Carry', 'Nuker', 'Pusher'], ['captain', 'sky', 'airship', 'pirate', 'blunderbuss', 'gun', 'aether', 'goggles', 'shotgun', 'pilot']),
  heroGridEntry('obsidian_panther', 'Obsidian Panther Shadow-Monk', '/src/assets/images/dota_heroes_3x3_batch7_c_1798384325229.webp', 1, 0, 3, 1.0, ['Agility'], ['Melee'], ['Dire', 'Neutral'], ['Carry', 'Escape', 'Initiator'], ['panther', 'cat', 'jaguar', 'shadow', 'monk', 'claw', 'obsidian', 'stealth', 'violet', 'agile']),
  heroGridEntry('frost_yeti', 'Glacial Frost-Crystal Yeti', '/src/assets/images/dota_heroes_3x3_batch7_c_1798384325229.webp', 2, 0, 3, 1.0, ['Strength'], ['Melee'], ['Neutral', 'Radiant'], ['Durable', 'Initiator', 'Disabler'], ['yeti', 'abominable', 'frost', 'ice', 'snow', 'fist', 'punch', 'beast', 'winter', 'brute']),
  heroGridEntry('magma_spider_golem', 'Molten Basalt Spider-Golem', '/src/assets/images/dota_heroes_3x3_batch7_c_1798384325229.webp', 0, 1, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Nuker', 'Pusher'], ['magma', 'lava', 'spider', 'golem', 'basalt', 'volcano', 'construct', 'fire', 'crag', 'ember']),
  heroGridEntry('crane_sword_saint', 'Celestial Crane Sword-Saint', '/src/assets/images/dota_heroes_3x3_batch7_c_1798384325229.webp', 1, 1, 3, 1.0, ['Agility', 'Universal'], ['Melee'], ['Radiant'], ['Carry', 'Escape', 'Initiator'], ['crane', 'bird', 'sword', 'saint', 'celestial', 'wing', 'azure', 'duelist', 'grace', 'blade']),
  heroGridEntry('swamp_croc_king', 'Mossy Swamp Crocodile-King', '/src/assets/images/dota_heroes_3x3_batch7_c_1798384325229.webp', 2, 1, 3, 1.0, ['Strength'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Carry', 'Initiator'], ['crocodile', 'alligator', 'gator', 'swamp', 'cleaver', 'reptile', 'bite', 'jaws', 'brute', 'river']),
  heroGridEntry('tarot_gambler', 'Astral Tarot Gambler', '/src/assets/images/dota_heroes_3x3_batch7_c_1798384325229.webp', 0, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Neutral', 'Dire'], ['Nuker', 'Disabler', 'Carry'], ['gambler', 'card', 'tarot', 'luck', 'fate', 'mask', 'gold', 'rogue', 'trickster', 'deck']),
  heroGridEntry('ivory_elephant', 'Sacred Ivory War-Elephant', '/src/assets/images/dota_heroes_3x3_batch7_c_1798384325229.webp', 1, 2, 3, 1.0, ['Strength'], ['Melee'], ['Radiant'], ['Durable', 'Support', 'Initiator'], ['elephant', 'ivory', 'temple', 'sacred', 'gold', 'guardian', 'titan', 'tusk', 'armor', 'stampede']),
  heroGridEntry('mirror_wraith', 'Cracked-Mirror Shadow Wraith', '/src/assets/images/dota_heroes_3x3_batch7_c_1798384325229.webp', 2, 2, 3, 1.0, ['Universal', 'Intelligence', 'Agility'], ['Melee', 'Ranged'], ['Dire', 'Neutral'], ['Escape', 'Nuker', 'Disabler'], ['mirror', 'chrome', 'wraith', 'reflection', 'mask', 'phantom', 'shadow', 'clone', 'glass', 'hood']),
  // Batch 8 — 3x3 Hero Portrait Grids (27 Heroes across 3 WebP sheets)
  heroGridEntry('hydra_monarch', 'Abyssal Three-Headed Hydra', '/src/assets/images/dota_heroes_3x3_batch8_a_1798384590901.webp', 0, 0, 3, 1.0, ['Strength', 'Universal'], ['Melee', 'Ranged'], ['Dire', 'Neutral'], ['Durable', 'Carry', 'Nuker'], ['hydra', 'serpent', 'dragon', 'three', 'heads', 'sea', 'abyss', 'scale', 'water', 'leviathan']),
  heroGridEntry('sun_gorilla', 'Golden Sun-Ape Warlord', '/src/assets/images/dota_heroes_3x3_batch8_a_1798384590901.webp', 1, 0, 3, 1.0, ['Agility', 'Strength'], ['Melee'], ['Radiant', 'Neutral'], ['Carry', 'Escape', 'Initiator'], ['monkey', 'ape', 'gorilla', 'wukong', 'staff', 'golden', 'sun', 'king', 'warlord', 'agile']),
  heroGridEntry('porcelain_geisha', 'Porcelain War-Fan Assassin', '/src/assets/images/dota_heroes_3x3_batch8_a_1798384590901.webp', 2, 0, 3, 1.0, ['Agility', 'Intelligence'], ['Melee', 'Ranged'], ['Dire', 'Neutral'], ['Carry', 'Escape', 'Nuker'], ['geisha', 'porcelain', 'mask', 'fan', 'crimson', 'assassin', 'silk', 'razor', 'dance', 'phantom']),
  heroGridEntry('obsidian_ram', 'Obsidian Ram Juggernaut', '/src/assets/images/dota_heroes_3x3_batch8_a_1798384590901.webp', 0, 1, 3, 1.0, ['Strength'], ['Melee'], ['Dire'], ['Initiator', 'Durable', 'Disabler'], ['ram', 'horn', 'obsidian', 'magma', 'charge', 'bash', 'juggernaut', 'demon', 'volcano', 'brawler']),
  heroGridEntry('astral_albatross', 'Celestial Albatross Navigator', '/src/assets/images/dota_heroes_3x3_batch8_a_1798384590901.webp', 1, 1, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant'], ['Support', 'Escape', 'Disabler'], ['albatross', 'bird', 'seagull', 'wing', 'star', 'sextant', 'navigator', 'celestial', 'sky', 'wind']),
  heroGridEntry('bone_harpist', 'Spectral Bone-Harp Necromancer', '/src/assets/images/dota_heroes_3x3_batch8_a_1798384590901.webp', 2, 1, 3, 1.0, ['Intelligence'], ['Ranged'], ['Dire'], ['Support', 'Disabler', 'Nuker'], ['harp', 'necromancer', 'bone', 'undead', 'soul', 'music', 'requiem', 'hood', 'emerald', 'curse']),
  heroGridEntry('copper_beetle_tinker', 'Copper Plasma Tinker-Gnome', '/src/assets/images/dota_heroes_3x3_batch8_a_1798384590901.webp', 0, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant', 'Neutral'], ['Nuker', 'Pusher', 'Support'], ['tinker', 'gnome', 'dwarf', 'copper', 'plasma', 'goggles', 'engineer', 'gadget', 'mech', 'laser']),
  heroGridEntry('crimson_centipede', 'Crimson Chitin Centipede', '/src/assets/images/dota_heroes_3x3_batch8_a_1798384590901.webp', 1, 2, 3, 1.0, ['Agility', 'Strength'], ['Melee'], ['Dire', 'Neutral'], ['Initiator', 'Escape', 'Carry'], ['centipede', 'insect', 'chitin', 'burrow', 'crimson', 'mandible', 'bug', 'swarm', 'stalker', 'ambush']),
  heroGridEntry('glacial_walrus', 'Glacial Tusked Walrus Brawler', '/src/assets/images/dota_heroes_3x3_batch8_a_1798384590901.webp', 2, 2, 3, 1.0, ['Strength'], ['Melee'], ['Radiant', 'Neutral'], ['Initiator', 'Disabler', 'Durable'], ['walrus', 'tusk', 'punch', 'frost', 'ice', 'brawler', 'snow', 'gauntlet', 'arctic', 'fist']),
  heroGridEntry('emerald_chameleon', 'Emerald Chameleon Hunter', '/src/assets/images/dota_heroes_3x3_batch8_b_1798384594469.webp', 0, 0, 3, 1.0, ['Agility'], ['Ranged'], ['Neutral', 'Radiant'], ['Carry', 'Escape', 'Nuker'], ['chameleon', 'lizard', 'blowdart', 'dart', 'venom', 'camouflage', 'stealth', 'jungle', 'emerald', 'poison']),
  heroGridEntry('solar_pegasus', 'Radiant Winged Pegasus', '/src/assets/images/dota_heroes_3x3_batch8_b_1798384594469.webp', 1, 0, 3, 1.0, ['Universal', 'Strength', 'Agility'], ['Melee'], ['Radiant'], ['Initiator', 'Support', 'Escape'], ['pegasus', 'horse', 'wing', 'radiant', 'solar', 'holy', 'sky', 'charge', 'light', 'celestial']),
  heroGridEntry('void_octopus', 'Eldritch Void Mind-Flayer', '/src/assets/images/dota_heroes_3x3_batch8_b_1798384594469.webp', 2, 0, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Dire'], ['Disabler', 'Nuker', 'Support'], ['mind', 'flayer', 'octopus', 'squid', 'tentacle', 'psychic', 'void', 'eldritch', 'violet', 'telepathy']),
  heroGridEntry('iron_pangolin', 'Armored Iron Pangolin Duelist', '/src/assets/images/dota_heroes_3x3_batch8_b_1798384594469.webp', 0, 1, 3, 1.0, ['Universal', 'Agility'], ['Melee'], ['Radiant', 'Neutral'], ['Initiator', 'Escape', 'Carry'], ['pangolin', 'pango', 'swashbuckler', 'saber', 'armor', 'roll', 'duelist', 'knight', 'scale', 'agile']),
  heroGridEntry('cinder_imp', 'Cinder Trickster Imp', '/src/assets/images/dota_heroes_3x3_batch8_b_1798384594469.webp', 1, 1, 3, 1.0, ['Intelligence', 'Agility'], ['Ranged'], ['Dire', 'Neutral'], ['Nuker', 'Escape', 'Pusher'], ['imp', 'demon', 'cinder', 'bomb', 'fire', 'trickster', 'flame', 'juggle', 'explosion', 'pyro']),
  heroGridEntry('moon_rabbit', 'Lunar Jade-Rabbit Sentinel', '/src/assets/images/dota_heroes_3x3_batch8_b_1798384594469.webp', 2, 1, 3, 1.0, ['Agility', 'Universal'], ['Melee'], ['Radiant'], ['Carry', 'Escape', 'Nuker'], ['rabbit', 'hare', 'lunar', 'moon', 'jade', 'halberd', 'crescent', 'sentinel', 'agile', 'leap']),
  heroGridEntry('swamp_toad', 'Venomous Swamp Toad-King', '/src/assets/images/dota_heroes_3x3_batch8_b_1798384594469.webp', 0, 2, 3, 1.0, ['Strength', 'Intelligence'], ['Melee', 'Ranged'], ['Dire', 'Neutral'], ['Durable', 'Disabler', 'Nuker'], ['toad', 'frog', 'swamp', 'venom', 'acid', 'poison', 'crown', 'tongue', 'slime', 'king']),
  heroGridEntry('marble_valkyrie', 'Living Marble Temple-Colossus', '/src/assets/images/dota_heroes_3x3_batch8_b_1798384594469.webp', 1, 2, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant'], ['Durable', 'Initiator', 'Support'], ['marble', 'statue', 'colossus', 'titan', 'spear', 'temple', 'golem', 'sapphire', 'ancient', 'guardian']),
  heroGridEntry('shadow_hyena', 'Shadow-Hyena Wasteland Stalker', '/src/assets/images/dota_heroes_3x3_batch8_b_1798384594469.webp', 2, 2, 3, 1.0, ['Agility'], ['Melee'], ['Dire', 'Neutral'], ['Carry', 'Escape', 'Initiator'], ['hyena', 'gnoll', 'stalker', 'sickle', 'bone', 'shadow', 'feral', 'pack', 'raider', 'hunt']),
  heroGridEntry('storm_manta', 'Tempest Sky-Manta Spirit', '/src/assets/images/dota_heroes_3x3_batch8_c_1798384595891.webp', 0, 0, 3, 1.0, ['Agility', 'Intelligence'], ['Ranged'], ['Neutral', 'Radiant'], ['Escape', 'Nuker', 'Initiator'], ['manta', 'ray', 'storm', 'lightning', 'electric', 'glide', 'sky', 'cyan', 'tempest', 'spirit']),
  heroGridEntry('viking_berserker', 'Runic Frost-Viking Skald', '/src/assets/images/dota_heroes_3x3_batch8_c_1798384595891.webp', 1, 0, 3, 1.0, ['Strength'], ['Melee'], ['Neutral', 'Radiant'], ['Carry', 'Durable', 'Initiator'], ['viking', 'nord', 'berserker', 'axe', 'rune', 'frost', 'beard', 'wolf', 'skald', 'warlord']),
  heroGridEntry('amber_hornet_queen', 'Gilded Amber Hive-Queen', '/src/assets/images/dota_heroes_3x3_batch8_c_1798384595891.webp', 2, 0, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Neutral', 'Dire'], ['Pusher', 'Support', 'Nuker'], ['hornet', 'bee', 'wasp', 'queen', 'hive', 'honey', 'amber', 'swarm', 'insect', 'scepter']),
  heroGridEntry('ash_monk', 'Cinder-Ash Martial Hermit', '/src/assets/images/dota_heroes_3x3_batch8_c_1798384595891.webp', 0, 1, 3, 1.0, ['Strength', 'Agility'], ['Melee'], ['Neutral', 'Dire'], ['Carry', 'Initiator', 'Durable'], ['monk', 'ash', 'cinder', 'blind', 'fist', 'punch', 'fire', 'ember', 'martial', 'hermit']),
  heroGridEntry('deep_nautilus', 'Abyssal Nautilus Shell-Mage', '/src/assets/images/dota_heroes_3x3_batch8_c_1798384595891.webp', 1, 1, 3, 1.0, ['Intelligence'], ['Ranged'], ['Neutral', 'Dire'], ['Disabler', 'Support', 'Nuker'], ['nautilus', 'shell', 'sea', 'ocean', 'deep', 'pressure', 'water', 'orb', 'abyss', 'mage']),
  heroGridEntry('blood_inquisitor', 'Scarlet Witch-Hunter Inquisitor', '/src/assets/images/dota_heroes_3x3_batch8_c_1798384595891.webp', 2, 1, 3, 1.0, ['Agility', 'Intelligence'], ['Ranged'], ['Dire', 'Neutral'], ['Carry', 'Nuker', 'Disabler'], ['inquisitor', 'hunter', 'witch', 'crossbow', 'scarlet', 'crimson', 'silver', 'bolt', 'gothic', 'marksman']),
  heroGridEntry('jade_komodo', 'Venomous Jade Komodo Warlord', '/src/assets/images/dota_heroes_3x3_batch8_c_1798384595891.webp', 0, 2, 3, 1.0, ['Strength'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Carry', 'Initiator'], ['komodo', 'lizard', 'reptile', 'jade', 'cleaver', 'venom', 'brute', 'bite', 'scale', 'jungle']),
  heroGridEntry('prism_sphinx', 'Celestial Prism Oracle', '/src/assets/images/dota_heroes_3x3_batch8_c_1798384595891.webp', 1, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant'], ['Support', 'Nuker', 'Disabler'], ['sphinx', 'oracle', 'celestial', 'wing', 'card', 'star', 'gold', 'prism', 'seer', 'radiant']),
  heroGridEntry('rust_juggernaut', 'Scrapyard Saw-Arm Juggernaut', '/src/assets/images/dota_heroes_3x3_batch8_c_1798384595891.webp', 2, 2, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Neutral', 'Dire'], ['Durable', 'Pusher', 'Nuker'], ['saw', 'buzzsaw', 'timber', 'mech', 'robot', 'scrap', 'iron', 'golem', 'juggernaut', 'shred']),
  // Batch 9 — 3x3 Hero Portrait Grids (27 Heroes across 3 WebP sheets)
  heroGridEntry('glacier_narwhal', 'Glacial Narwhal Frost-Lancer', '/src/assets/images/dota_heroes_3x3_batch9_a_1798384936364.webp', 0, 0, 3, 1.0, ['Strength', 'Agility'], ['Melee'], ['Radiant', 'Neutral'], ['Initiator', 'Durable', 'Carry'], ['narwhal', 'whale', 'lance', 'spear', 'frost', 'ice', 'sea', 'horn', 'knight', 'glacier']),
  heroGridEntry('volcanic_oni', 'Volcanic Oni Kanabo Warlord', '/src/assets/images/dota_heroes_3x3_batch9_a_1798384936364.webp', 1, 0, 3, 1.0, ['Strength'], ['Melee'], ['Dire'], ['Durable', 'Initiator', 'Carry'], ['oni', 'demon', 'ogre', 'club', 'kanabo', 'magma', 'volcano', 'fire', 'horn', 'warlord']),
  heroGridEntry('astral_peacock', 'Astral Peacock Illusion-Lord', '/src/assets/images/dota_heroes_3x3_batch9_a_1798384936364.webp', 2, 0, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant', 'Neutral'], ['Support', 'Disabler', 'Nuker'], ['peacock', 'bird', 'feather', 'plume', 'astral', 'star', 'illusion', 'sapphire', 'charm', 'regal']),
  heroGridEntry('bone_vulture', 'Desert Bone-Vulture Warlock', '/src/assets/images/dota_heroes_3x3_batch9_a_1798384936364.webp', 0, 1, 3, 1.0, ['Intelligence'], ['Ranged'], ['Dire', 'Neutral'], ['Nuker', 'Disabler', 'Support'], ['vulture', 'bird', 'desert', 'sand', 'scythe', 'bone', 'necromancer', 'scavenger', 'hood', 'soul']),
  heroGridEntry('emerald_hippo', 'Riverstone Hippo Bulwark', '/src/assets/images/dota_heroes_3x3_batch9_a_1798384936364.webp', 1, 1, 3, 1.0, ['Strength'], ['Melee'], ['Radiant', 'Neutral'], ['Durable', 'Support', 'Initiator'], ['hippo', 'river', 'shield', 'jade', 'bulwark', 'tank', 'water', 'stone', 'guardian', 'heavy']),
  heroGridEntry('neon_firefly', 'Luminous Firefly Alchemist-Sprite', '/src/assets/images/dota_heroes_3x3_batch9_a_1798384936364.webp', 2, 1, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant'], ['Support', 'Escape', 'Nuker'], ['firefly', 'fairy', 'sprite', 'lantern', 'glow', 'forest', 'light', 'wing', 'wisp', 'nectar']),
  heroGridEntry('iron_porcupine', 'Iron-Quill Porcupine Brawler', '/src/assets/images/dota_heroes_3x3_batch9_a_1798384936364.webp', 0, 2, 3, 1.0, ['Strength', 'Agility'], ['Melee'], ['Neutral', 'Dire'], ['Durable', 'Carry', 'Nuker'], ['porcupine', 'bristle', 'quill', 'spike', 'brawler', 'iron', 'fire', 'thorn', 'beast', 'tank']),
  heroGridEntry('eclipse_nun', 'Eclipse Shadow-Abbess', '/src/assets/images/dota_heroes_3x3_batch9_a_1798384936364.webp', 1, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Dire', 'Neutral'], ['Support', 'Disabler', 'Nuker'], ['eclipse', 'moon', 'abbess', 'priestess', 'hood', 'censer', 'shadow', 'violet', 'mist', 'veil']),
  heroGridEntry('coral_hermit_crab', 'Sunken Fortress Hermit-Crab', '/src/assets/images/dota_heroes_3x3_batch9_a_1798384936364.webp', 2, 2, 3, 1.0, ['Strength'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Pusher', 'Initiator'], ['crab', 'hermit', 'ship', 'hull', 'shell', 'sea', 'ocean', 'fortress', 'claw', 'barnacle']),
  heroGridEntry('thunder_cheetah', 'Tempest Storm-Cheetah Striker', '/src/assets/images/dota_heroes_3x3_batch9_b_1798384937369.webp', 0, 0, 3, 1.0, ['Agility'], ['Melee'], ['Radiant', 'Neutral'], ['Carry', 'Escape', 'Nuker'], ['cheetah', 'cat', 'lightning', 'storm', 'speed', 'haste', 'blitz', 'electric', 'fast', 'feline']),
  heroGridEntry('sand_glass_golem', 'Obsidian Sandglass Colossus', '/src/assets/images/dota_heroes_3x3_batch9_b_1798384937369.webp', 1, 0, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Neutral', 'Radiant'], ['Durable', 'Disabler', 'Initiator'], ['hourglass', 'sandglass', 'time', 'chrono', 'golem', 'brass', 'colossus', 'sand', 'construct', 'core']),
  heroGridEntry('blood_mosquito', 'Sanguine Mosquito Fiend', '/src/assets/images/dota_heroes_3x3_batch9_b_1798384937369.webp', 2, 0, 3, 1.0, ['Agility', 'Universal'], ['Melee'], ['Dire'], ['Carry', 'Escape', 'Nuker'], ['mosquito', 'vampire', 'blood', 'crimson', 'needle', 'lifesteal', 'drain', 'wing', 'fiend', 'rapier']),
  heroGridEntry('celestial_koi', 'Celestial Koi River-Sage', '/src/assets/images/dota_heroes_3x3_batch9_b_1798384937369.webp', 0, 1, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant'], ['Support', 'Escape', 'Disabler'], ['koi', 'fish', 'water', 'river', 'spirit', 'golden', 'ripple', 'sage', 'flow', 'celestial']),
  heroGridEntry('frost_moose', 'Antlered Tundra Moose-Shaman', '/src/assets/images/dota_heroes_3x3_batch9_b_1798384937369.webp', 1, 1, 3, 1.0, ['Strength', 'Intelligence'], ['Melee', 'Ranged'], ['Radiant', 'Neutral'], ['Support', 'Durable', 'Disabler'], ['moose', 'elk', 'antler', 'aurora', 'frost', 'tundra', 'shaman', 'rune', 'winter', 'beast']),
  heroGridEntry('plague_pelican', 'Swamp Pelican Apothecary', '/src/assets/images/dota_heroes_3x3_batch9_b_1798384937369.webp', 2, 1, 3, 1.0, ['Intelligence'], ['Ranged'], ['Dire', 'Neutral'], ['Support', 'Nuker', 'Disabler'], ['pelican', 'bird', 'alchemist', 'potion', 'flask', 'acid', 'swamp', 'toxic', 'goggles', 'brew']),
  heroGridEntry('gilded_spartan', 'Gilded Bronze Hoplite Commander', '/src/assets/images/dota_heroes_3x3_batch9_b_1798384937369.webp', 0, 2, 3, 1.0, ['Strength'], ['Melee'], ['Radiant', 'Neutral'], ['Initiator', 'Durable', 'Carry'], ['spartan', 'hoplite', 'mars', 'spear', 'shield', 'bronze', 'solar', 'commander', 'warrior', 'phalanx']),
  heroGridEntry('void_angler_manta', 'Abyssal Void-Leech Sorcerer', '/src/assets/images/dota_heroes_3x3_batch9_b_1798384937369.webp', 1, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Dire'], ['Nuker', 'Disabler', 'Support'], ['void', 'leech', 'sorcerer', 'rift', 'mana', 'drain', 'indigo', 'hood', 'wraith', 'astral']),
  heroGridEntry('cinder_badger', 'Molten Honey-Badger Berserker', '/src/assets/images/dota_heroes_3x3_batch9_b_1798384937369.webp', 2, 2, 3, 1.0, ['Strength', 'Agility'], ['Melee'], ['Dire', 'Neutral'], ['Carry', 'Durable', 'Initiator'], ['badger', 'berserker', 'cleaver', 'fire', 'molten', 'frenzy', 'beast', 'brawler', 'rage', 'fury']),
  heroGridEntry('jade_dragonfly', 'Jade Dragonfly Blade-Dancer', '/src/assets/images/dota_heroes_3x3_batch9_c_1798384938927.webp', 0, 0, 3, 1.0, ['Agility'], ['Melee'], ['Radiant', 'Neutral'], ['Carry', 'Escape', 'Nuker'], ['dragonfly', 'jade', 'wing', 'blade', 'dancer', 'needle', 'agile', 'elf', 'emerald', 'fencer']),
  heroGridEntry('iron_gargoyle_bell', 'Cathedral Bell-Keeper Golem', '/src/assets/images/dota_heroes_3x3_batch9_c_1798384938927.webp', 1, 0, 3, 1.0, ['Strength'], ['Melee'], ['Radiant', 'Neutral'], ['Durable', 'Initiator', 'Disabler'], ['bell', 'golem', 'bronze', 'cathedral', 'sonic', 'thunder', 'giant', 'construct', 'toll', 'echo']),
  heroGridEntry('solar_flamingo', 'Crimson Solar-Plume Mystic', '/src/assets/images/dota_heroes_3x3_batch9_c_1798384938927.webp', 2, 0, 3, 1.0, ['Intelligence', 'Agility'], ['Ranged'], ['Radiant', 'Neutral'], ['Nuker', 'Escape', 'Support'], ['flamingo', 'bird', 'fire', 'flame', 'fan', 'ribbon', 'solar', 'dancer', 'crimson', 'sun']),
  heroGridEntry('abyssal_hammerhead', 'Abyssal Hammerhead Enforcer', '/src/assets/images/dota_heroes_3x3_batch9_c_1798384938927.webp', 0, 1, 3, 1.0, ['Strength'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Initiator', 'Disabler'], ['hammerhead', 'shark', 'mine', 'flail', 'chain', 'sea', 'ocean', 'abyss', 'brute', 'enforcer']),
  heroGridEntry('clockwork_owl', 'Brass Clockwork Owl-Sniper', '/src/assets/images/dota_heroes_3x3_batch9_c_1798384938927.webp', 1, 1, 3, 1.0, ['Agility', 'Intelligence'], ['Ranged'], ['Radiant', 'Neutral'], ['Carry', 'Nuker', 'Pusher'], ['owl', 'clockwork', 'brass', 'sniper', 'rifle', 'mech', 'scope', 'marksman', 'sapphire', 'robot']),
  heroGridEntry('grave_digger', 'Gravedigger Lantern-Warden', '/src/assets/images/dota_heroes_3x3_batch9_c_1798384938927.webp', 2, 1, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Disabler', 'Pusher'], ['gravedigger', 'shovel', 'cemetery', 'undead', 'tomb', 'grave', 'warden', 'coat', 'rune', 'reaper']),
  heroGridEntry('amber_armadillo', 'Amber-Plate Armadillo Knight', '/src/assets/images/dota_heroes_3x3_batch9_c_1798384938927.webp', 0, 2, 3, 1.0, ['Strength'], ['Melee'], ['Neutral', 'Radiant'], ['Durable', 'Initiator', 'Disabler'], ['armadillo', 'armor', 'plate', 'amber', 'gold', 'gauntlet', 'earth', 'quake', 'knight', 'shell']),
  heroGridEntry('star_jelly_siren', 'Nebula Star-Siren Cantor', '/src/assets/images/dota_heroes_3x3_batch9_c_1798384938927.webp', 1, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant', 'Neutral'], ['Support', 'Disabler', 'Nuker'], ['nebula', 'siren', 'galaxy', 'cosmic', 'star', 'chime', 'song', 'astral', 'violet', 'oracle']),
  heroGridEntry('frost_wolverine', 'Glacial Wolverine Stalker', '/src/assets/images/dota_heroes_3x3_batch9_c_1798384938927.webp', 2, 2, 3, 1.0, ['Agility', 'Strength'], ['Melee'], ['Dire', 'Neutral'], ['Carry', 'Escape', 'Durable'], ['wolverine', 'claw', 'frost', 'ice', 'feral', 'beast', 'predator', 'snow', 'shred', 'savage']),
  // Batch 10 — 3x3 Hero Portrait Grids (27 Heroes across 3 WebP sheets)
  heroGridEntry('storm_alchemist_bull', 'Storm-Totem Ox Shaman', '/src/assets/images/dota_heroes_3x3_batch10_a_1798385098770.webp', 0, 0, 3, 1.0, ['Strength', 'Intelligence'], ['Melee', 'Ranged'], ['Neutral', 'Radiant'], ['Initiator', 'Support', 'Nuker'], ['ox', 'bull', 'tauren', 'storm', 'lightning', 'totem', 'brazier', 'shaman', 'thunder', 'horn']),
  heroGridEntry('obsidian_mantis_king', 'Obsidian Void-Scythe Sovereign', '/src/assets/images/dota_heroes_3x3_batch10_a_1798385098770.webp', 1, 0, 3, 1.0, ['Agility', 'Intelligence'], ['Melee'], ['Dire'], ['Carry', 'Escape', 'Nuker'], ['void', 'scythe', 'queen', 'sovereign', 'magenta', 'obsidian', 'dark', 'blade', 'empress', 'rift']),
  heroGridEntry('sun_scarab_priest', 'Radiant Winged Sun-Priest', '/src/assets/images/dota_heroes_3x3_batch10_a_1798385098770.webp', 2, 0, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant'], ['Support', 'Nuker', 'Disabler'], ['sun', 'solar', 'priest', 'mask', 'gold', 'desert', 'wing', 'radiant', 'holy', 'oracle']),
  heroGridEntry('glacial_penguin_captain', 'Arctic Penguin Admiral', '/src/assets/images/dota_heroes_3x3_batch10_a_1798385098770.webp', 0, 1, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant', 'Neutral'], ['Initiator', 'Support', 'Durable'], ['penguin', 'admiral', 'captain', 'pirate', 'frost', 'ice', 'cutlass', 'spyglass', 'navy', 'sea']),
  heroGridEntry('magma_tortoise', 'Volcanic Caldera Tortoise', '/src/assets/images/dota_heroes_3x3_batch10_a_1798385098770.webp', 1, 1, 3, 1.0, ['Strength'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Pusher', 'Nuker'], ['tortoise', 'turtle', 'volcano', 'caldera', 'lava', 'magma', 'shell', 'obsidian', 'fire', 'tank']),
  heroGridEntry('phantom_violinist', 'Spectral Violin Virtuoso', '/src/assets/images/dota_heroes_3x3_batch10_a_1798385098770.webp', 2, 1, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Dire'], ['Disabler', 'Support', 'Nuker'], ['violin', 'bard', 'music', 'phantom', 'vampire', 'ghost', 'violet', 'aristocrat', 'song', 'curse']),
  heroGridEntry('jade_red_panda', 'Jade Brewmaster Red-Panda', '/src/assets/images/dota_heroes_3x3_batch10_a_1798385098770.webp', 0, 2, 3, 1.0, ['Universal', 'Strength', 'Agility'], ['Melee'], ['Radiant', 'Neutral'], ['Initiator', 'Durable', 'Escape'], ['panda', 'brewmaster', 'keg', 'barrel', 'monk', 'jade', 'bamboo', 'brew', 'martial', 'spirit']),
  heroGridEntry('abyssal_moray', 'Abyssal Venom Moray-Fiend', '/src/assets/images/dota_heroes_3x3_batch10_a_1798385098770.webp', 1, 2, 3, 1.0, ['Agility', 'Intelligence'], ['Melee', 'Ranged'], ['Dire'], ['Nuker', 'Carry', 'Disabler'], ['moray', 'eel', 'serpent', 'venom', 'neon', 'abyss', 'sea', 'fang', 'poison', 'deep']),
  heroGridEntry('iron_beaver_sapper', 'Ironclad Beaver Engineer', '/src/assets/images/dota_heroes_3x3_batch10_a_1798385098770.webp', 2, 2, 3, 1.0, ['Strength', 'Universal'], ['Melee', 'Ranged'], ['Radiant', 'Neutral'], ['Pusher', 'Durable', 'Nuker'], ['beaver', 'engineer', 'drill', 'plasma', 'steampunk', 'mech', 'sapper', 'brass', 'builder', 'iron']),
  heroGridEntry('celestial_swan', 'Silver-Winged Swan Paladin', '/src/assets/images/dota_heroes_3x3_batch10_b_1798385100967.webp', 0, 0, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant'], ['Support', 'Durable', 'Disabler'], ['swan', 'bird', 'paladin', 'chalice', 'white', 'wing', 'holy', 'heal', 'silver', 'radiant']),
  heroGridEntry('blood_jackal', 'Crimson Blood-Jackal Reaver', '/src/assets/images/dota_heroes_3x3_batch10_b_1798385100967.webp', 1, 0, 3, 1.0, ['Agility'], ['Melee'], ['Dire', 'Neutral'], ['Carry', 'Escape', 'Initiator'], ['jackal', 'hound', 'anubis', 'desert', 'blood', 'crimson', 'crescent', 'blade', 'assassin', 'reaver']),
  heroGridEntry('crystal_slime_king', 'Prismatic Crystal-Slime Monarch', '/src/assets/images/dota_heroes_3x3_batch10_b_1798385100967.webp', 2, 0, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Neutral', 'Radiant'], ['Durable', 'Disabler', 'Support'], ['slime', 'ooze', 'crystal', 'prism', 'crown', 'king', 'monarch', 'cyan', 'elemental', 'gel']),
  heroGridEntry('cinder_ram_smith', 'Furnace-Mask Glassblower', '/src/assets/images/dota_heroes_3x3_batch10_b_1798385100967.webp', 0, 1, 3, 1.0, ['Strength', 'Intelligence'], ['Melee', 'Ranged'], ['Neutral', 'Dire'], ['Nuker', 'Durable', 'Pusher'], ['glass', 'furnace', 'smith', 'forge', 'mask', 'molten', 'fire', 'artisan', 'pipe', 'heat']),
  heroGridEntry('emerald_toucan', 'Jungle Sun-Toucan Druid', '/src/assets/images/dota_heroes_3x3_batch10_b_1798385100967.webp', 1, 1, 3, 1.0, ['Intelligence', 'Agility'], ['Ranged'], ['Radiant', 'Neutral'], ['Support', 'Nuker', 'Disabler'], ['toucan', 'bird', 'jungle', 'druid', 'tribal', 'vine', 'tropical', 'nature', 'shaman', 'forest']),
  heroGridEntry('shadow_ferret', 'Night-Cloak Weasel Cutthroat', '/src/assets/images/dota_heroes_3x3_batch10_b_1798385100967.webp', 2, 1, 3, 1.0, ['Agility'], ['Melee'], ['Dire', 'Neutral'], ['Carry', 'Escape', 'Nuker'], ['weasel', 'ferret', 'thief', 'cutthroat', 'dagger', 'poison', 'hood', 'stealth', 'rogue', 'venom']),
  heroGridEntry('frost_elk_knight', 'Winter-Crown Elk Cavalier', '/src/assets/images/dota_heroes_3x3_batch10_b_1798385100967.webp', 0, 2, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Radiant'], ['Durable', 'Initiator', 'Carry'], ['elk', 'stag', 'antler', 'frost', 'ice', 'knight', 'paladin', 'sword', 'winter', 'cavalier']),
  heroGridEntry('void_lantern_moth', 'Astral Galaxy-Moth Oracle', '/src/assets/images/dota_heroes_3x3_batch10_b_1798385100967.webp', 1, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Neutral', 'Radiant'], ['Support', 'Disabler', 'Nuker'], ['moth', 'galaxy', 'astral', 'cosmic', 'oracle', 'nebula', 'wing', 'star', 'celestial', 'space']),
  heroGridEntry('rust_bulldog', 'Scrap-Iron Bulldog Bruiser', '/src/assets/images/dota_heroes_3x3_batch10_b_1798385100967.webp', 2, 2, 3, 1.0, ['Strength'], ['Melee'], ['Neutral', 'Dire'], ['Durable', 'Initiator', 'Carry'], ['bulldog', 'dog', 'hound', 'bruiser', 'brawler', 'gauntlet', 'fist', 'punch', 'steam', 'iron']),
  heroGridEntry('sand_cobra_empress', 'Gilded Cobra-Empress', '/src/assets/images/dota_heroes_3x3_batch10_c_1798385101978.webp', 0, 0, 3, 1.0, ['Intelligence', 'Agility'], ['Ranged'], ['Dire', 'Neutral'], ['Nuker', 'Disabler', 'Carry'], ['cobra', 'snake', 'serpent', 'empress', 'gold', 'scepter', 'emerald', 'venom', 'desert', 'medusa']),
  heroGridEntry('thunder_gorilla_shaman', 'Storm-Drum Silverback Elder', '/src/assets/images/dota_heroes_3x3_batch10_c_1798385101978.webp', 1, 0, 3, 1.0, ['Strength'], ['Melee'], ['Neutral', 'Radiant'], ['Initiator', 'Durable', 'Disabler'], ['gorilla', 'silverback', 'ape', 'drum', 'thunder', 'lightning', 'storm', 'shaman', 'roar', 'beast']),
  heroGridEntry('porcelain_jester', 'Harlequin Clockwork Jester', '/src/assets/images/dota_heroes_3x3_batch10_c_1798385101978.webp', 2, 0, 3, 1.0, ['Agility', 'Universal'], ['Ranged', 'Melee'], ['Dire', 'Neutral'], ['Escape', 'Nuker', 'Disabler'], ['jester', 'harlequin', 'clown', 'trickster', 'dagger', 'mask', 'clockwork', 'violet', 'joker', 'chaos']),
  heroGridEntry('coral_seahorse', 'Tidal Aquaman Royal-Guard', '/src/assets/images/dota_heroes_3x3_batch10_c_1798385101978.webp', 0, 1, 3, 1.0, ['Strength', 'Agility'], ['Melee'], ['Radiant', 'Neutral'], ['Carry', 'Initiator', 'Durable'], ['trident', 'sea', 'ocean', 'guard', 'tidal', 'coral', 'naga', 'slardar', 'aquatic', 'lancer']),
  heroGridEntry('ashen_phoenix_knight', 'Cinder-Plume Ash Crusader', '/src/assets/images/dota_heroes_3x3_batch10_c_1798385101978.webp', 1, 1, 3, 1.0, ['Strength', 'Universal'], ['Melee'], ['Dire', 'Neutral'], ['Durable', 'Initiator', 'Carry'], ['ash', 'cinder', 'crusader', 'knight', 'wing', 'fire', 'greatsword', 'ember', 'black', 'flame']),
  heroGridEntry('moss_sloth_druid', 'Ancient Moss-Sloth Sage', '/src/assets/images/dota_heroes_3x3_batch10_c_1798385101978.webp', 2, 1, 3, 1.0, ['Strength', 'Intelligence'], ['Melee'], ['Radiant', 'Neutral'], ['Support', 'Durable', 'Disabler'], ['sloth', 'moss', 'forest', 'druid', 'mushroom', 'vine', 'heal', 'nature', 'ancient', 'sage']),
  heroGridEntry('bone_sabertooth', 'Skeletal Sabertooth Stalker', '/src/assets/images/dota_heroes_3x3_batch10_c_1798385101978.webp', 0, 2, 3, 1.0, ['Agility', 'Strength'], ['Melee'], ['Dire'], ['Carry', 'Escape', 'Initiator'], ['sabertooth', 'tiger', 'skeleton', 'undead', 'bone', 'frost', 'fang', 'stalker', 'beast', 'pounce']),
  heroGridEntry('solar_beetle_mage', 'Helios Jewel-Prism Arcanist', '/src/assets/images/dota_heroes_3x3_batch10_c_1798385101978.webp', 1, 2, 3, 1.0, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant', 'Neutral'], ['Nuker', 'Disabler', 'Support'], ['prism', 'jewel', 'ruby', 'beam', 'solar', 'desert', 'arcanist', 'mage', 'gold', 'light']),
  heroGridEntry('frost_narwhal_witch', 'Aurora Sea-Witch Mystic', '/src/assets/images/dota_heroes_3x3_batch10_c_1798385101978.webp', 2, 2, 3, 1.0, ['Intelligence'], ['Ranged'], ['Radiant', 'Neutral'], ['Support', 'Nuker', 'Disabler'], ['aurora', 'witch', 'frost', 'ice', 'rune', 'lantern', 'arctic', 'mystic', 'elf', 'winter']),
  // Batch 11 — 9 heroes (3x3 sheet) + Milestone #200 standalone hero (200 heroes total)
  heroGridEntry('obsidian_gravity_knight', 'Obsidian Gravity-Knight', '/src/assets/images/dota_heroes_3x3_batch11_1798387380958.webp', 0, 0, 3, 0.8, ['Strength', 'Universal'], ['Melee'], ['Dire', 'Neutral'], ['Initiator', 'Disabler', 'Durable'], ['gravity', 'singularity', 'black hole', 'obsidian', 'knight', 'mace', 'void', 'armor', 'dark', 'heavy']),
  heroGridEntry('sunfire_hawk_archer', 'Sunfire Hawk-Archer', '/src/assets/images/dota_heroes_3x3_batch11_1798387380958.webp', 1, 0, 3, 0.8, ['Agility'], ['Ranged'], ['Radiant'], ['Carry', 'Nuker', 'Escape'], ['archer', 'bow', 'hawk', 'wings', 'solar', 'sun', 'fire', 'arrow', 'golden', 'ranger', 'valkyrie']),
  heroGridEntry('porcelain_puppet_mistress', 'Porcelain Puppet-Mistress', '/src/assets/images/dota_heroes_3x3_batch11_1798387380958.webp', 2, 0, 3, 0.8, ['Intelligence', 'Universal'], ['Ranged'], ['Dire'], ['Disabler', 'Support', 'Nuker'], ['puppet', 'marionette', 'doll', 'porcelain', 'string', 'thread', 'control', 'mind', 'ghost', 'mistress']),
  heroGridEntry('coral_reef_golem', 'Coral Reef-Golem', '/src/assets/images/dota_heroes_3x3_batch11_1798387380958.webp', 0, 1, 3, 0.8, ['Strength'], ['Melee'], ['Radiant', 'Neutral'], ['Durable', 'Initiator', 'Disabler'], ['coral', 'reef', 'golem', 'ocean', 'sea', 'stone', 'giant', 'tidal', 'teal', 'water', 'colossus']),
  heroGridEntry('scarlet_ronin_fox', 'Scarlet Ronin-Fox', '/src/assets/images/dota_heroes_3x3_batch11_1798387380958.webp', 1, 1, 3, 0.8, ['Agility'], ['Melee'], ['Neutral', 'Radiant'], ['Carry', 'Escape', 'Nuker'], ['fox', 'kitsune', 'ronin', 'samurai', 'katana', 'sword', 'crimson', 'scarlet', 'duelist', 'blade', 'beast']),
  heroGridEntry('plague_candle_alchemist', 'Plague Candle-Alchemist', '/src/assets/images/dota_heroes_3x3_batch11_1798387380958.webp', 2, 1, 3, 0.8, ['Intelligence'], ['Ranged'], ['Dire', 'Neutral'], ['Support', 'Nuker', 'Pusher'], ['plague', 'alchemist', 'candle', 'lantern', 'censer', 'poison', 'potion', 'apothecary', 'hooded', 'toxic']),
  heroGridEntry('astral_bell_monk', 'Astral Bell-Monk', '/src/assets/images/dota_heroes_3x3_batch11_1798387380958.webp', 0, 2, 3, 0.8, ['Strength', 'Universal'], ['Melee'], ['Radiant'], ['Durable', 'Initiator', 'Support'], ['bell', 'monk', 'temple', 'bronze', 'rune', 'sonic', 'shockwave', 'guardian', 'celestial', 'warrior']),
  heroGridEntry('frostbite_harpoon_hunter', 'Frostbite Harpoon-Hunter', '/src/assets/images/dota_heroes_3x3_batch11_1798387380958.webp', 1, 2, 3, 0.8, ['Strength', 'Agility'], ['Melee', 'Ranged'], ['Neutral', 'Radiant'], ['Initiator', 'Carry', 'Disabler'], ['harpoon', 'chain', 'hook', 'frost', 'ice', 'hunter', 'wolf', 'arctic', 'tundra', 'winter', 'spear']),
  heroGridEntry('stormglass_moth_seer', 'Stormglass Moth-Seer', '/src/assets/images/dota_heroes_3x3_batch11_1798387380958.webp', 2, 2, 3, 0.8, ['Intelligence', 'Universal'], ['Ranged'], ['Radiant', 'Neutral'], ['Nuker', 'Support', 'Escape'], ['moth', 'wings', 'stained glass', 'storm', 'lightning', 'orb', 'seer', 'fae', 'mystic', 'arcane']),
  {
    id: 'ancient_rift_sovereign',
    label: 'Ancient Rift-Forged Sovereign',
    url: '/src/assets/images/dota_hero_milestone_200_1798387382113.webp',
    attributes: ['Universal', 'Strength'],
    attackTypes: ['Melee'],
    factions: ['Neutral', 'Radiant', 'Dire'],
    roles: ['Carry', 'Initiator', 'Durable'],
    keywords: ['ancient', 'sovereign', 'paragon', 'radiant', 'dire', 'rift', 'greatsword', 'blade', 'immortal', 'dual', 'eclipse', 'champion', 'warlord', 'aegis'],
  },
];

const SHEET_COMBAT = '/src/assets/images/dota_spells_combat_quad_1798381169748.webp';
const SHEET_MAGIC = '/src/assets/images/dota_spells_magic_quad_1798381168440.webp';
const SHEET_ELEMENTAL = '/src/assets/images/dota_spells_elemental_quad_1798382033808.webp';
const SHEET_TACTICAL = '/src/assets/images/dota_spells_tactical_quad_1798382034359.webp';
const SHEET_NATURE_WATER = '/src/assets/images/dota_spells_nature_water_quad_1798382458162.webp';
const SHEET_VOID_WAR = '/src/assets/images/dota_spells_void_war_quad_1798382458499.webp';
const SHEET_ARCANE_RELIC = '/src/assets/images/dota_spells_arcane_relic_quad_1798383026111.webp';
const SHEET_PRIMAL_FORGE = '/src/assets/images/dota_spells_primal_forge_quad_1798383024527.webp';
const SHEET_3X3_ELEMENTS = '/src/assets/images/dota_spells_3x3_elements_1798383773642.webp';
const SHEET_3X3_WARFARE = '/src/assets/images/dota_spells_3x3_warfare_1798383775868.webp';
const SHEET_3X3_MYSTIC = '/src/assets/images/dota_spells_3x3_mystic_1798383776271.webp';
const SHEET_3X3_B6_A = '/src/assets/images/dota_spells_3x3_batch6_a_1798384107917.webp';
const SHEET_3X3_B6_B = '/src/assets/images/dota_spells_3x3_batch6_b_1798384108643.webp';
const SHEET_3X3_B6_C = '/src/assets/images/dota_spells_3x3_batch6_c_1798384109362.webp';
const SHEET_3X3_B7_A = '/src/assets/images/dota_spells_3x3_batch7_a_1798384326559.webp';
const SHEET_3X3_B7_B = '/src/assets/images/dota_spells_3x3_batch7_b_1798384327875.webp';
const SHEET_3X3_B7_C = '/src/assets/images/dota_spells_3x3_batch7_c_1798384327899.webp';
const SHEET_3X3_B8_A = '/src/assets/images/dota_spells_3x3_batch8_a_1798384595400.webp';
const SHEET_3X3_B8_B = '/src/assets/images/dota_spells_3x3_batch8_b_1798384598502.webp';
const SHEET_3X3_B8_C = '/src/assets/images/dota_spells_3x3_batch8_c_1798384598565.webp';
const SHEET_3X3_B9_A = '/src/assets/images/dota_spells_3x3_batch9_a_1798384942403.webp';
const SHEET_3X3_B9_B = '/src/assets/images/dota_spells_3x3_batch9_b_1798384945159.webp';
const SHEET_3X3_B9_C = '/src/assets/images/dota_spells_3x3_batch9_c_1798384943333.webp';
const SHEET_3X3_B10_A = '/src/assets/images/dota_spells_3x3_batch10_a_1798385103823.webp';
const SHEET_3X3_B10_B = '/src/assets/images/dota_spells_3x3_batch10_b_1798385103599.webp';
const SHEET_3X3_B10_C = '/src/assets/images/dota_spells_3x3_batch10_c_1798385105245.webp';
const SHEET_3X2_B11 = '/src/assets/images/dota_spells_3x2_batch11_1798387381546.webp';

export const SPELL_TILE_CATALOG: readonly SpellTileSpec[] = [
  {
    id: 'tether',
    sheet: SHEET_COMBAT,
    col: 0,
    row: 0,
    cropPercent: 1.5,
    label: 'Astral Tether',
    glowColor: '#F5C55A',
    keywords: ['tether', 'link', 'bond', 'anchor', 'conduit', 'loom', 'thread', 'cord', 'channel', 'resonance'],
  },
  {
    id: 'slash',
    sheet: SHEET_COMBAT,
    col: 1,
    row: 0,
    cropPercent: 1.5,
    label: 'Crimson Cleave',
    glowColor: '#EF4444',
    keywords: ['slash', 'cleave', 'sword', 'strike', 'blade', 'cut', 'crit', 'duel', 'fire blade', 'physical'],
  },
  {
    id: 'slam',
    sheet: SHEET_COMBAT,
    col: 0,
    row: 1,
    cropPercent: 1.5,
    label: 'Molten Eruption',
    glowColor: '#F97316',
    keywords: ['slam', 'molten', 'lava', 'basalt', 'fire', 'flame', 'volcan', 'earth', 'ground', 'fissure', 'eruption', 'smash', 'crater'],
  },
  {
    id: 'shield',
    sheet: SHEET_COMBAT,
    col: 1,
    row: 1,
    cropPercent: 1.5,
    label: 'Arcane Bastion',
    glowColor: '#38BDF8',
    keywords: ['shield', 'armor', 'barrier', 'ward', 'protect', 'guard', 'plating', 'deflect', 'aegis', 'fortify', 'block', 'shell'],
  },
  {
    id: 'eye',
    sheet: SHEET_MAGIC,
    col: 0,
    row: 0,
    cropPercent: 1.5,
    label: 'Mystic Sight',
    glowColor: '#22D3EE',
    keywords: ['vision', 'sight', 'eye', 'reveal', 'corridor', 'beam', 'ray', 'scan', 'true sight', 'insight', 'lens', 'spotlight', 'detect'],
  },
  {
    id: 'dash',
    sheet: SHEET_MAGIC,
    col: 1,
    row: 0,
    cropPercent: 1.5,
    label: 'Phantom Surge',
    glowColor: '#FDE047',
    keywords: ['dash', 'blink', 'leap', 'surge', 'rush', 'speed', 'haste', 'phase', 'shift', 'lunge', 'teleport', 'escape', 'evasion', 'mobility', 'sprint'],
  },
  {
    id: 'chains',
    sheet: SHEET_MAGIC,
    col: 0,
    row: 1,
    cropPercent: 1.5,
    label: 'Spectral Shackles',
    glowColor: '#818CF8',
    keywords: ['chain', 'snare', 'shackle', 'root', 'vortex', 'pull', 'drag', 'gravity', 'bind', 'trap', 'lock', 'singularity', 'entangle'],
  },
  {
    id: 'nova',
    sheet: SHEET_MAGIC,
    col: 1,
    row: 1,
    cropPercent: 1.5,
    label: 'Astral Cataclysm',
    glowColor: '#F59E0B',
    keywords: ['nova', 'meteor', 'cataclysm', 'shockwave', 'blast', 'explosion', 'star', 'cosmic', 'detonate', 'pulse', 'supernova'],
  },
  {
    id: 'frost_spear',
    sheet: SHEET_ELEMENTAL,
    col: 0,
    row: 0,
    cropPercent: 3.2,
    label: 'Glacier Lance',
    glowColor: '#7DD3FC',
    keywords: ['frost', 'ice', 'freeze', 'chill', 'glacier', 'crystal', 'shard', 'lance', 'spear', 'cold', 'winter', 'shatter'],
  },
  {
    id: 'thunderbolt',
    sheet: SHEET_ELEMENTAL,
    col: 1,
    row: 0,
    cropPercent: 3.2,
    label: 'Storm Thunderbolt',
    glowColor: '#60A5FA',
    keywords: ['lightning', 'thunder', 'bolt', 'storm', 'volt', 'shock', 'electric', 'arc', 'zap', 'static', 'discharge', 'coil'],
  },
  {
    id: 'venom_fang',
    sheet: SHEET_ELEMENTAL,
    col: 0,
    row: 1,
    cropPercent: 3.2,
    label: 'Venomous Fang',
    glowColor: '#4ADE80',
    keywords: ['venom', 'poison', 'toxic', 'acid', 'fang', 'bite', 'serpent', 'corrode', 'plague', 'blight', 'rot', 'bleed'],
  },
  {
    id: 'solar_halo',
    sheet: SHEET_ELEMENTAL,
    col: 1,
    row: 1,
    cropPercent: 3.2,
    label: 'Celestial Halo',
    glowColor: '#FCD34D',
    keywords: ['heal', 'restore', 'holy', 'solar', 'sun', 'light', 'radiant', 'blessing', 'sanctuary', 'aura', 'revive', 'save', 'purify', 'dispel', 'divine'],
  },
  {
    id: 'demon_curse',
    sheet: SHEET_TACTICAL,
    col: 0,
    row: 0,
    cropPercent: 1.5,
    label: 'Abyssal Curse',
    glowColor: '#F43F5E',
    keywords: ['curse', 'hex', 'fear', 'terror', 'demon', 'soul', 'doom', 'skull', 'death', 'drain', 'lifesteal', 'necrotic', 'blood', 'silence', 'mute', 'break'],
  },
  {
    id: 'arrow_volley',
    sheet: SHEET_TACTICAL,
    col: 1,
    row: 0,
    cropPercent: 1.5,
    label: 'Spectral Volley',
    glowColor: '#34D399',
    keywords: ['arrow', 'volley', 'projectile', 'shot', 'snipe', 'bow', 'crossbow', 'barrage', 'salvo', 'missile', 'pierce', 'range', 'mark'],
  },
  {
    id: 'dagger_storm',
    sheet: SHEET_TACTICAL,
    col: 0,
    row: 1,
    cropPercent: 1.5,
    label: 'Shadow Flurry',
    glowColor: '#94A3B8',
    keywords: ['dagger', 'flurry', 'shadow', 'smoke', 'veil', 'invisible', 'cloak', 'stealth', 'whirl', 'fan', 'ambush', 'backstab', 'spin', 'combo'],
  },
  {
    id: 'time_hourglass',
    sheet: SHEET_TACTICAL,
    col: 1,
    row: 1,
    cropPercent: 1.5,
    label: 'Chrono Hourglass',
    glowColor: '#EAB308',
    keywords: ['time', 'chrono', 'delay', 'rewind', 'cooldown', 'echo', 'tempo', 'slow', 'freeze time', 'hourglass', 'repeat', 'recall', 'stasis', 'future'],
  },
  {
    id: 'tidal_wave',
    sheet: SHEET_NATURE_WATER,
    col: 0,
    row: 0,
    cropPercent: 1.5,
    label: 'Abyssal Tidewave',
    glowColor: '#2DD4BF',
    keywords: ['tide', 'wave', 'water', 'ocean', 'sea', 'flood', 'torrent', 'surge', 'splash', 'tsunami', 'brine', 'wash', 'current', 'knockback'],
  },
  {
    id: 'briar_roots',
    sheet: SHEET_NATURE_WATER,
    col: 1,
    row: 0,
    cropPercent: 1.5,
    label: 'Briar Overgrowth',
    glowColor: '#22C55E',
    keywords: ['root', 'vine', 'briar', 'thorn', 'forest', 'tree', 'nature', 'overgrowth', 'bramble', 'entangle', 'seed', 'bloom', 'grove', 'sprout'],
  },
  {
    id: 'spirit_wolf',
    sheet: SHEET_NATURE_WATER,
    col: 0,
    row: 1,
    cropPercent: 1.5,
    label: 'Spirit Pack',
    glowColor: '#38BDF8',
    keywords: ['wolf', 'beast', 'summon', 'spirit', 'familiar', 'howl', 'pack', 'companion', 'hound', 'feral', 'hunt', 'stalk', 'minion', 'call'],
  },
  {
    id: 'dragon_wings',
    sheet: SHEET_NATURE_WATER,
    col: 1,
    row: 1,
    cropPercent: 1.5,
    label: 'Draconic Ascension',
    glowColor: '#FB923C',
    keywords: ['dragon', 'wing', 'fly', 'flight', 'ascend', 'transform', 'wyrm', 'soar', 'phoenix', 'swoop', 'dive', 'sky', 'inferno', 'breath'],
  },
  {
    id: 'void_rift',
    sheet: SHEET_VOID_WAR,
    col: 0,
    row: 0,
    cropPercent: 1.8,
    label: 'Dimensional Rift',
    glowColor: '#A855F7',
    keywords: ['void', 'rift', 'portal', 'dimension', 'warp', 'banish', 'astral', 'tear', 'chasm', 'black hole', 'cosmic', 'abyss', 'fissure', 'blink'],
  },
  {
    id: 'war_horn',
    sheet: SHEET_VOID_WAR,
    col: 1,
    row: 0,
    cropPercent: 1.8,
    label: 'Rallying Warhorn',
    glowColor: '#F59E0B',
    keywords: ['horn', 'rally', 'cry', 'roar', 'shout', 'taunt', 'aura', 'buff', 'command', 'inspire', 'banner', 'sound', 'sonic', 'battle', 'war'],
  },
  {
    id: 'blood_heart',
    sheet: SHEET_VOID_WAR,
    col: 0,
    row: 1,
    cropPercent: 1.8,
    label: 'Crimson Vitality',
    glowColor: '#EF4444',
    keywords: ['blood', 'heart', 'regen', 'lifesteal', 'sacrifice', 'health', 'vitality', 'siphon', 'frenzy', 'berserk', 'pulse', 'crimson', 'leech'],
  },
  {
    id: 'blade_chakram',
    sheet: SHEET_VOID_WAR,
    col: 1,
    row: 1,
    cropPercent: 1.8,
    label: 'Whirling Chakram',
    glowColor: '#FBBF24',
    keywords: ['chakram', 'saw', 'wheel', 'disc', 'boomerang', 'spin', 'whirl', 'ricochet', 'glaive', 'throw', 'blade', 'shred', 'slice', 'orbit'],
  },
  // Batch 4 — 8 new spell icons
  {
    id: 'arcane_tome',
    sheet: SHEET_ARCANE_RELIC,
    col: 0,
    row: 0,
    cropPercent: 1.4,
    label: 'Arcane Grimoire',
    glowColor: '#818CF8',
    keywords: ['tome', 'book', 'grimoire', 'rune', 'spell', 'arcane', 'mana', 'scroll', 'scribe', 'knowledge', 'cast', 'amplify', 'magic'],
  },
  {
    id: 'holy_hammer',
    sheet: SHEET_ARCANE_RELIC,
    col: 1,
    row: 0,
    cropPercent: 1.4,
    label: 'Celestial Hammer',
    glowColor: '#FACC15',
    keywords: ['hammer', 'smite', 'judgment', 'stun', 'crush', 'holy', 'celestial', 'radiant', 'anvil', 'strike', 'impact', 'justice'],
  },
  {
    id: 'acid_flask',
    sheet: SHEET_ARCANE_RELIC,
    col: 0,
    row: 1,
    cropPercent: 1.4,
    label: 'Corrosive Flask',
    glowColor: '#4ADE80',
    keywords: ['acid', 'flask', 'potion', 'brew', 'alchem', 'chemical', 'corrode', 'armor reduction', 'splash', 'vial', 'plague', 'melt', 'toxin'],
  },
  {
    id: 'mirror_mask',
    sheet: SHEET_ARCANE_RELIC,
    col: 1,
    row: 1,
    cropPercent: 1.4,
    label: 'Illusion Mask',
    glowColor: '#C084FC',
    keywords: ['illusion', 'mirror', 'mask', 'clone', 'decoy', 'phantom', 'copy', 'deceive', 'shatter', 'mind', 'nightmare', 'confuse', 'reflect'],
  },
  {
    id: 'sand_vortex',
    sheet: SHEET_PRIMAL_FORGE,
    col: 0,
    row: 0,
    cropPercent: 1.4,
    label: 'Sandstorm Vortex',
    glowColor: '#F59E0B',
    keywords: ['sand', 'storm', 'vortex', 'cyclone', 'tornado', 'wind', 'whirlwind', 'dust', 'desert', 'blind', 'swirl', 'tempest', 'gust'],
  },
  {
    id: 'crystal_spikes',
    sheet: SHEET_PRIMAL_FORGE,
    col: 1,
    row: 0,
    cropPercent: 1.4,
    label: 'Crystal Eruption',
    glowColor: '#38BDF8',
    keywords: ['crystal', 'spike', 'impale', 'shard', 'prism', 'erupt', 'gem', 'wall', 'terrain', 'pillar', 'fissure', 'geode'],
  },
  {
    id: 'iron_hook',
    sheet: SHEET_PRIMAL_FORGE,
    col: 0,
    row: 1,
    cropPercent: 1.4,
    label: 'Iron Grapple Hook',
    glowColor: '#FB923C',
    keywords: ['hook', 'grapple', 'harpoon', 'yank', 'pull', 'drag', 'reel', 'anchor', 'chain', 'catch', 'tether', 'latch', 'snag'],
  },
  {
    id: 'phoenix_rebirth',
    sheet: SHEET_PRIMAL_FORGE,
    col: 1,
    row: 1,
    cropPercent: 1.4,
    label: 'Phoenix Rebirth',
    glowColor: '#F97316',
    keywords: ['phoenix', 'rebirth', 'revive', 'fire', 'flame', 'blaze', 'inferno', 'ignite', 'burn', 'ember', 'ash', 'solar', 'supernova'],
  },
  // Batch 5 — 3x3 Spell Icon Grids (27 Spells across 3 WebP sheets)
  spellGridEntry('fireball_meteor', SHEET_3X3_ELEMENTS, 0, 0, 3, 1.8, 'Meteor Fireball', '#F97316', ['fireball', 'meteor', 'comet', 'fire', 'burn', 'ignite', 'blaze', 'impact', 'nuke', 'flame']),
  spellGridEntry('frost_blizzard', SHEET_3X3_ELEMENTS, 1, 0, 3, 1.8, 'Blizzard Cyclone', '#38BDF8', ['blizzard', 'frost', 'ice', 'snow', 'freeze', 'slow', 'cold', 'winter', 'hail', 'storm']),
  spellGridEntry('poison_cloud', SHEET_3X3_ELEMENTS, 2, 0, 3, 1.8, 'Toxic Miasma', '#4ADE80', ['poison', 'toxic', 'miasma', 'cloud', 'gas', 'venom', 'plague', 'skull', 'rot', 'acid']),
  spellGridEntry('chain_lightning', SHEET_3X3_ELEMENTS, 0, 1, 3, 1.8, 'Chain Lightning Orb', '#22D3EE', ['lightning', 'chain', 'orb', 'shock', 'electric', 'volt', 'arc', 'static', 'thunder', 'zap']),
  spellGridEntry('earthquake_spikes', SHEET_3X3_ELEMENTS, 1, 1, 3, 1.8, 'Tectonic Spikes', '#F59E0B', ['earthquake', 'earth', 'quake', 'spike', 'rock', 'stone', 'fissure', 'ground', 'tremor', 'stun']),
  spellGridEntry('solar_beam', SHEET_3X3_ELEMENTS, 2, 1, 3, 1.8, 'Solar Flare Ray', '#FACC15', ['solar', 'sun', 'beam', 'ray', 'light', 'radiant', 'blind', 'flare', 'burn', 'golden']),
  spellGridEntry('sea_maelstrom', SHEET_3X3_ELEMENTS, 0, 2, 3, 1.8, 'Abyssal Maelstrom', '#0EA5E9', ['maelstrom', 'whirlpool', 'vortex', 'water', 'ocean', 'pull', 'tide', 'drown', 'sea', 'sink']),
  spellGridEntry('razor_hurricane', SHEET_3X3_ELEMENTS, 1, 2, 3, 1.8, 'Razor Gale', '#34D399', ['wind', 'gale', 'hurricane', 'cyclone', 'gust', 'tornado', 'push', 'air', 'breeze', 'tempest']),
  spellGridEntry('volcano_geyser', SHEET_3X3_ELEMENTS, 2, 2, 3, 1.8, 'Volcanic Eruption', '#EF4444', ['volcano', 'lava', 'magma', 'eruption', 'geyser', 'molten', 'crater', 'cataclysm', 'fire']),
  spellGridEntry('clashing_axes', SHEET_3X3_WARFARE, 0, 0, 3, 1.0, 'Berserker Clash', '#EF4444', ['axe', 'clash', 'duel', 'berserk', 'cleave', 'rage', 'fury', 'melee', 'brawl', 'execute']),
  spellGridEntry('gauntlet_punch', SHEET_3X3_WARFARE, 1, 0, 3, 1.0, 'Titan Haymaker', '#F59E0B', ['punch', 'fist', 'gauntlet', 'bash', 'knockback', 'slam', 'stun', 'brawl', 'strike', 'heavy']),
  spellGridEntry('flaming_sword', SHEET_3X3_WARFARE, 2, 0, 3, 1.0, 'Searing Greatsword', '#FB923C', ['sword', 'greatsword', 'blade', 'flame', 'searing', 'slash', 'impale', 'crit', 'strike']),
  spellGridEntry('iron_beartrap', SHEET_3X3_WARFARE, 0, 1, 3, 1.0, 'Snare Bear-Trap', '#94A3B8', ['trap', 'snare', 'root', 'jaw', 'mine', 'clamp', 'ambush', 'immobilize', 'hunt', 'steel']),
  spellGridEntry('winged_sprint', SHEET_3X3_WARFARE, 1, 1, 3, 1.0, 'Winged Stride', '#4ADE80', ['sprint', 'boot', 'speed', 'haste', 'run', 'fleet', 'mobility', 'evasion', 'phase', 'agility']),
  spellGridEntry('fortress_shield', SHEET_3X3_WARFARE, 2, 1, 3, 1.0, 'Bulwark Deflect', '#60A5FA', ['shield', 'bulwark', 'deflect', 'block', 'armor', 'guard', 'parry', 'tank', 'fortress', 'reduce']),
  spellGridEntry('siege_cannonball', SHEET_3X3_WARFARE, 0, 2, 3, 1.0, 'Siege Bombard', '#F97316', ['cannon', 'bomb', 'mortar', 'blast', 'explode', 'siege', 'gunpowder', 'shell', 'barrage', 'aoe']),
  spellGridEntry('piercing_spear', SHEET_3X3_WARFARE, 1, 2, 3, 1.0, 'Runed Impale Spear', '#F43F5E', ['spear', 'pierce', 'skewer', 'lance', 'javelin', 'mark', 'target', 'thrust', 'armor']),
  spellGridEntry('war_banner', SHEET_3X3_WARFARE, 2, 2, 3, 1.0, 'Command Banner', '#EAB308', ['banner', 'flag', 'standard', 'rally', 'aura', 'buff', 'command', 'inspire', 'zone', 'ally']),
  spellGridEntry('lunar_sleep', SHEET_3X3_MYSTIC, 0, 0, 3, 1.0, 'Lunar Slumber', '#C084FC', ['sleep', 'moon', 'lunar', 'dream', 'nightmare', 'lull', 'hypnotic', 'night', 'mist', 'trance']),
  spellGridEntry('shattered_heart', SHEET_3X3_MYSTIC, 1, 0, 3, 1.0, 'Soul Rupture', '#E11D48', ['rupture', 'bleed', 'heart', 'shatter', 'blood', 'agony', 'drain', 'sacrifice', 'curse', 'pain']),
  spellGridEntry('angel_ascension', SHEET_3X3_MYSTIC, 2, 0, 3, 1.0, 'Seraphic Wings', '#FDE047', ['angel', 'wings', 'holy', 'heal', 'save', 'ascend', 'fly', 'bless', 'radiant', 'divine']),
  spellGridEntry('spectral_grasp', SHEET_3X3_MYSTIC, 0, 1, 3, 1.0, 'Spectral Grasp', '#2DD4BF', ['ghost', 'grasp', 'hand', 'undead', 'soul', 'tomb', 'slow', 'root', 'fear', 'haunt']),
  spellGridEntry('arcane_prism', SHEET_3X3_MYSTIC, 1, 1, 3, 1.0, 'Refracting Prism', '#38BDF8', ['prism', 'laser', 'beam', 'crystal', 'arcane', 'refract', 'split', 'mana', 'amplify', 'magic']),
  spellGridEntry('voodoo_totem', SHEET_3X3_MYSTIC, 2, 1, 3, 1.0, 'Voodoo Hex Totem', '#22C55E', ['voodoo', 'totem', 'skull', 'hex', 'curse', 'ward', 'witch', 'poison', 'maledict', 'fear']),
  spellGridEntry('chrono_gear', SHEET_3X3_MYSTIC, 0, 2, 3, 1.0, 'Clockwork Chrono', '#F59E0B', ['clock', 'gear', 'chrono', 'time', 'cooldown', 'reset', 'rearm', 'tinker', 'mech', 'tick']),
  spellGridEntry('raven_swarm', SHEET_3X3_MYSTIC, 1, 2, 3, 1.0, 'Raven Swarm', '#A855F7', ['raven', 'crow', 'bird', 'swarm', 'feather', 'shadow', 'scout', 'vision', 'dark', 'flock']),
  spellGridEntry('life_seed', SHEET_3X3_MYSTIC, 2, 2, 3, 1.0, 'Worldtree Seed', '#4ADE80', ['seed', 'life', 'sprout', 'heal', 'regen', 'nature', 'tree', 'root', 'bloom', 'grove']),
  // Batch 6 — 3x3 Spell Icon Grids (27 Spells across 3 WebP sheets)
  spellGridEntry('gravity_well', SHEET_3X3_B6_A, 0, 0, 3, 1.0, 'Singularity Well', '#A855F7', ['gravity', 'black hole', 'singularity', 'pull', 'void', 'vortex', 'space', 'cosmic', 'collapse']),
  spellGridEntry('storm_hound', SHEET_3X3_B6_A, 1, 0, 3, 1.0, 'Thunder Wolf Rush', '#38BDF8', ['wolf', 'hound', 'lightning', 'summon', 'charge', 'spirit', 'storm', 'beast', 'rush']),
  spellGridEntry('royal_crown', SHEET_3X3_B6_A, 2, 0, 3, 1.0, 'Sovereign Crown', '#FACC15', ['crown', 'king', 'royal', 'command', 'aura', 'buff', 'gold', 'sovereign', 'empower']),
  spellGridEntry('silence_lock', SHEET_3X3_B6_A, 0, 1, 3, 1.0, 'Runed Mute Lock', '#EF4444', ['silence', 'mute', 'lock', 'seal', 'disable', 'chain', 'break', 'disarm', 'forbid']),
  spellGridEntry('spore_burst', SHEET_3X3_B6_A, 1, 1, 3, 1.0, 'Bioluminescent Spores', '#2DD4BF', ['spore', 'mushroom', 'fungus', 'cloud', 'poison', 'burst', 'nature', 'blind', 'mist']),
  spellGridEntry('crescent_slash', SHEET_3X3_B6_A, 2, 1, 3, 1.0, 'Eclipse Crescent Arc', '#E2E8F0', ['crescent', 'moon', 'slash', 'arc', 'blade', 'eclipse', 'night', 'sweep', 'glaive']),
  spellGridEntry('warp_mirrors', SHEET_3X3_B6_A, 0, 2, 3, 1.0, 'Twin Warp Portals', '#22D3EE', ['portal', 'warp', 'teleport', 'blink', 'mirror', 'link', 'tether', 'swap', 'gate']),
  spellGridEntry('forge_anvil', SHEET_3X3_B6_A, 1, 2, 3, 1.0, 'Molten Forge Anvil', '#F97316', ['anvil', 'forge', 'craft', 'armor', 'upgrade', 'smith', 'temper', 'hammer', 'heat']),
  spellGridEntry('abyss_tentacles', SHEET_3X3_B6_A, 2, 2, 3, 1.0, 'Abyssal Tentacles', '#9333EA', ['tentacle', 'abyss', 'kraken', 'eldritch', 'root', 'ravage', 'snare', 'dark', 'shadow']),
  spellGridEntry('ember_feather', SHEET_3X3_B6_B, 0, 0, 3, 1.0, 'Igniting Feather', '#FB923C', ['feather', 'phoenix', 'ember', 'fire', 'haste', 'glide', 'spark', 'burn', 'wing']),
  spellGridEntry('frost_claw', SHEET_3X3_B6_B, 1, 0, 3, 1.0, 'Glacial Swipe', '#7DD3FC', ['claw', 'swipe', 'bear', 'frost', 'ice', 'slash', 'slow', 'chill', 'maul']),
  spellGridEntry('venom_web', SHEET_3X3_B6_B, 2, 0, 3, 1.0, 'Acidic Web', '#4ADE80', ['web', 'spider', 'net', 'trap', 'acid', 'venom', 'root', 'slow', 'zone']),
  spellGridEntry('sea_anchor', SHEET_3X3_B6_B, 0, 1, 3, 1.0, 'Tide Anchor Smash', '#38BDF8', ['anchor', 'sea', 'ocean', 'smash', 'heavy', 'tether', 'weight', 'slow', 'water']),
  spellGridEntry('divine_pillar', SHEET_3X3_B6_B, 1, 1, 3, 1.0, 'Celestial Pillar', '#FDE047', ['pillar', 'beam', 'holy', 'heaven', 'light', 'purify', 'smite', 'radiant', 'heal']),
  spellGridEntry('blood_vortex', SHEET_3X3_B6_B, 2, 1, 3, 1.0, 'Crimson Maelstrom', '#E11D48', ['blood', 'vortex', 'tornado', 'crimson', 'spin', 'bleed', 'drain', 'lifesteal', 'fury']),
  spellGridEntry('fate_compass', SHEET_3X3_B6_B, 0, 2, 3, 1.0, 'Astral Compass', '#EAB308', ['compass', 'track', 'fate', 'navigate', 'vision', 'reveal', 'true sight', 'hunt', 'path']),
  spellGridEntry('iron_flail', SHEET_3X3_B6_B, 1, 2, 3, 1.0, 'Blazing Flail', '#F97316', ['flail', 'mace', 'swing', 'chain', 'bash', 'crush', 'knockback', 'iron', 'cleave']),
  spellGridEntry('healing_lotus', SHEET_3X3_B6_B, 2, 2, 3, 1.0, 'Vitality Lotus', '#34D399', ['lotus', 'flower', 'heal', 'reflect', 'dispel', 'cleanse', 'bloom', 'regen', 'restore']),
  spellGridEntry('soul_lantern', SHEET_3X3_B6_C, 0, 0, 3, 1.6, 'Soulfire Lantern', '#22D3EE', ['lantern', 'soul', 'ghost', 'wisp', 'collect', 'spirit', 'light', 'guide', 'harvest']),
  spellGridEntry('wind_shuriken', SHEET_3X3_B6_C, 1, 0, 3, 1.6, 'Gale Shuriken', '#34D399', ['shuriken', 'star', 'throw', 'bounce', 'ricochet', 'wind', 'ninja', 'projectile', 'cut']),
  spellGridEntry('meteor_boulder', SHEET_3X3_B6_C, 2, 0, 3, 1.6, 'Molten Meteor Boulder', '#F97316', ['boulder', 'rock', 'meteor', 'roll', 'crush', 'lava', 'stun', 'stone', 'impact']),
  spellGridEntry('holy_chalice', SHEET_3X3_B6_C, 0, 1, 3, 1.6, 'Sacred Chalice', '#FACC15', ['chalice', 'cup', 'holy', 'heal', 'restore', 'blessing', 'aura', 'sustain', 'mana']),
  spellGridEntry('mind_shock', SHEET_3X3_B6_C, 1, 1, 3, 1.6, 'Psychic Shatter', '#C084FC', ['mind', 'psychic', 'skull', 'shock', 'mana burn', 'stun', 'mental', 'fear', 'zap']),
  spellGridEntry('primal_track', SHEET_3X3_B6_C, 2, 1, 3, 1.6, 'Primal Hunt Mark', '#F59E0B', ['paw', 'track', 'hunt', 'mark', 'beast', 'trail', 'predator', 'speed', 'scent']),
  spellGridEntry('frost_bolt', SHEET_3X3_B6_C, 0, 2, 3, 1.6, 'Glacier Crossbow Bolt', '#60A5FA', ['bolt', 'arrow', 'crossbow', 'frost', 'ice', 'snipe', 'pierce', 'slow', 'shot']),
  spellGridEntry('infernal_seal', SHEET_3X3_B6_C, 1, 2, 3, 1.6, 'Infernal Blood Seal', '#EF4444', ['seal', 'rune', 'demon', 'hell', 'doom', 'curse', 'zone', 'burn', 'ritual']),
  spellGridEntry('mana_surge', SHEET_3X3_B6_C, 2, 2, 3, 1.6, 'Sapphire Mana Crystal', '#38BDF8', ['mana', 'crystal', 'sapphire', 'arcane', 'energy', 'restore', 'surge', 'magic', 'charge']),
  // Batch 7 — 3x3 Spell Icon Grids (27 Spells across 3 WebP sheets)
  spellGridEntry('djinn_lamp', SHEET_3X3_B7_A, 0, 0, 3, 1.0, 'Genie Mist Lamp', '#F59E0B', ['djinn', 'genie', 'lamp', 'smoke', 'wish', 'summon', 'mist', 'golden', 'cloud']),
  spellGridEntry('fate_cards', SHEET_3X3_B7_A, 1, 0, 3, 1.0, 'Arcane Fate Cards', '#FACC15', ['card', 'tarot', 'gamble', 'fate', 'luck', 'deal', 'draw', 'random', 'wild']),
  spellGridEntry('scorpion_sting', SHEET_3X3_B7_A, 2, 0, 3, 1.0, 'Venomous Stinger', '#A3E635', ['sting', 'scorpion', 'wasp', 'venom', 'poison', 'tail', 'pierce', 'toxic', 'dot']),
  spellGridEntry('astral_harp', SHEET_3X3_B7_A, 0, 1, 3, 1.0, 'Constellation Lyre', '#93C5FD', ['harp', 'lyre', 'song', 'music', 'melody', 'sleep', 'charm', 'aura', 'star']),
  spellGridEntry('lycan_bite', SHEET_3X3_B7_A, 1, 1, 3, 1.0, 'Feral Blood Bite', '#EF4444', ['bite', 'fang', 'wolf', 'werewolf', 'bleed', 'lifesteal', 'feral', 'maul', 'savage']),
  spellGridEntry('puppet_strings', SHEET_3X3_B7_A, 2, 1, 3, 1.0, 'Marionette Tether', '#F59E0B', ['puppet', 'string', 'marionette', 'control', 'taunt', 'tether', 'charm', 'mind', 'pull']),
  spellGridEntry('volt_coil', SHEET_3X3_B7_A, 0, 2, 3, 1.0, 'Abyssal Eel Surge', '#22D3EE', ['eel', 'electric', 'volt', 'coil', 'shock', 'surge', 'lightning', 'wrap', 'stun']),
  spellGridEntry('jade_shell', SHEET_3X3_B7_A, 1, 2, 3, 1.0, 'Runed Jade Shell', '#34D399', ['shell', 'turtle', 'armor', 'carapace', 'block', 'reflect', 'jade', 'water', 'guard']),
  spellGridEntry('rose_thrust', SHEET_3X3_B7_A, 2, 2, 3, 1.0, 'Crimson Rose Thrust', '#F43F5E', ['rose', 'rapier', 'thrust', 'lunge', 'duel', 'petal', 'pierce', 'crit', 'fencer']),
  spellGridEntry('moth_dust', SHEET_3X3_B7_B, 0, 0, 3, 1.0, 'Lunar Moth Dust', '#C084FC', ['moth', 'dust', 'powder', 'blind', 'sleep', 'illusion', 'violet', 'wing', 'charm']),
  spellGridEntry('aether_blast', SHEET_3X3_B7_B, 1, 0, 3, 1.0, 'Aether Blunderbuss', '#38BDF8', ['blunderbuss', 'shotgun', 'blast', 'cone', 'gun', 'knockback', 'cannon', 'scatter', 'shoot']),
  spellGridEntry('glacier_wall', SHEET_3X3_B7_B, 2, 0, 3, 1.0, 'Glacier Ice Wall', '#60A5FA', ['wall', 'ice', 'glacier', 'barrier', 'block', 'terrain', 'frost', 'freeze', 'slow']),
  spellGridEntry('solar_scarab', SHEET_3X3_B7_B, 0, 1, 3, 1.0, 'Solar Scarab Crest', '#FACC15', ['scarab', 'sun', 'beetle', 'solar', 'gold', 'burn', 'radiant', 'ward', 'desert']),
  spellGridEntry('guillotine_drop', SHEET_3X3_B7_B, 1, 1, 3, 1.0, 'Crimson Guillotine', '#EF4444', ['guillotine', 'execute', 'cull', 'chop', 'cleave', 'finisher', 'kill', 'blade', 'axe']),
  spellGridEntry('fae_spark', SHEET_3X3_B7_B, 2, 1, 3, 1.0, 'Crystal Fae Flutter', '#67E8F9', ['fae', 'fairy', 'butterfly', 'flutter', 'evasion', 'blink', 'phase', 'sparkle', 'magic']),
  spellGridEntry('cyclops_gaze', SHEET_3X3_B7_B, 0, 2, 3, 1.0, 'Brimstone Eye Beam', '#F97316', ['gaze', 'eye', 'beam', 'laser', 'magma', 'fire', 'burn', 'glare', 'petrify']),
  spellGridEntry('jade_thrust', SHEET_3X3_B7_B, 1, 2, 3, 1.0, 'Bamboo Spear Strike', '#4ADE80', ['bamboo', 'spear', 'jade', 'leaf', 'strike', 'poke', 'range', 'nature', 'pierce']),
  spellGridEntry('mirror_shatter', SHEET_3X3_B7_B, 2, 2, 3, 1.0, 'Shattered Mirror', '#CBD5E1', ['mirror', 'shatter', 'glass', 'reflect', 'illusion', 'clone', 'shard', 'break', 'rebound']),
  spellGridEntry('hex_lantern', SHEET_3X3_B7_C, 0, 0, 3, 1.0, 'Jack-o-Hex Flame', '#FB923C', ['pumpkin', 'lantern', 'hex', 'fear', 'scare', 'curse', 'flame', 'spooky', 'terror']),
  spellGridEntry('mammoth_charge', SHEET_3X3_B7_C, 1, 0, 3, 1.0, 'Tusked Stampede', '#EAB308', ['tusk', 'mammoth', 'stampede', 'charge', 'trample', 'knockback', 'gore', 'rush', 'stun']),
  spellGridEntry('scimitar_whirl', SHEET_3X3_B7_C, 2, 0, 3, 1.0, 'Whirling Scimitars', '#93C5FD', ['scimitar', 'whirl', 'spin', 'blade', 'fury', 'tornado', 'slash', 'wind', 'aoe']),
  spellGridEntry('witch_brew', SHEET_3X3_B7_C, 0, 1, 3, 1.0, 'Arcane Witch Brew', '#D946EF', ['cauldron', 'brew', 'potion', 'concoction', 'alchem', 'bubble', 'hex', 'poison', 'mix']),
  spellGridEntry('rune_portal', SHEET_3X3_B7_C, 1, 1, 3, 1.0, 'Runic Teleport Sigil', '#38BDF8', ['sigil', 'circle', 'rune', 'teleport', 'recall', 'summon', 'portal', 'zone', 'gate']),
  spellGridEntry('blood_whip', SHEET_3X3_B7_C, 2, 1, 3, 1.0, 'Crimson Thorn Lash', '#E11D48', ['whip', 'lash', 'thorn', 'vine', 'blood', 'bleed', 'snare', 'pull', 'crimson']),
  spellGridEntry('chrono_bell', SHEET_3X3_B7_C, 0, 2, 3, 1.0, 'Resonant Chrono Bell', '#FACC15', ['bell', 'chime', 'toll', 'echo', 'resonance', 'sound', 'stun', 'tempo', 'wave']),
  spellGridEntry('stealth_veil', SHEET_3X3_B7_C, 1, 2, 3, 1.0, 'Chameleon Stealth', '#34D399', ['stealth', 'invisible', 'cloak', 'hide', 'camouflage', 'chameleon', 'fade', 'ambush', 'shadow']),
  spellGridEntry('dragon_breath', SHEET_3X3_B7_C, 2, 2, 3, 1.0, 'Infernal Dragon Breath', '#F97316', ['breath', 'dragon', 'fire', 'flame', 'cone', 'roar', 'scorch', 'burn', 'drake']),
  // Batch 8 — 3x3 Spell Icon Grids (27 Spells across 3 WebP sheets)
  spellGridEntry('razor_fan', SHEET_3X3_B8_A, 0, 0, 3, 1.0, 'Crimson War-Fan Slash', '#F43F5E', ['fan', 'slash', 'wind', 'razor', 'crimson', 'slice', 'cone', 'sweep', 'blade']),
  spellGridEntry('hydra_tri_beam', SHEET_3X3_B8_A, 1, 0, 3, 1.0, 'Triple Hydra Torrent', '#2DD4BF', ['hydra', 'serpent', 'water', 'beam', 'triple', 'wave', 'stream', 'tide', 'magic']),
  spellGridEntry('monkey_staff', SHEET_3X3_B8_A, 2, 0, 3, 1.0, 'Boundless Staff Slam', '#FACC15', ['staff', 'slam', 'monkey', 'extend', 'shockwave', 'stun', 'smash', 'golden', 'strike']),
  spellGridEntry('ram_horn_bash', SHEET_3X3_B8_A, 0, 1, 3, 1.0, 'Obsidian Horn Charge', '#F97316', ['ram', 'horn', 'charge', 'bash', 'gore', 'knockback', 'obsidian', 'rush', 'stun']),
  spellGridEntry('star_sextant', SHEET_3X3_B8_A, 1, 1, 3, 1.0, 'Celestial Star Sextant', '#38BDF8', ['sextant', 'star', 'map', 'vision', 'constellation', 'navigate', 'reveal', 'astral', 'scan']),
  spellGridEntry('bone_harp', SHEET_3X3_B8_A, 2, 1, 3, 1.0, 'Soul-String Bone Harp', '#34D399', ['harp', 'bone', 'soul', 'requiem', 'song', 'necromancer', 'undead', 'fear', 'silence']),
  spellGridEntry('welding_arc', SHEET_3X3_B8_A, 0, 2, 3, 1.0, 'Plasma Welder Beam', '#22D3EE', ['plasma', 'laser', 'weld', 'beam', 'gauntlet', 'tinker', 'blind', 'burn', 'tech']),
  spellGridEntry('centipede_burrow', SHEET_3X3_B8_A, 1, 2, 3, 1.0, 'Chitin Burrow Rush', '#EF4444', ['centipede', 'burrow', 'swarm', 'insect', 'dig', 'erupt', 'ambush', 'chitin', 'stun']),
  spellGridEntry('frost_walrus_punch', SHEET_3X3_B8_A, 2, 2, 3, 1.0, 'Glacial Uppercut', '#7DD3FC', ['walrus', 'punch', 'uppercut', 'frost', 'ice', 'crit', 'launch', 'knockup', 'fist']),
  spellGridEntry('venom_blowdart', SHEET_3X3_B8_B, 0, 0, 3, 1.0, 'Toxic Blowdart Volley', '#4ADE80', ['dart', 'blowdart', 'poison', 'venom', 'volley', 'projectile', 'slow', 'toxic', 'arrow']),
  spellGridEntry('pegasus_dive', SHEET_3X3_B8_B, 1, 0, 3, 1.0, 'Radiant Sky-Dive', '#FDE047', ['pegasus', 'dive', 'wings', 'radiant', 'lance', 'swoop', 'fly', 'solar', 'charge']),
  spellGridEntry('psychic_tentacle', SHEET_3X3_B8_B, 2, 0, 3, 1.0, 'Mind-Flay Surge', '#E879F9', ['psychic', 'mind', 'flay', 'tentacle', 'void', 'stun', 'channel', 'wave', 'mental']),
  spellGridEntry('rolling_shell', SHEET_3X3_B8_B, 0, 1, 3, 1.0, 'Armored Rollout', '#F59E0B', ['roll', 'pangolin', 'shell', 'ball', 'spin', 'charge', 'knockback', 'armor', 'thunder']),
  spellGridEntry('cinder_bomb', SHEET_3X3_B8_B, 1, 1, 3, 1.0, 'Volatile Ember Bomb', '#FB923C', ['bomb', 'grenade', 'cinder', 'explode', 'fire', 'detonate', 'molten', 'mine', 'blast']),
  spellGridEntry('lunar_halberd', SHEET_3X3_B8_B, 2, 1, 3, 1.0, 'Crescent Moon Sweep', '#5EEAD4', ['halberd', 'crescent', 'moon', 'lunar', 'sweep', 'cleave', 'jade', 'blade', 'arc']),
  spellGridEntry('toxic_gulp', SHEET_3X3_B8_B, 0, 2, 3, 1.0, 'Swamp Acid Wave', '#84CC16', ['acid', 'bile', 'slime', 'swamp', 'toad', 'corrode', 'wave', 'splash', 'poison']),
  spellGridEntry('marble_aegis', SHEET_3X3_B8_B, 1, 2, 3, 1.0, 'Living Marble Aegis', '#60A5FA', ['marble', 'aegis', 'shield', 'statue', 'fortify', 'stone', 'armor', 'block', 'invulnerable']),
  spellGridEntry('bone_sickles', SHEET_3X3_B8_B, 2, 2, 3, 1.0, 'Shadow Sickle Rend', '#A855F7', ['sickle', 'rend', 'claw', 'shadow', 'tear', 'bleed', 'slash', 'bone', 'feral']),
  spellGridEntry('manta_glide', SHEET_3X3_B8_C, 0, 0, 3, 1.0, 'Storm Manta Surge', '#22D3EE', ['manta', 'glide', 'storm', 'lightning', 'dash', 'electric', 'phase', 'fly', 'surge']),
  spellGridEntry('viking_axes', SHEET_3X3_B8_C, 1, 0, 3, 1.0, 'Runic Twin-Axe Throw', '#7DD3FC', ['viking', 'axe', 'throw', 'whirl', 'frost', 'rune', 'spin', 'cleave', 'cold']),
  spellGridEntry('amber_hive', SHEET_3X3_B8_C, 2, 0, 3, 1.0, 'Gilded Hornet Swarm', '#F59E0B', ['hive', 'hornet', 'bee', 'swarm', 'honey', 'amber', 'shield', 'summon', 'sting']),
  spellGridEntry('ash_palm', SHEET_3X3_B8_C, 0, 1, 3, 1.0, 'Smoldering Ash Palm', '#F97316', ['palm', 'ash', 'cinder', 'push', 'knockback', 'smoke', 'ember', 'martial', 'force']),
  spellGridEntry('nautilus_pressure', SHEET_3X3_B8_C, 1, 1, 3, 1.0, 'Abyssal Depth Crush', '#2DD4BF', ['nautilus', 'pressure', 'depth', 'shell', 'crush', 'water', 'implode', 'sea', 'slow']),
  spellGridEntry('silver_crossbow', SHEET_3X3_B8_C, 2, 1, 3, 1.0, 'Inquisitor Silver Bolt', '#EF4444', ['crossbow', 'silver', 'bolt', 'snipe', 'crimson', 'pierce', 'hunter', 'shot', 'banish']),
  spellGridEntry('komodo_cleaver', SHEET_3X3_B8_C, 0, 2, 3, 1.0, 'Venomous Cleaver', '#4ADE80', ['cleaver', 'venom', 'acid', 'obsidian', 'chop', 'cripple', 'heavy', 'poison', 'slash']),
  spellGridEntry('sphinx_riddle', SHEET_3X3_B8_C, 1, 2, 3, 1.0, 'Prism Third-Eye Seal', '#38BDF8', ['eye', 'sphinx', 'riddle', 'prism', 'seal', 'reveal', 'true sight', 'curse', 'mystic']),
  spellGridEntry('scrap_buzzsaw', SHEET_3X3_B8_C, 2, 2, 3, 1.0, 'Whirling Scrap Buzzsaw', '#FB923C', ['buzzsaw', 'saw', 'chakram', 'shred', 'spin', 'scrap', 'cut', 'timber', 'bleed']),
  // Batch 9 — 3x3 Spell Icon Grids (27 Spells across 3 WebP sheets)
  spellGridEntry('narwhal_lance', SHEET_3X3_B9_A, 0, 0, 3, 1.0, 'Spiral Frost-Horn Impale', '#7DD3FC', ['narwhal', 'horn', 'lance', 'frost', 'ice', 'impale', 'pierce', 'skewer', 'cold']),
  spellGridEntry('oni_kanabo', SHEET_3X3_B9_A, 1, 0, 3, 1.0, 'Volcanic Kanabo Smash', '#F97316', ['kanabo', 'club', 'oni', 'smash', 'magma', 'stun', 'crush', 'slam', 'lava']),
  spellGridEntry('peacock_plume', SHEET_3X3_B9_A, 2, 0, 3, 1.0, 'Iridescent Star-Plume', '#38BDF8', ['peacock', 'plume', 'feather', 'charm', 'illusion', 'hypnotize', 'fan', 'star', 'blind']),
  spellGridEntry('vulture_scythe', SHEET_3X3_B9_A, 0, 1, 3, 1.0, 'Desert Soul-Scythe', '#EAB308', ['scythe', 'reap', 'sand', 'desert', 'bone', 'harvest', 'soul', 'slash', 'execute']),
  spellGridEntry('floodgate_shield', SHEET_3X3_B9_A, 1, 1, 3, 1.0, 'Riverstone Floodgate', '#34D399', ['floodgate', 'shield', 'wave', 'river', 'jade', 'knockback', 'block', 'water', 'guard']),
  spellGridEntry('firefly_lantern', SHEET_3X3_B9_A, 2, 1, 3, 1.0, 'Luminous Firefly Swarm', '#A3E635', ['firefly', 'lantern', 'glow', 'reveal', 'heal', 'swarm', 'light', 'fairy', 'vision']),
  spellGridEntry('steel_quills', SHEET_3X3_B9_A, 0, 2, 3, 1.0, 'Heated Quill Barrage', '#FB923C', ['quill', 'spike', 'barrage', 'porcupine', 'bristle', 'spray', 'pierce', 'fire', 'aoe']),
  spellGridEntry('eclipse_censer', SHEET_3X3_B9_A, 1, 2, 3, 1.0, 'Eclipse Incense Shroud', '#C084FC', ['eclipse', 'censer', 'smoke', 'mist', 'shroud', 'silence', 'miss', 'moon', 'violet']),
  spellGridEntry('sunken_hull', SHEET_3X3_B9_A, 2, 2, 3, 1.0, 'Sunken Fortress Hull', '#2DD4BF', ['ship', 'hull', 'fortress', 'armor', 'shell', 'sea', 'rune', 'bunker', 'reduce']),
  spellGridEntry('cheetah_blitz', SHEET_3X3_B9_B, 0, 0, 3, 1.0, 'Lightning Cheetah Blitz', '#FACC15', ['cheetah', 'blitz', 'lightning', 'dash', 'speed', 'pounce', 'haste', 'electric', 'lunge']),
  spellGridEntry('hourglass_furnace', SHEET_3X3_B9_B, 1, 0, 3, 1.0, 'Sandglass Time Vortex', '#F59E0B', ['hourglass', 'sandglass', 'time', 'rewind', 'slow', 'chrono', 'vortex', 'sand', 'stasis']),
  spellGridEntry('sanguine_siphon', SHEET_3X3_B9_B, 2, 0, 3, 1.0, 'Crimson Needle Siphon', '#EF4444', ['mosquito', 'needle', 'siphon', 'drain', 'blood', 'lifesteal', 'vampire', 'leech', 'pierce']),
  spellGridEntry('koi_ripple', SHEET_3X3_B9_B, 0, 1, 3, 1.0, 'Celestial Koi Surge', '#38BDF8', ['koi', 'fish', 'splash', 'water', 'heal', 'dispel', 'cleanse', 'ripple', 'river']),
  spellGridEntry('aurora_antlers', SHEET_3X3_B9_B, 1, 1, 3, 1.0, 'Northern Aurora Call', '#2DD4BF', ['aurora', 'antler', 'moose', 'frost', 'aura', 'buff', 'light', 'winter', 'spirit']),
  spellGridEntry('toxin_jug', SHEET_3X3_B9_B, 2, 1, 3, 1.0, 'Blighted Toxin Jug', '#4ADE80', ['jug', 'acid', 'toxin', 'poison', 'brew', 'splash', 'corrode', 'bubble', 'alchem']),
  spellGridEntry('hoplite_phalanx', SHEET_3X3_B9_B, 0, 2, 3, 1.0, 'Solar Hoplite Phalanx', '#F59E0B', ['hoplite', 'spartan', 'phalanx', 'shield', 'spear', 'solar', 'block', 'arena', 'thrust']),
  spellGridEntry('rift_leech', SHEET_3X3_B9_B, 1, 2, 3, 1.0, 'Astral Mana Leech', '#A855F7', ['leech', 'mana', 'drain', 'void', 'rift', 'burn', 'parasite', 'siphon', 'silence']),
  spellGridEntry('furnace_cleavers', SHEET_3X3_B9_B, 2, 2, 3, 1.0, 'Molten Cleaver Frenzy', '#F97316', ['cleaver', 'furnace', 'molten', 'frenzy', 'dual', 'fire', 'slash', 'berserk', 'heat']),
  spellGridEntry('dragonfly_flurry', SHEET_3X3_B9_C, 0, 0, 3, 1.0, 'Gossamer Needle Flurry', '#34D399', ['dragonfly', 'needle', 'flurry', 'dart', 'wing', 'evasion', 'swift', 'pierce', 'agile']),
  spellGridEntry('cathedral_toll', SHEET_3X3_B9_C, 1, 0, 3, 1.0, 'Cathedral Thunder-Bell', '#FACC15', ['bell', 'toll', 'sonic', 'shockwave', 'stun', 'ring', 'resonance', 'sound', 'echo']),
  spellGridEntry('sun_ribbons', SHEET_3X3_B9_C, 2, 0, 3, 1.0, 'Solar Flame Ribbons', '#FB923C', ['ribbon', 'flame', 'spiral', 'fire', 'vortex', 'solar', 'whirl', 'burn', 'dance']),
  spellGridEntry('sea_mine_flail', SHEET_3X3_B9_C, 0, 1, 3, 1.0, 'Naval Sea-Mine Blast', '#22D3EE', ['mine', 'naval', 'sea', 'explode', 'chain', 'flail', 'blast', 'knockback', 'water']),
  spellGridEntry('clockwork_scope', SHEET_3X3_B9_C, 1, 1, 3, 1.0, 'Brass Precision Scope', '#38BDF8', ['scope', 'crosshair', 'snipe', 'aim', 'target', 'lock', 'range', 'mark', 'accuracy']),
  spellGridEntry('grave_shovel', SHEET_3X3_B9_C, 2, 1, 3, 1.0, 'Runed Gravedigger Slam', '#2DD4BF', ['shovel', 'grave', 'tomb', 'bury', 'undead', 'summon', 'slam', 'ghost', 'earth']),
  spellGridEntry('seismic_gauntlets', SHEET_3X3_B9_C, 0, 2, 3, 1.0, 'Amber Seismic Quake', '#F59E0B', ['gauntlet', 'quake', 'seismic', 'ground', 'pound', 'earth', 'stun', 'fissure', 'slam']),
  spellGridEntry('nebula_chimes', SHEET_3X3_B9_C, 1, 2, 3, 1.0, 'Astral Siren Chimes', '#C084FC', ['chime', 'orb', 'nebula', 'cosmic', 'sleep', 'song', 'orbit', 'star', 'magic']),
  spellGridEntry('ice_wolverine_claws', SHEET_3X3_B9_C, 2, 2, 3, 1.0, 'Crystalline Ice Claws', '#60A5FA', ['claw', 'ice', 'frost', 'shred', 'slash', 'wolverine', 'crystal', 'slow', 'bleed']),
  // Batch 10 — 3x3 Spell Icon Grids (27 Spells across 3 WebP sheets)
  spellGridEntry('lightning_brazier', SHEET_3X3_B10_A, 0, 0, 3, 1.0, 'Storm Totem Brazier', '#38BDF8', ['brazier', 'lightning', 'storm', 'totem', 'ward', 'shock', 'electric', 'thunder', 'zone']),
  spellGridEntry('void_mantis_cross', SHEET_3X3_B10_A, 1, 0, 3, 1.0, 'Void-Scythe Cross', '#E879F9', ['scythe', 'cross', 'void', 'slash', 'magenta', 'rift', 'execute', 'cleave', 'dark']),
  spellGridEntry('winged_sun_disk', SHEET_3X3_B10_A, 2, 0, 3, 1.0, 'Winged Solar Disk', '#FACC15', ['sun', 'solar', 'disk', 'wing', 'blind', 'radiant', 'holy', 'flare', 'light']),
  spellGridEntry('frozen_spyglass', SHEET_3X3_B10_A, 0, 1, 3, 1.0, 'Arctic Spyglass Mark', '#22D3EE', ['spyglass', 'telescope', 'vision', 'reveal', 'track', 'frost', 'beam', 'scan', 'scout']),
  spellGridEntry('caldera_shell', SHEET_3X3_B10_A, 1, 1, 3, 1.0, 'Caldera Magma Shell', '#F97316', ['caldera', 'tortoise', 'shell', 'lava', 'volcano', 'armor', 'burn', 'carapace', 'fire']),
  spellGridEntry('phantom_violin', SHEET_3X3_B10_A, 2, 1, 3, 1.0, 'Spectral Violin Note', '#A855F7', ['violin', 'music', 'note', 'song', 'crescendo', 'sleep', 'charm', 'sonic', 'violet']),
  spellGridEntry('bamboo_keg', SHEET_3X3_B10_A, 0, 2, 3, 1.0, 'Runed Brew Keg', '#F59E0B', ['keg', 'barrel', 'brew', 'cinder', 'splash', 'drunk', 'slow', 'amber', 'spirit']),
  spellGridEntry('moray_jaws', SHEET_3X3_B10_A, 1, 2, 3, 1.0, 'Abyssal Moray Bite', '#4ADE80', ['moray', 'eel', 'bite', 'jaws', 'venom', 'fang', 'abyss', 'poison', 'snap']),
  spellGridEntry('plasma_jackhammer', SHEET_3X3_B10_A, 2, 2, 3, 1.0, 'Seismic Plasma Drill', '#FB923C', ['drill', 'jackhammer', 'quake', 'pierce', 'earth', 'mech', 'armor', 'shatter', 'dig']),
  spellGridEntry('starlight_chalice', SHEET_3X3_B10_B, 0, 0, 3, 1.0, 'Silver Swan Chalice', '#FDE047', ['chalice', 'cup', 'wing', 'heal', 'restore', 'blessing', 'holy', 'cleanse', 'light']),
  spellGridEntry('blood_crescents', SHEET_3X3_B10_B, 1, 0, 3, 1.0, 'Crimson Jackal Blades', '#EF4444', ['crescent', 'khopesh', 'blood', 'spin', 'blade', 'slash', 'bleed', 'whirl', 'crimson']),
  spellGridEntry('prismatic_crown', SHEET_3X3_B10_B, 2, 0, 3, 1.0, 'Crystal Slime Crown', '#67E8F9', ['crown', 'slime', 'crystal', 'encase', 'stasis', 'shield', 'prism', 'immune', 'gel']),
  spellGridEntry('molten_glass_orb', SHEET_3X3_B10_B, 0, 1, 3, 1.0, 'Molten Glass Detonate', '#F97316', ['glass', 'orb', 'molten', 'shatter', 'explode', 'fire', 'shard', 'heat', 'blast']),
  spellGridEntry('tropical_vine_whip', SHEET_3X3_B10_B, 1, 1, 3, 1.0, 'Vibrant Jungle Bloom', '#4ADE80', ['flower', 'bloom', 'jungle', 'vine', 'pollen', 'heal', 'nature', 'sprout', 'forest']),
  spellGridEntry('poison_knives', SHEET_3X3_B10_B, 2, 1, 3, 1.0, 'Venomous Fan of Knives', '#84CC16', ['knife', 'dagger', 'fan', 'poison', 'venom', 'throw', 'cone', 'toxic', 'bleed']),
  spellGridEntry('frost_antler_charge', SHEET_3X3_B10_B, 0, 2, 3, 1.0, 'Crystalline Antler Gore', '#7DD3FC', ['antler', 'elk', 'stag', 'frost', 'ice', 'charge', 'gore', 'freeze', 'winter']),
  spellGridEntry('galaxy_orb', SHEET_3X3_B10_B, 1, 2, 3, 1.0, 'Orbiting Nebula Sphere', '#818CF8', ['galaxy', 'planet', 'orbit', 'ring', 'cosmic', 'astral', 'gravity', 'star', 'space']),
  spellGridEntry('piston_gauntlet', SHEET_3X3_B10_B, 2, 2, 3, 1.0, 'Steam-Piston Smash', '#F59E0B', ['piston', 'steam', 'gauntlet', 'punch', 'knockback', 'brass', 'mech', 'bash', 'slam']),
  spellGridEntry('cobra_scepter', SHEET_3X3_B10_C, 0, 0, 3, 1.0, 'Emerald Cobra Gaze', '#4ADE80', ['cobra', 'snake', 'gaze', 'beam', 'petrify', 'emerald', 'venom', 'stare', 'serpent']),
  spellGridEntry('thunder_drum', SHEET_3X3_B10_C, 1, 0, 3, 1.0, 'Silverback Thunder-Drum', '#38BDF8', ['drum', 'thunder', 'lightning', 'aura', 'attack speed', 'buff', 'shockwave', 'beat', 'war']),
  spellGridEntry('jester_daggers', SHEET_3X3_B10_C, 2, 0, 3, 1.0, 'Harlequin Wildcard', '#C084FC', ['jester', 'joker', 'card', 'dagger', 'trick', 'chaos', 'gamble', 'orbit', 'violet']),
  spellGridEntry('pearl_trident', SHEET_3X3_B10_C, 0, 1, 3, 1.0, 'Tidal Pearl Trident', '#2DD4BF', ['trident', 'tide', 'water', 'sea', 'wave', 'pearl', 'thrust', 'ocean', 'pierce']),
  spellGridEntry('cinder_wings', SHEET_3X3_B10_C, 1, 1, 3, 1.0, 'Ashen Ember Wings', '#F97316', ['wings', 'ash', 'cinder', 'phoenix', 'fly', 'ignite', 'fire', 'ascend', 'blaze']),
  spellGridEntry('healing_moss', SHEET_3X3_B10_C, 2, 1, 3, 1.0, 'Flowering Moss Canopy', '#22C55E', ['mushroom', 'moss', 'heal', 'regen', 'forest', 'nature', 'sanctuary', 'ward', 'green']),
  spellGridEntry('spectral_fangs', SHEET_3X3_B10_C, 0, 2, 3, 1.0, 'Undead Sabertooth Fang', '#7DD3FC', ['skull', 'sabertooth', 'fang', 'undead', 'frost', 'bite', 'fear', 'ghost', 'chill']),
  spellGridEntry('ruby_prism_beam', SHEET_3X3_B10_C, 1, 2, 3, 1.0, 'Helios Ruby Prism', '#F43F5E', ['ruby', 'prism', 'rainbow', 'beam', 'refract', 'laser', 'crystal', 'light', 'pure']),
  spellGridEntry('ice_runes_circle', SHEET_3X3_B10_C, 2, 2, 3, 1.0, 'Aurora Ice-Rune Ring', '#22D3EE', ['rune', 'ice', 'frost', 'vortex', 'ring', 'freeze', 'aurora', 'cold', 'trap']),
  // Batch 11 — 6 new spell icons (3x2 sheet, 200 spells total)
  spellGridEntry('singularity_flail', SHEET_3X2_B11, 0, 0, 3, 1.0, 'Singularity Collapse', '#A855F7', ['gravity', 'singularity', 'black hole', 'pull', 'void', 'vortex', 'crush', 'dark', 'orbit'], 2),
  spellGridEntry('solar_hawk_volley', SHEET_3X2_B11, 1, 0, 3, 1.0, 'Solar Hawk Volley', '#F59E0B', ['arrow', 'volley', 'bow', 'solar', 'fire', 'sun', 'pierce', 'barrage', 'gold'], 2),
  spellGridEntry('marionette_strings', SHEET_3X2_B11, 2, 0, 3, 1.0, 'Marionette Control', '#22D3EE', ['puppet', 'marionette', 'string', 'thread', 'tether', 'control', 'taunt', 'mind', 'cyan'], 2),
  spellGridEntry('coral_tide_wall', SHEET_3X2_B11, 0, 1, 3, 1.0, 'Coral Reef Surge', '#2DD4BF', ['coral', 'reef', 'wave', 'tide', 'water', 'ocean', 'wall', 'knockback', 'surge'], 2),
  spellGridEntry('temple_bell_toll', SHEET_3X2_B11, 1, 1, 3, 1.0, 'Resonant Temple Bell', '#FACC15', ['bell', 'toll', 'sonic', 'shockwave', 'ring', 'stun', 'silence', 'aura', 'gold'], 2),
  spellGridEntry('stormglass_moth_burst', SHEET_3X2_B11, 2, 1, 3, 1.0, 'Stormglass Moth Flash', '#818CF8', ['moth', 'butterfly', 'wings', 'lightning', 'glass', 'shatter', 'blind', 'arcane', 'flash'], 2),
];

export function selectHeroPortrait(
  hero: HeroBlueprint,
  overrideId?: HeroPortraitId
): HeroPortraitEntry {
  if (overrideId) {
    const found = HERO_PORTRAIT_CATALOG.find((p) => p.id === overrideId);
    if (found) return found;
  }

  const text = `${hero.name} ${hero.title} ${hero.visuals?.artCaption ?? ''} ${hero.lore} ${hero.abilities.map((a) => a.name).join(' ')}`.toLowerCase();

  let best = HERO_PORTRAIT_CATALOG[0];
  let bestScore = -1;

  for (const entry of HERO_PORTRAIT_CATALOG) {
    let score = 0;
    if (entry.attributes.includes(hero.primaryAttribute)) score += 5;
    if (entry.attackTypes.includes(hero.attackType)) score += 3;
    if (entry.factions.includes(hero.faction)) score += 2;
    for (const role of hero.roles) {
      if (entry.roles.includes(role)) score += 1.5;
    }
    for (const kw of entry.keywords) {
      if (text.includes(kw)) score += 4;
    }

    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return best;
}

export function assignSpellTiles(
  abilities: readonly HeroAbility[],
  overrides?: Partial<Record<AbilitySlot, SpellTileId>>
): Record<AbilitySlot, SpellTileSpec> {
  const used = new Set<SpellTileId>();
  const result = {} as Record<AbilitySlot, SpellTileSpec>;

  // Apply explicit user overrides first
  for (const ability of abilities) {
    const ov = overrides?.[ability.slot];
    if (ov) {
      const tile = SPELL_TILE_CATALOG.find((t) => t.id === ov);
      if (tile) {
        result[ability.slot] = tile;
        used.add(tile.id);
      }
    }
  }

  // Score Ultimate (R) first so the signature ultimate always gets its strongest dramatic match
  const remaining = [...abilities]
    .filter((a) => !result[a.slot])
    .sort((a, b) => (a.slot === 'R' ? -1 : b.slot === 'R' ? 1 : 0));

  for (const ability of remaining) {
    const text = `${ability.name} ${ability.summary}`.toLowerCase();

    let bestTile: SpellTileSpec | null = null;
    let bestScore = -1;

    for (const tile of SPELL_TILE_CATALOG) {
      if (used.has(tile.id)) continue;

      let score = 0;
      for (const kw of tile.keywords) {
        if (text.includes(kw)) score += 3.5;
      }
      if (
        ability.slot === 'R' &&
        (tile.id === 'nova' ||
          tile.id === 'slam' ||
          tile.id === 'demon_curse' ||
          tile.id === 'time_hourglass' ||
          tile.id === 'thunderbolt' ||
          tile.id === 'void_rift' ||
          tile.id === 'dragon_wings' ||
          tile.id === 'tidal_wave' ||
          tile.id === 'phoenix_rebirth' ||
          tile.id === 'sand_vortex' ||
          tile.id === 'holy_hammer')
      ) {
        score += 1.5;
      }
      if (
        ability.type === 'Passive' &&
        (tile.id === 'shield' ||
          tile.id === 'solar_halo' ||
          tile.id === 'venom_fang' ||
          tile.id === 'eye' ||
          tile.id === 'blood_heart' ||
          tile.id === 'arcane_tome')
      ) {
        score += 1;
      }

      if (score > bestScore) {
        bestScore = score;
        bestTile = tile;
      }
    }

    const chosen = bestTile ?? SPELL_TILE_CATALOG.find((t) => !used.has(t.id)) ?? SPELL_TILE_CATALOG[0];
    used.add(chosen.id);
    result[ability.slot] = chosen;
  }

  return result;
}

export function pickNextHeroPortrait(
  hero: HeroBlueprint,
  recentIds: readonly HeroPortraitId[] = []
): HeroPortraitEntry {
  const text = `${hero.name} ${hero.title} ${hero.visuals?.artCaption ?? ''} ${hero.lore} ${hero.abilities.map((a) => a.name).join(' ')}`.toLowerCase();

  let best = HERO_PORTRAIT_CATALOG[0];
  let bestScore = -Infinity;

  for (const entry of HERO_PORTRAIT_CATALOG) {
    let score = 0;
    if (entry.attributes.includes(hero.primaryAttribute)) score += 4;
    if (entry.attackTypes.includes(hero.attackType)) score += 2.5;
    if (entry.factions.includes(hero.faction)) score += 1.5;
    for (const role of hero.roles) {
      if (entry.roles.includes(role)) score += 1;
    }

    let keywordBonus = 0;
    for (const kw of entry.keywords) {
      if (text.includes(kw)) keywordBonus += 2.5;
    }
    score += Math.min(keywordBonus, 10);

    const recentIdx = recentIds.indexOf(entry.id);
    if (recentIdx === 0) {
      score -= 100;
    } else if (recentIdx > 0 && recentIdx < 10) {
      score -= 42 - recentIdx * 3;
    } else if (recentIdx >= 10) {
      score -= 12;
    }

    score += Math.random() * 5;

    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return best;
}

export function pickNextSpellTiles(
  abilities: readonly HeroAbility[],
  recentIds: readonly SpellTileId[] = []
): Record<AbilitySlot, SpellTileSpec> {
  const used = new Set<SpellTileId>();
  const result = {} as Record<AbilitySlot, SpellTileSpec>;

  const ordered = [...abilities].sort((a, b) =>
    a.slot === 'R' ? -1 : b.slot === 'R' ? 1 : 0
  );

  for (const ability of ordered) {
    const text = `${ability.name} ${ability.summary}`.toLowerCase();

    let bestTile: SpellTileSpec | null = null;
    let bestScore = -Infinity;

    for (const tile of SPELL_TILE_CATALOG) {
      if (used.has(tile.id)) continue;

      let keywordBonus = 0;
      for (const kw of tile.keywords) {
        if (text.includes(kw)) keywordBonus += 2.5;
      }
      let score = Math.min(keywordBonus, 9);

      if (
        ability.slot === 'R' &&
        (tile.id === 'nova' ||
          tile.id === 'slam' ||
          tile.id === 'demon_curse' ||
          tile.id === 'time_hourglass' ||
          tile.id === 'thunderbolt' ||
          tile.id === 'void_rift' ||
          tile.id === 'dragon_wings' ||
          tile.id === 'tidal_wave' ||
          tile.id === 'phoenix_rebirth' ||
          tile.id === 'sand_vortex' ||
          tile.id === 'holy_hammer')
      ) {
        score += 1.5;
      }
      if (
        ability.type === 'Passive' &&
        (tile.id === 'shield' ||
          tile.id === 'solar_halo' ||
          tile.id === 'venom_fang' ||
          tile.id === 'eye' ||
          tile.id === 'blood_heart' ||
          tile.id === 'arcane_tome')
      ) {
        score += 1;
      }

      const recentIdx = recentIds.indexOf(tile.id);
      if (recentIdx >= 0 && recentIdx < 4) {
        score -= 40;
      } else if (recentIdx >= 4 && recentIdx < 12) {
        score -= 16;
      } else if (recentIdx >= 12) {
        score -= 6;
      }

      score += Math.random() * 3.5;

      if (score > bestScore) {
        bestScore = score;
        bestTile = tile;
      }
    }

    const chosen =
      bestTile ??
      SPELL_TILE_CATALOG.find((t) => !used.has(t.id)) ??
      SPELL_TILE_CATALOG[0];
    used.add(chosen.id);
    result[ability.slot] = chosen;
  }

  return result;
}
