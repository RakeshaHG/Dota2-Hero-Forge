import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Download,
  Droplets,
  Hammer,
  RotateCcw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  inferHeroVisuals,
  type AbilitySlot,
  type HeroAbility,
  type HeroBlueprint,
} from '../types/hero';
import { ATTRIBUTE_THEMES, DEFAULT_THEME, FACTION_ATMOSPHERE } from '../lib/theme';
import {
  HERO_PORTRAIT_CATALOG,
  SPELL_TILE_CATALOG,
  assignSpellTiles,
  type HeroPortraitId,
  type SpellTileId,
} from '../lib/artCatalog';
import { computeHeroStatsAtLevel } from '../lib/dotaStats';
import {
  AghanimsScepterIcon,
  AghanimsShardIcon,
  AttributeEmblem,
  ComplexityPips,
  FactionCrest,
} from './DotaEmblems';
import { AbilityIcon, ArtLightbox, HeroPortrait, SpellTileThumb } from './HeroArtwork';
import { AnimatedStatValue } from './AnimatedStatValue';
import { parseAbilitySummary, splitScalingSegments } from '../lib/abilityFormat';
import type { TalentChoiceMap } from './HeroRosterBar';

export type DossierTab = 'abilities' | 'talents' | 'lore' | 'full';

const FORGE_BACKDROP_URL = '/src/assets/images/dota_forge_backdrop_1798379435082.webp';
const LEVEL_PRESETS = [1, 15, 25, 30] as const;

function ScalingProse({ text }: { text: string }) {
  const segments = splitScalingSegments(text);
  return (
    <>
      {segments.map((seg, idx) =>
        seg.isScaling ? (
          <span key={idx} className="font-mono-tabular font-medium text-[#F8FAFC]">
            {seg.text}
          </span>
        ) : (
          <span key={idx}>{seg.text}</span>
        )
      )}
    </>
  );
}

function FormattedAbilityDescription({ summary }: { summary: string }) {
  const parsed = parseAbilitySummary(summary);
  return (
    <div className="mt-3 max-w-[66ch]">
      <p className="text-[14.5px] text-[#E6EDF7] leading-[1.72]">
        <ScalingProse text={parsed.lead} />
      </p>

      {parsed.details.length > 0 && (
        <div className="mt-2 space-y-1.5">
          {parsed.details.map((sentence, idx) => (
            <p key={idx} className="text-[13.5px] text-[#AEBDD2] leading-[1.68]">
              <ScalingProse text={sentence} />
            </p>
          ))}
        </div>
      )}

      {parsed.rules.length > 0 && (
        <div className="mt-3 pt-2.5 border-t border-[#1B2433] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          {parsed.rules.map((rule, idx) => (
            <span key={rule.label} className="inline-flex items-baseline gap-1.5">
              <span className="text-[#7C8DA5]">{rule.label}:</span>
              <span className="font-medium text-[#CBD5E1]">{rule.value}</span>
              {idx < parsed.rules.length - 1 && (
                <span className="text-[#334155] ml-2.5" aria-hidden="true">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

interface HeroDossierProps {
  hero: HeroBlueprint | null;
  forgeSequence: number;
  activeTab: DossierTab;
  portraitOverride?: HeroPortraitId;
  spellTileOverrides?: Partial<Record<AbilitySlot, SpellTileId>>;
  selectedTalents: TalentChoiceMap;
  isLoading: boolean;
  wasRepaired: boolean;
  copiedMarkdown: boolean;
  onTabChange: (tab: DossierTab) => void;
  onSelectPortrait: (id: HeroPortraitId) => void;
  onSelectSpellTile: (slot: AbilitySlot, id: SpellTileId) => void;
  onSelectTalent: (level: 10 | 15 | 20 | 25, side: 'left' | 'right') => void;
  onResetTalents: () => void;
  onShuffleArtwork: () => void;
  onCopyMarkdown: () => void;
  onDownloadJson: () => void;
  onForge: () => void;
}

function HeroDossierSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Forging hero blueprint"
      className="bg-[#111620] border border-[#222B3B] rounded-lg overflow-hidden animate-pulse"
    >
      <div className="p-6 sm:p-8 border-b border-[#222B3B] bg-[#141B27] flex flex-col md:flex-row gap-7">
        <div className="w-48 sm:w-56 aspect-[3/4] rounded-md bg-[#1D2637] shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="h-3.5 w-64 bg-[#222C3E] rounded" />
          <div className="mt-4 h-10 w-80 bg-[#273347] rounded" />
          <div className="mt-2.5 h-4 w-56 bg-[#1E2738] rounded" />
          <div className="mt-5 h-12 w-full max-w-xl bg-[#1A2232] rounded" />
          <div className="mt-6 flex gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="w-14 h-14 rounded-md bg-[#1E2738]" />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 border-b border-[#222B3B]">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="p-5 border-b xl:border-b-0 border-r border-[#1E2635] last:border-r-0"
          >
            <div className="h-3.5 w-14 bg-[#1E2738] rounded" />
            <div className="mt-3 h-6 w-24 bg-[#273347] rounded" />
          </div>
        ))}
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <div className="p-5 rounded-md border border-[#222B3B] bg-[#0D121B]">
          <div className="h-3.5 w-32 bg-[#222C3E] rounded" />
          <div className="mt-3 h-4 w-full bg-[#1C2434] rounded" />
          <div className="mt-2 h-4 w-4/5 bg-[#1C2434] rounded" />
        </div>

        <div className="divide-y divide-[#1E2635] border-t border-b border-[#1E2635]">
          {['Q', 'W', 'E', 'R'].map((slot) => (
            <div key={slot} className="py-5 flex gap-4">
              <div className="w-16 h-16 rounded-md bg-[#1E2738] shrink-0" />
              <div className="flex-1 space-y-2.5">
                <div className="h-4 w-48 bg-[#273347] rounded" />
                <div className="h-3.5 w-full bg-[#1C2434] rounded" />
                <div className="h-3.5 w-3/4 bg-[#1C2434] rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EmptyDossier({
  onForge,
  backdropError,
  onBackdropError,
}: {
  onForge: () => void;
  backdropError: boolean;
  onBackdropError: () => void;
}) {
  return (
    <section
      id="dossier"
      className="bg-[#111620] border border-[#222B3B] rounded-lg overflow-hidden"
    >
      <div className="relative min-h-[340px] flex flex-col justify-end p-6 sm:p-10 bg-[#0F141E]">
        {!backdropError ? (
          <img
            src={FORGE_BACKDROP_URL}
            alt="Ancient basalt hero forge hall"
            referrerPolicy="no-referrer"
            onError={onBackdropError}
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#1A2130] via-[#111620] to-[#0B0E14]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111620] via-[#111620]/70 to-[#111620]/25" />

        <div className="relative z-10 max-w-xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] leading-tight [text-wrap:balance]">
            Forge a Custom Dota 2 Hero
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
            Pick a preset or type a concept to generate a complete Patch 7.41+ hero with artwork, live Lv 1–30 stats, and talents.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={onForge}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold transition-colors whitespace-nowrap ${DEFAULT_THEME.buttonBg} ${DEFAULT_THEME.buttonHover} ${DEFAULT_THEME.buttonText} focus-visible:outline-none focus-visible:ring-2 ${DEFAULT_THEME.ringFocus}`}
            >
              <Hammer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Forge Sample Hero</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 sm:px-10 py-4 border-t border-[#1E2635] bg-[#0D121B] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8091A8]">
        <span>{HERO_PORTRAIT_CATALOG.length} Hero Portraits</span>
        <span className="text-[#334155]" aria-hidden="true">·</span>
        <span>{SPELL_TILE_CATALOG.length} Spell Icons</span>
        <span className="text-[#334155]" aria-hidden="true">·</span>
        <span>Live Lv 1–30 Stats</span>
        <span className="text-[#334155]" aria-hidden="true">·</span>
        <span>Markdown &amp; JSON Export</span>
      </div>
    </section>
  );
}

export function HeroDossier({
  hero,
  forgeSequence,
  activeTab,
  portraitOverride,
  spellTileOverrides,
  selectedTalents,
  isLoading,
  wasRepaired,
  copiedMarkdown,
  onTabChange,
  onSelectPortrait,
  onSelectSpellTile,
  onSelectTalent,
  onResetTalents,
  onShuffleArtwork,
  onCopyMarkdown,
  onDownloadJson,
  onForge,
}: HeroDossierProps) {
  const [backdropError, setBackdropError] = useState(false);
  const [lightboxTarget, setLightboxTarget] = useState<'portrait' | HeroAbility | null>(null);
  const [previewLevel, setPreviewLevel] = useState<number>(1);
  const [focusedSlot, setFocusedSlot] = useState<AbilitySlot | null>(null);

  // Reset level scrubber back to Lv 1 cleanly when a brand-new hero is forged
  useEffect(() => {
    setPreviewLevel(1);
    setFocusedSlot(null);
  }, [forgeSequence, hero?.name]);

  if (isLoading) {
    return <HeroDossierSkeleton />;
  }

  if (!hero) {
    return (
      <EmptyDossier
        onForge={onForge}
        backdropError={backdropError}
        onBackdropError={() => setBackdropError(true)}
      />
    );
  }

  const theme = ATTRIBUTE_THEMES[hero.primaryAttribute] ?? DEFAULT_THEME;
  const factionAtmosphere = FACTION_ATMOSPHERE[hero.faction] ?? FACTION_ATMOSPHERE.Neutral;
  const visuals = hero.visuals ?? inferHeroVisuals(hero);
  const spellTiles = assignSpellTiles(hero.abilities, spellTileOverrides);
  const computedStats = computeHeroStatsAtLevel(hero, previewLevel);
  const hasTalentSelection = Object.keys(selectedTalents).length > 0;
  const factionColorClass =
    hero.faction === 'Radiant'
      ? 'text-[#6EE7B7]'
      : hero.faction === 'Dire'
      ? 'text-[#FCA5A5]'
      : 'text-[#CBD5E1]';

  const handleJumpToSpell = (slot: AbilitySlot) => {
    setFocusedSlot(slot);
    if (activeTab !== 'abilities' && activeTab !== 'full') {
      onTabChange('abilities');
    }
    window.setTimeout(() => {
      const el = document.getElementById(`ability-row-${slot}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  const statCells: Array<{
    key: string;
    label: string;
    primaryValue: string;
    subValue?: string;
    isIlluminated?: boolean;
    attribute?: 'Strength' | 'Agility' | 'Intelligence';
  }> = [
    {
      key: 'str',
      label: 'Strength',
      primaryValue: previewLevel === 1 ? hero.baseStats.str : String(computedStats.str),
      subValue: previewLevel === 1 ? undefined : `+${computedStats.strGain}/lvl`,
      attribute: 'Strength',
      isIlluminated:
        hero.primaryAttribute === 'Strength' || hero.primaryAttribute === 'Universal',
    },
    {
      key: 'agi',
      label: 'Agility',
      primaryValue: previewLevel === 1 ? hero.baseStats.agi : String(computedStats.agi),
      subValue: previewLevel === 1 ? undefined : `+${computedStats.agiGain}/lvl`,
      attribute: 'Agility',
      isIlluminated:
        hero.primaryAttribute === 'Agility' || hero.primaryAttribute === 'Universal',
    },
    {
      key: 'int',
      label: 'Intelligence',
      primaryValue: previewLevel === 1 ? hero.baseStats.int : String(computedStats.int),
      subValue: previewLevel === 1 ? undefined : `+${computedStats.intGain}/lvl`,
      attribute: 'Intelligence',
      isIlluminated:
        hero.primaryAttribute === 'Intelligence' || hero.primaryAttribute === 'Universal',
    },
    {
      key: 'atk',
      label: 'Attack Damage',
      primaryValue: `${computedStats.attackMin}–${computedStats.attackMax}`,
      subValue: `${hero.baseStats.attackRange} ${hero.attackType.toLowerCase()}`,
    },
    {
      key: 'armor',
      label: 'Armor',
      primaryValue: String(computedStats.armor),
      subValue: previewLevel === 1 ? 'base' : `lv ${previewLevel}`,
    },
    {
      key: 'ms',
      label: 'Move Speed',
      primaryValue: String(computedStats.moveSpeed),
      subValue: 'ms',
    },
  ];

  const tabs: Array<{ id: DossierTab; label: string }> = [
    { id: 'abilities', label: 'Abilities & Innate' },
    { id: 'talents', label: "Talents & Aghanim's" },
    { id: 'lore', label: 'Lore & Voices' },
    { id: 'full', label: 'Full Sheet' },
  ];

  const showAbilities = activeTab === 'abilities' || activeTab === 'full';
  const showTalents = activeTab === 'talents' || activeTab === 'full';
  const showLore = activeTab === 'lore' || activeTab === 'full';

  return (
    <>
      <article
        id="dossier"
        className="bg-[#111620] border border-[#222B3B] rounded-lg overflow-hidden"
      >
        {/* Top attribute hairline accent */}
        <div className={`h-0.5 w-full ${theme.accentRule}`} aria-hidden="true" />

        {/* 1. Cinematic Dota 2 Hero Stage */}
        <header className="relative p-6 sm:p-8 border-b border-[#222B3B] bg-[#101622] overflow-hidden">
          {!backdropError ? (
            <img
              src={FORGE_BACKDROP_URL}
              alt="Ancient basalt forge hall backdrop"
              referrerPolicy="no-referrer"
              onError={() => setBackdropError(true)}
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#192233] via-[#121824] to-[#0D1119]" />
          )}

          {/* Attribute spotlight behind portrait + subtle faction wash in upper right */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle at 88% 12%, ${factionAtmosphere.stageAccentGlow} 0%, transparent 48%), radial-gradient(circle at 18% 45%, ${theme.glowRgba} 0%, rgba(17, 22, 32, 0.72) 52%, #111620 100%)`,
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111620] via-[#111620]/60 to-transparent"
            aria-hidden="true"
          />

          {/* Dedicated Top Meta & Utility Strip: Faction prominently at top-left, compact actions at top-right */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#222B3B]/75">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
              <span className={`inline-flex items-center gap-1.5 font-semibold text-[13px] ${factionColorClass}`}>
                <FactionCrest faction={hero.faction} className="w-4 h-4 shrink-0" />
                <span>{hero.faction}</span>
              </span>
              <span className="text-[#475569]" aria-hidden="true">·</span>
              <span className={`inline-flex items-center gap-1.5 font-semibold ${theme.accentText}`}>
                <AttributeEmblem attribute={hero.primaryAttribute} className="w-4 h-4 shrink-0" />
                <span>{hero.primaryAttribute}</span>
              </span>
              <span className="text-[#475569]" aria-hidden="true">·</span>
              <span className="font-medium text-[#E2E8F0]">{hero.attackType}</span>
              <span className="text-[#475569]" aria-hidden="true">·</span>
              <ComplexityPips level={hero.complexity} accentClass={theme.accentText} />
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onShuffleArtwork}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2C374C] bg-[#141C2A]/90 text-xs font-medium text-[#CBD5E1] hover:bg-[#1E293D] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${theme.ringFocus}`}
                title="Cycle to a fresh portrait and 4 spell icons from the art library"
              >
                <Shuffle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Shuffle Art</span>
              </button>

              <button
                type="button"
                onClick={onCopyMarkdown}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2C374C] bg-[#141C2A]/90 text-xs font-medium text-[#CBD5E1] hover:bg-[#1E293D] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${theme.ringFocus}`}
                title="Copy clean Markdown blueprint"
              >
                {copiedMarkdown ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" aria-hidden="true" />
                    <span>Copied MD</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Markdown</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onDownloadJson}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2C374C] bg-[#141C2A]/90 text-xs font-medium text-[#CBD5E1] hover:bg-[#1E293D] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${theme.ringFocus}`}
                title="Download raw JSON blueprint"
              >
                <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>JSON</span>
              </button>
            </div>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row gap-7 items-start">
            {/* Enlarged Hero Spotlight Portrait */}
            <div className="w-48 sm:w-56 shrink-0 mx-auto md:mx-0">
              <HeroPortrait
                hero={hero}
                portraitOverride={portraitOverride}
                onInspect={() => setLightboxTarget('portrait')}
              />
            </div>

            {/* Hero Identity + Visual Spell Bar */}
            <div className="flex-1 min-w-0 w-full">
              <h1 className="font-display text-3xl sm:text-[42px] font-bold text-[#F8FAFC] tracking-wide leading-[1.12] [text-wrap:balance]">
                {hero.name}
              </h1>
              <p className={`mt-1.5 text-base font-medium ${theme.accentText}`}>
                {hero.title}
              </p>

              {/* Visual Concept Caption */}
              <p className="mt-3.5 text-sm text-[#CBD5E1] leading-relaxed max-w-2xl">
                {visuals.artCaption}
              </p>

              {/* Unboxed Roles Row */}
              <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#94A3B8]">
                <span className="font-semibold text-[#CBD5E1]">Roles:</span>
                {hero.roles.map((role, idx) => (
                  <span key={role} className="inline-flex items-center gap-2">
                    <span className="text-[#E2E8F0]">{role}</span>
                    {idx < hero.roles.length - 1 && (
                      <span className="text-[#475569]" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
                {wasRepaired && (
                  <>
                    <span className="text-[#475569]" aria-hidden="true">·</span>
                    <span className="text-[#94A3B8]">Schema auto-repaired</span>
                  </>
                )}
              </div>

              {/* Painted Q / W / E / R Spell Icon Stage Strip */}
              <div className="mt-5 pt-4 border-t border-[#222B3B]/80">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {hero.abilities.map((ability) => {
                    const tile = spellTiles[ability.slot];
                    const isUlt = ability.slot === 'R';
                    const isFocused = focusedSlot === ability.slot;
                    return (
                      <button
                        key={`stage-${ability.slot}`}
                        type="button"
                        onClick={() => handleJumpToSpell(ability.slot)}
                        className={`group flex items-center gap-2.5 p-2 rounded-md border text-left transition-all focus-visible:outline-none focus-visible:ring-2 ${theme.ringFocus} ${
                          isFocused
                            ? `${theme.accentBorder} bg-[#182234]`
                            : isUlt
                            ? 'border-[#D99B38]/40 bg-[#141B29]/90 hover:border-[#D99B38]/80 hover:bg-[#192235]'
                            : 'border-[#232E42] bg-[#121825]/85 hover:border-[#3A4A66] hover:bg-[#172031]'
                        }`}
                        title={`Jump to ${ability.slot}: ${ability.name}`}
                      >
                        <div
                          className={`relative w-11 h-11 rounded overflow-hidden border shrink-0 bg-[#0B0E14] ${
                            isUlt ? 'border-[#D99B38]/80' : 'border-[#334155]'
                          }`}
                        >
                          <SpellTileThumb
                            tile={tile}
                            alt={ability.name}
                            className="w-full h-full transition-transform duration-200 group-hover:scale-105"
                          />
                          <span
                            className={`absolute top-0.5 left-0.5 px-1 py-[1px] rounded-[2px] font-mono-tabular text-[9px] font-bold leading-none ${
                              isUlt
                                ? 'bg-[#0B0E14]/92 text-[#FDE047]'
                                : 'bg-[#0B0E14]/88 text-[#F1F5F9]'
                            }`}
                          >
                            {ability.slot}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#F1F5F9] truncate group-hover:text-white">
                            {ability.name}
                          </p>
                          <p className="text-[11px] text-[#7C8DA5] truncate mt-0.5">
                            {isUlt ? 'Ultimate' : ability.type}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* 2. Live Level 1–30 Stats & Combat Vitals Strip */}
        <section id="stats" aria-label="Base and scaled hero stats" className="border-b border-[#222B3B] bg-[#0D121B]">
          {/* Level Scrubber Control Row */}
          <div className="px-5 py-3 border-b border-[#1A2231] flex flex-wrap items-center justify-between gap-3 bg-[#0B1018]">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[#CBD5E1] whitespace-nowrap">
                Hero Level
              </span>
              <span
                className={`font-mono-tabular text-sm font-bold min-w-[3.25rem] ${theme.accentText}`}
              >
                Lv {previewLevel}
              </span>
              <input
                type="range"
                min={1}
                max={30}
                value={previewLevel}
                onChange={(e) => setPreviewLevel(Number(e.target.value))}
                aria-label="Preview hero stats at level 1 to 30"
                className="w-32 sm:w-48 h-1.5 rounded-lg appearance-none bg-[#1E293B] accent-[#D99B38] cursor-pointer"
              />
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Quick level presets">
              {LEVEL_PRESETS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setPreviewLevel(lvl)}
                  className={`px-2.5 py-1 rounded text-xs font-mono-tabular font-medium transition-colors whitespace-nowrap ${
                    previewLevel === lvl
                      ? `${theme.accentBgSubtle} border ${theme.accentBorder} text-white`
                      : 'border border-transparent text-[#8091A8] hover:text-[#E2E8F0] hover:bg-[#151D2B]'
                  }`}
                >
                  Lv {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* 6-Column Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 border-b border-[#1A2231]">
            {statCells.map((cell, index) => (
              <div
                key={cell.key}
                title={
                  cell.isIlluminated
                    ? hero.primaryAttribute === 'Universal'
                      ? `${cell.label} (Universal primary scaling)`
                      : `${cell.label} (Primary attribute)`
                    : cell.label
                }
                className={`relative overflow-hidden min-w-0 px-5 py-4 border-b xl:border-b-0 border-r border-[#1E2635] last:border-r-0 transition-colors ${
                  cell.isIlluminated ? theme.primaryStatCell : ''
                }`}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  {cell.attribute && (
                    <AttributeEmblem attribute={cell.attribute} className="w-4 h-4 shrink-0" />
                  )}
                  <span
                    className={`text-[13px] truncate ${
                      cell.isIlluminated
                        ? `font-semibold ${theme.accentText}`
                        : 'font-medium text-[#94A3B8]'
                    }`}
                  >
                    {cell.label}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-1.5 min-w-0">
                  <span
                    className={`font-mono-tabular text-lg sm:text-[19px] font-bold tracking-tight whitespace-nowrap ${
                      cell.isIlluminated ? 'text-white' : 'text-[#F8FAFC]'
                    }`}
                  >
                    {previewLevel === 1 ? (
                      <AnimatedStatValue
                        value={cell.primaryValue}
                        animateKey={forgeSequence}
                        delayMs={index * 90}
                      />
                    ) : (
                      cell.primaryValue
                    )}
                  </span>
                  {cell.subValue && (
                    <span className="text-xs text-[#6E8099] font-mono truncate">
                      {cell.subValue}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Dota 2 Health & Mana Vitals Bar */}
          <div className="px-5 py-3 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#0C1119]">
            <div className="relative overflow-hidden rounded bg-[#11241A] border border-[#1E4A33] px-3.5 py-2 flex items-center justify-between gap-2">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#1E8E4E]/45 to-[#22C55E]/25 transition-all duration-200"
                style={{ width: `${Math.min(100, Math.round((computedStats.health / 3400) * 100))}%` }}
                aria-hidden="true"
              />
              <span className="relative z-10 text-xs font-semibold text-[#A7F3D0]">
                Health
              </span>
              <div className="relative z-10 flex items-baseline gap-2 font-mono-tabular">
                <span className="text-sm font-bold text-white">
                  {computedStats.health.toLocaleString()}
                </span>
                <span className="text-xs text-[#6EE7B7]">
                  +{computedStats.healthRegen}/s
                </span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded bg-[#101D33] border border-[#1E3B6B] px-3.5 py-2 flex items-center justify-between gap-2">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#1D63B8]/50 to-[#38BDF8]/25 transition-all duration-200"
                style={{ width: `${Math.min(100, Math.round((computedStats.mana / 2200) * 100))}%` }}
                aria-hidden="true"
              />
              <span className="relative z-10 text-xs font-semibold text-[#BAE6FD]">
                Mana
              </span>
              <div className="relative z-10 flex items-baseline gap-2 font-mono-tabular">
                <span className="text-sm font-bold text-white">
                  {computedStats.mana.toLocaleString()}
                </span>
                <span className="text-xs text-[#7DD3FC]">
                  +{computedStats.manaRegen}/s
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Dota 2 Hero Dossier Tab Bar */}
        <div
          id="dossier-tabs"
          role="tablist"
          aria-label="Hero dossier sections"
          className="px-6 sm:px-8 pt-4 border-b border-[#1E2635] bg-[#0F141E] flex items-center gap-1 overflow-x-auto"
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onTabChange(tab.id)}
                className={`relative px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${theme.ringFocus} ${
                  isSelected
                    ? 'text-[#F8FAFC]'
                    : 'text-[#8091A8] hover:text-[#CBD5E1]'
                }`}
              >
                <span>{tab.label}</span>
                {isSelected && (
                  <span
                    className={`absolute inset-x-0 bottom-0 h-0.5 ${theme.accentRule}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 4. Tab Content Body */}
        <div className="p-6 sm:p-8 space-y-9">
          {/* Abilities & Innate */}
          {showAbilities && (
            <section id="abilities" aria-label="Hero innate and abilities" className="space-y-7">
              {/* Innate Ability Callout */}
              <div className={`rounded-md border ${theme.accentBorder} ${theme.accentBgSubtle} p-5`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className={`w-4 h-4 shrink-0 ${theme.accentText}`} aria-hidden="true" />
                    <span className={`text-xs font-semibold ${theme.accentText}`}>
                      Innate Ability
                    </span>
                  </div>
                  <span className="text-xs text-[#94A3B8]">
                    Patch 7.41+ · Hero-level / constant passive
                  </span>
                </div>
                <h2 className="mt-2 font-display text-lg font-semibold text-[#F8FAFC]">
                  {hero.innate.name}
                </h2>
                <FormattedAbilityDescription summary={hero.innate.summary} />
              </div>

              {/* Q / W / E / R Abilities */}
              <div>
                <div className="flex items-baseline justify-between mb-4">
                  <h2 className="font-display text-lg font-semibold text-[#F1F5F9] tracking-wide">
                    Abilities
                  </h2>
                  <span className="text-xs text-[#8091A8]">
                    Click any spell icon to inspect or swap artwork
                  </span>
                </div>

                <div className="divide-y divide-[#1B2333] border-t border-b border-[#222B3B]">
                  {hero.abilities.map((ability) => {
                    const isUltimate = ability.slot === 'R';
                    const isFocused = focusedSlot === ability.slot;
                    return (
                      <div
                        id={`ability-row-${ability.slot}`}
                        key={ability.slot}
                        className={`py-6 first:pt-6 last:pb-6 flex flex-col sm:flex-row gap-5 transition-colors ${
                          isUltimate
                            ? 'bg-gradient-to-r from-[#151D2C]/90 via-[#121825]/60 to-transparent -mx-4 px-4 rounded-md sm:mx-0 sm:px-4'
                            : isFocused
                            ? 'bg-[#151D2C]/55 -mx-4 px-4 rounded-md sm:mx-0 sm:px-4'
                            : ''
                        }`}
                      >
                        <div className="flex items-center gap-3.5 sm:block shrink-0 pt-0.5">
                          <AbilityIcon
                            ability={ability}
                            tile={spellTiles[ability.slot]}
                            onInspect={() => setLightboxTarget(ability)}
                          />
                          <div className="sm:hidden min-w-0">
                            <h3 className="font-semibold text-base text-[#F8FAFC]">
                              {ability.name}
                            </h3>
                            <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                              <span>{ability.type}</span>
                              {isUltimate && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className={theme.accentText}>Ultimate</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                            <div className="hidden sm:flex items-baseline gap-2.5 min-w-0">
                              <h3 className="font-semibold text-[17px] text-[#F8FAFC] tracking-tight">
                                {ability.name}
                              </h3>
                              <span className="text-[#475569]" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-xs font-medium text-[#94A3B8]">
                                {ability.type}
                              </span>
                              {isUltimate && (
                                <>
                                  <span className="text-[#475569]" aria-hidden="true">
                                    ·
                                  </span>
                                  <span className={`text-xs font-semibold ${theme.accentText}`}>
                                    Ultimate
                                  </span>
                                </>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono-tabular shrink-0">
                              <span
                                className="inline-flex items-center gap-1.5 text-[#CBD5E1]"
                                title="Cooldown"
                              >
                                <Clock className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" aria-hidden="true" />
                                <span className="text-[#8091A8] font-sans">CD</span>
                                <span>{ability.cooldown}</span>
                              </span>
                              <span
                                className="inline-flex items-center gap-1.5 text-[#93C5FD]"
                                title="Mana Cost"
                              >
                                <Droplets className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
                                <span className="text-[#8091A8] font-sans">Mana</span>
                                <span>{ability.manaCost}</span>
                              </span>
                            </div>
                          </div>

                          <FormattedAbilityDescription summary={ability.summary} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* Interactive Talent Tree + Aghanim's Shard & Scepter */}
          {showTalents && (
            <section id="talents" aria-label="Talent Tree and Aghanim's Upgrades" className="space-y-8">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#F1F5F9] tracking-wide">
                      Talent Tree
                    </h2>
                    <p className="text-xs text-[#8091A8] mt-0.5">
                      Click a Left or Right branch at each tier to plan your build
                      {previewLevel >= 27 ? ' · At Lv 27–30 in Dota 2, opposite talents also unlock' : ''}
                    </p>
                  </div>
                  {hasTalentSelection && (
                    <button
                      type="button"
                      onClick={onResetTalents}
                      className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      <span>Reset choices</span>
                    </button>
                  )}
                </div>

                <div className="rounded-md border border-[#222B3B] bg-[#0D121B] divide-y divide-[#1B2333] overflow-hidden">
                  {[...hero.talents]
                    .sort((a, b) => b.level - a.level)
                    .map((tier) => {
                      const picked = selectedTalents[tier.level];
                      const unlockedAll = previewLevel >= 27;
                      const leftActive = picked === 'left' || unlockedAll;
                      const rightActive = picked === 'right' || unlockedAll;

                      return (
                        <div
                          key={tier.level}
                          className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-stretch gap-2 sm:gap-3 p-3"
                        >
                          <button
                            type="button"
                            onClick={() => onSelectTalent(tier.level, 'left')}
                            aria-pressed={picked === 'left'}
                            className={`px-3.5 py-2.5 rounded-md border text-sm sm:text-right leading-snug transition-all flex items-center justify-between sm:justify-end gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C55A] ${
                              leftActive
                                ? 'border-[#D99B38]/80 bg-gradient-to-l from-[#D99B38]/20 to-[#D99B38]/5 text-[#FEF3C7] font-medium'
                                : picked === 'right'
                                ? 'border-transparent bg-transparent text-[#64748B] hover:text-[#CBD5E1] hover:bg-[#141C2A]'
                                : 'border-[#1E2738] bg-[#111826] text-[#E2E8F0] hover:border-[#3A4A66] hover:bg-[#161F31]'
                            }`}
                          >
                            {leftActive && (
                              <Check className="w-3.5 h-3.5 text-[#F5C55A] shrink-0" aria-hidden="true" />
                            )}
                            <span>{tier.left}</span>
                          </button>

                          <div className="flex items-center justify-center shrink-0">
                            <span
                              className={`inline-flex items-center justify-center w-10 h-8 rounded border font-mono-tabular text-xs font-bold transition-colors ${
                                picked || unlockedAll || tier.level === 25
                                  ? 'bg-[#D99B38]/20 border-[#D99B38]/70 text-[#F5C55A]'
                                  : 'bg-[#141B27] border-[#293448] text-[#CBD5E1]'
                              }`}
                            >
                              {tier.level}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectTalent(tier.level, 'right')}
                            aria-pressed={picked === 'right'}
                            className={`px-3.5 py-2.5 rounded-md border text-sm sm:text-left leading-snug transition-all flex items-center justify-between sm:justify-start gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C55A] ${
                              rightActive
                                ? 'border-[#D99B38]/80 bg-gradient-to-r from-[#D99B38]/20 to-[#D99B38]/5 text-[#FEF3C7] font-medium'
                                : picked === 'left'
                                ? 'border-transparent bg-transparent text-[#64748B] hover:text-[#CBD5E1] hover:bg-[#141C2A]'
                                : 'border-[#1E2738] bg-[#111826] text-[#E2E8F0] hover:border-[#3A4A66] hover:bg-[#161F31]'
                            }`}
                          >
                            <span>{tier.right}</span>
                            {rightActive && (
                              <Check className="w-3.5 h-3.5 text-[#F5C55A] shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Aghanim's Shard & Scepter */}
              <div>
                <h2 className="font-display text-lg font-semibold text-[#F1F5F9] tracking-wide mb-3">
                  Aghanim&apos;s Upgrades
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-md border border-[#24324A] bg-[#0D131F] p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <AghanimsShardIcon className="w-5 h-5 shrink-0" />
                        <h3 className="font-semibold text-sm text-[#DBEAFE]">
                          Aghanim&apos;s Shard
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs text-[#60A5FA]">1,400g</span>
                    </div>
                    <FormattedAbilityDescription summary={hero.aghanims.shard} />
                  </div>

                  <div className="rounded-md border border-[#24324A] bg-[#0D131F] p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <AghanimsScepterIcon className="w-5 h-5 shrink-0" />
                        <h3 className="font-semibold text-sm text-[#DBEAFE]">
                          Aghanim&apos;s Scepter
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs text-[#60A5FA]">4,200g</span>
                    </div>
                    <FormattedAbilityDescription summary={hero.aghanims.scepter} />
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Lore & Voice Lines */}
          {showLore && (
            <section
              id="lore"
              aria-label="Lore and voice lines"
              className={`${activeTab === 'full' ? 'pt-6 border-t border-[#1E2635]' : ''} grid grid-cols-1 xl:grid-cols-[1.2fr_1fr] gap-8`}
            >
              <div>
                <h2 className="font-display text-lg font-semibold text-[#F1F5F9] tracking-wide">
                  Lore
                </h2>
                <p className="mt-3 text-[15px] text-[#CBD5E1] leading-[1.75] max-w-[68ch] whitespace-pre-line">
                  {hero.lore}
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-[#F1F5F9] tracking-wide">
                  Voice Lines
                </h2>
                <ol className="mt-3 divide-y divide-[#1E2635] border-t border-b border-[#1E2635]">
                  {hero.voiceLines.map((line, index) => (
                    <li key={index} className="py-3.5 flex items-baseline gap-3">
                      <span className={`font-mono-tabular text-xs shrink-0 ${theme.accentText}`}>
                        0{index + 1}
                      </span>
                      <blockquote className="text-sm italic text-[#E2E8F0] leading-relaxed">
                        &ldquo;{line}&rdquo;
                      </blockquote>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )}
        </div>
      </article>

      {lightboxTarget && (
        <ArtLightbox
          hero={hero}
          activeTarget={lightboxTarget}
          portraitOverride={portraitOverride}
          spellTiles={spellTiles}
          onSelectPortrait={onSelectPortrait}
          onSelectSpellTile={onSelectSpellTile}
          onClose={() => setLightboxTarget(null)}
        />
      )}
    </>
  );
}
