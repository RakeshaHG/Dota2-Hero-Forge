import { PanelLeftClose, PanelLeftOpen, Plus, Trash2 } from 'lucide-react';
import type { AbilitySlot, HeroBlueprint } from '../types/hero';
import {
  selectHeroPortrait,
  type HeroPortraitId,
  type SpellTileId,
} from '../lib/artCatalog';
import { ATTRIBUTE_THEMES, DEFAULT_THEME } from '../lib/theme';
import { HeroPortraitMedia } from './HeroArtwork';

export type TalentChoiceMap = Partial<Record<10 | 15 | 20 | 25, 'left' | 'right'>>;

export interface SavedHeroEntry {
  id: string;
  savedAt: number;
  hero: HeroBlueprint;
  concept: string;
  avoidNotes: string;
  portraitOverride?: HeroPortraitId;
  spellTileOverrides?: Partial<Record<AbilitySlot, SpellTileId>>;
  selectedTalents?: TalentChoiceMap;
}

interface HeroRosterBarProps {
  roster: SavedHeroEntry[];
  activeId: string | null;
  isForgeOpen: boolean;
  onSelectHero: (id: string) => void;
  onDeleteHero: (id: string) => void;
  onToggleForge: () => void;
  onNewHero: () => void;
}

export function HeroRosterBar({
  roster,
  activeId,
  isForgeOpen,
  onSelectHero,
  onDeleteHero,
  onToggleForge,
  onNewHero,
}: HeroRosterBarProps) {
  return (
    <section
      id="roster"
      aria-label="Saved hero roster"
      className="mb-6 rounded-lg border border-[#1E2635] bg-[#0F141E]/90 px-4 py-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <h2 className="font-display text-sm font-semibold text-[#E2E8F0] tracking-wide whitespace-nowrap">
            Hero Roster
          </h2>
          <span className="text-xs text-[#64748B] whitespace-nowrap">
            {roster.length === 0
              ? 'No forged heroes saved yet'
              : `${roster.length} ${roster.length === 1 ? 'hero' : 'heroes'} in draft pool`}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {roster.length > 0 && (
            <button
              type="button"
              onClick={onNewHero}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#263144] bg-[#141B27] text-xs font-medium text-[#CBD5E1] hover:bg-[#1C2536] hover:text-white transition-colors whitespace-nowrap"
              title="Open the Forge Panel to draft a new custom hero"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>New Concept</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleForge}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#263144] bg-[#141B27] text-xs font-medium text-[#CBD5E1] hover:bg-[#1C2536] hover:text-white transition-colors whitespace-nowrap"
            aria-expanded={isForgeOpen}
            title={isForgeOpen ? 'Expand Hero Showcase to full width' : 'Show Concept Forge sidebar'}
          >
            {isForgeOpen ? (
              <>
                <PanelLeftClose className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Hide Forge</span>
              </>
            ) : (
              <>
                <PanelLeftOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Show Forge</span>
              </>
            )}
          </button>
        </div>
      </div>

      {roster.length > 0 && (
        <div className="mt-3 flex items-stretch gap-2.5 overflow-x-auto pb-1">
          {roster.map((entry) => {
            const isActive = entry.id === activeId;
            const entryTheme =
              ATTRIBUTE_THEMES[entry.hero.primaryAttribute] ?? DEFAULT_THEME;
            const portrait = selectHeroPortrait(entry.hero, entry.portraitOverride);

            return (
              <div
                key={entry.id}
                className={`group relative shrink-0 w-44 rounded-md border transition-all overflow-hidden ${
                  isActive
                    ? `${entryTheme.accentBorder} bg-[#161F30]`
                    : 'border-[#222B3B] bg-[#111620] hover:border-[#36445C] hover:bg-[#151C2A]'
                }`}
              >
                <div
                  className={`h-0.5 w-full ${isActive ? entryTheme.accentRule : 'bg-transparent'}`}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => onSelectHero(entry.id)}
                  className="w-full p-2 flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C55A]"
                >
                  <div className="w-10 h-[52px] rounded-[4px] overflow-hidden border border-[#2A3548] bg-[#0B0E14] shrink-0">
                    <HeroPortraitMedia
                      portrait={portrait}
                      alt={entry.hero.name}
                      lazy
                      fallbackText={entry.hero.name}
                    />
                  </div>
                  <div className="min-w-0 flex-1 pr-3">
                    <p
                      className={`text-xs font-semibold truncate ${
                        isActive ? 'text-white' : 'text-[#E2E8F0]'
                      }`}
                    >
                      {entry.hero.name}
                    </p>
                    <p className={`text-[11px] truncate mt-0.5 ${entryTheme.accentText}`}>
                      {entry.hero.primaryAttribute}
                    </p>
                    <p className="text-[11px] text-[#7C8DA5] truncate">
                      {entry.hero.roles[0] ?? entry.hero.attackType}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteHero(entry.id);
                  }}
                  className="absolute top-1.5 right-1.5 p-1 rounded bg-[#0B0E14]/80 text-[#64748B] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:text-[#F87171] transition-opacity"
                  aria-label={`Remove ${entry.hero.name} from saved roster`}
                  title={`Remove ${entry.hero.name}`}
                >
                  <Trash2 className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
