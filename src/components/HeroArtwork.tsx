import { useMemo, useState } from 'react';
import { Check, Download, Expand, Search, X } from 'lucide-react';
import {
  inferHeroVisuals,
  type AbilitySlot,
  type HeroAbility,
  type HeroBlueprint,
} from '../types/hero';
import {
  HERO_PORTRAIT_CATALOG,
  SPELL_TILE_CATALOG,
  selectHeroPortrait,
  type HeroPortraitEntry,
  type HeroPortraitId,
  type SpellTileId,
  type SpellTileSpec,
} from '../lib/artCatalog';

function downloadImageFile(url: string, filename: string) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function getGridCropStyle(
  col: number,
  row: number,
  cols: number,
  cropPercent: number,
  rows: number = cols
) {
  const insetFrac = cropPercent / 100;
  const visibleFracX = 1 / cols - 2 * insetFrac;
  const visibleFracY = 1 / rows - 2 * insetFrac;
  const widthPct = 100 / visibleFracX;
  const heightPct = 100 / visibleFracY;
  const leftPct = -((col / cols + insetFrac) * widthPct);
  const topPct = -((row / rows + insetFrac) * heightPct);
  return {
    width: `${widthPct}%`,
    height: `${heightPct}%`,
    left: `${leftPct}%`,
    top: `${topPct}%`,
  };
}

function downloadCroppedSpellTile(tile: SpellTileSpec, filename: string) {
  const cols = tile.gridSize ?? 2;
  const rows = tile.gridRows ?? cols;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const cellW = img.naturalWidth / cols;
    const cellH = img.naturalHeight / rows;
    const insetX = Math.round(img.naturalWidth * (tile.cropPercent / 100));
    const insetY = Math.round(img.naturalHeight * (tile.cropPercent / 100));
    const sx = tile.col * cellW + insetX;
    const sy = tile.row * cellH + insetY;
    const sw = cellW - insetX * 2;
    const sh = cellH - insetY * 2;

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 512, 512);
    const dataUrl = canvas.toDataURL('image/png');
    downloadImageFile(dataUrl, filename);
  };
  img.src = tile.sheet;
}

function downloadPortraitImage(portrait: HeroPortraitEntry, slug: string) {
  if (!portrait.grid) {
    downloadImageFile(portrait.url, `${slug}-portrait.webp`);
    return;
  }
  const { col, row, gridSize, cropPercent } = portrait.grid;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const cellW = img.naturalWidth / gridSize;
    const cellH = img.naturalHeight / gridSize;
    const insetX = Math.round(img.naturalWidth * (cropPercent / 100));
    const insetY = Math.round(img.naturalHeight * (cropPercent / 100));
    const sx = col * cellW + insetX;
    const sy = row * cellH + insetY;
    const sw = cellW - insetX * 2;
    const sh = cellH - insetY * 2;

    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 600, 800);
    const dataUrl = canvas.toDataURL('image/png');
    downloadImageFile(dataUrl, `${slug}-portrait.png`);
  };
  img.src = portrait.url;
}

export function HeroPortraitMedia({
  portrait,
  alt,
  hoverZoom = false,
  lazy = false,
  fallbackText,
}: {
  portrait: HeroPortraitEntry;
  alt: string;
  hoverZoom?: boolean;
  lazy?: boolean;
  fallbackText: string;
}) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const isError = failedUrl === portrait.url;

  if (isError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1C2537] via-[#111620] to-[#090C12] flex items-center justify-center p-3 text-center">
        <span className="font-display text-xs text-[#CBD5E1]">{fallbackText}</span>
      </div>
    );
  }

  if (!portrait.grid) {
    return (
      <img
        src={portrait.url}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailedUrl(portrait.url)}
        className={`w-full h-full object-cover object-top block ${
          hoverZoom ? 'transition-transform duration-300 group-hover:scale-[1.03]' : ''
        }`}
      />
    );
  }

  const cropStyle = getGridCropStyle(
    portrait.grid.col,
    portrait.grid.row,
    portrait.grid.gridSize,
    portrait.grid.cropPercent
  );

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${
        hoverZoom ? 'transition-transform duration-300 group-hover:scale-[1.03]' : ''
      }`}
    >
      <img
        src={portrait.url}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailedUrl(portrait.url)}
        style={cropStyle}
        className="absolute max-w-none object-cover select-none pointer-events-none"
      />
    </div>
  );
}

export function HeroPortrait({
  hero,
  portraitOverride,
  className = 'w-full',
  interactive = true,
  onInspect,
}: {
  hero: HeroBlueprint;
  portraitOverride?: HeroPortraitId;
  className?: string;
  interactive?: boolean;
  onInspect?: () => void;
}) {
  const visuals = hero.visuals ?? inferHeroVisuals(hero);
  const portrait = selectHeroPortrait(hero, portraitOverride);
  const slug = hero.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'hero';

  return (
    <div className={`relative group ${className}`}>
      <div
        className="relative aspect-[3/4] w-full rounded-md overflow-hidden border border-[#2F3B52] bg-[#0B0F17]"
        style={{
          boxShadow: `0 10px 26px -12px rgba(0, 0, 0, 0.85), inset 0 0 0 1px ${visuals.primaryColor}3D`,
        }}
      >
        <HeroPortraitMedia
          portrait={portrait}
          alt={`Concept portrait of ${hero.name}, ${hero.title}`}
          hoverZoom={interactive}
          fallbackText={hero.name}
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E14]/80 via-transparent to-[#0B0E14]/15"
          aria-hidden="true"
        />

        {interactive && (
          <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
            {onInspect && (
              <button
                type="button"
                onClick={onInspect}
                className="p-1.5 rounded bg-[#0B0E14]/85 border border-[#334155] text-[#E2E8F0] hover:text-white hover:border-[#64748B] transition-colors"
                aria-label={`Inspect or change ${hero.name} concept portrait`}
                title="Inspect or switch portrait"
              >
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => downloadPortraitImage(portrait, slug)}
              className="p-1.5 rounded bg-[#0B0E14]/85 border border-[#334155] text-[#E2E8F0] hover:text-white hover:border-[#64748B] transition-colors"
              aria-label={`Download ${hero.name} portrait`}
              title="Download portrait"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function SpellTileThumb({
  tile,
  alt,
  lazy = false,
  className = 'w-full h-full',
}: {
  tile: SpellTileSpec;
  alt: string;
  lazy?: boolean;
  className?: string;
}) {
  const [failedSheet, setFailedSheet] = useState<string | null>(null);
  const imgError = failedSheet === tile.sheet;
  const cropStyle = getGridCropStyle(
    tile.col,
    tile.row,
    tile.gridSize ?? 2,
    tile.cropPercent,
    tile.gridRows ?? tile.gridSize ?? 2
  );

  if (imgError) {
    return (
      <div className={`${className} bg-[#151D2B] flex items-center justify-center text-xs text-[#94A3B8]`}>
        {tile.label}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={tile.sheet}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailedSheet(tile.sheet)}
        style={cropStyle}
        className="absolute max-w-none object-cover select-none pointer-events-none"
      />
    </div>
  );
}

export function AbilityIcon({
  ability,
  tile,
  size = 'md',
  onInspect,
}: {
  ability: HeroAbility;
  tile: SpellTileSpec;
  size?: 'md' | 'lg';
  onInspect?: () => void;
}) {
  const isUltimate = ability.slot === 'R';
  const sizeClass = size === 'lg' ? 'w-44 h-44' : 'w-16 h-16';

  const content = (
    <div
      className={`relative ${sizeClass} rounded-md overflow-hidden border ${
        isUltimate ? 'border-[#D99B38]/85' : 'border-[#334155]'
      } bg-[#0B0F17] shrink-0`}
      style={{
        boxShadow: isUltimate
          ? `0 0 18px -4px ${tile.glowColor}66, inset 0 0 0 1px ${tile.glowColor}44`
          : 'inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
      }}
    >
      <SpellTileThumb tile={tile} alt={`${ability.slot} spell artwork for ${ability.name}`} />

      <div
        className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-inset ring-black/40"
        aria-hidden="true"
      />

      <span
        className={`absolute top-1 left-1 px-1.5 py-0.5 rounded-[3px] font-mono-tabular text-[10px] font-bold leading-none border shadow-sm ${
          isUltimate
            ? 'bg-[#0B0E14]/92 border-[#D99B38]/80 text-[#FDE047]'
            : 'bg-[#0B0E14]/88 border-[#334155] text-[#F1F5F9]'
        }`}
      >
        {ability.slot}
      </span>
    </div>
  );

  if (!onInspect) {
    return content;
  }

  return (
    <button
      type="button"
      onClick={onInspect}
      className="group relative rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C55A] transition-transform hover:scale-[1.04]"
      title={`Inspect or swap ${ability.name} (${ability.slot}) artwork`}
    >
      {content}
    </button>
  );
}

export function ArtLightbox({
  hero,
  activeTarget,
  portraitOverride,
  spellTiles,
  onSelectPortrait,
  onSelectSpellTile,
  onClose,
}: {
  hero: HeroBlueprint;
  activeTarget: 'portrait' | HeroAbility;
  portraitOverride?: HeroPortraitId;
  spellTiles: Record<AbilitySlot, SpellTileSpec>;
  onSelectPortrait: (id: HeroPortraitId) => void;
  onSelectSpellTile: (slot: AbilitySlot, id: SpellTileId) => void;
  onClose: () => void;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const visuals = hero.visuals ?? inferHeroVisuals(hero);
  const isPortrait = activeTarget === 'portrait';
  const currentPortrait = selectHeroPortrait(hero, portraitOverride);
  const currentSpellTile = isPortrait ? null : spellTiles[activeTarget.slot];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPortraits = useMemo(() => {
    if (!normalizedQuery) return HERO_PORTRAIT_CATALOG;
    return HERO_PORTRAIT_CATALOG.filter(
      (p) =>
        p.label.toLowerCase().includes(normalizedQuery) ||
        p.keywords.some((k) => k.includes(normalizedQuery)) ||
        p.attributes.some((a) => a.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredSpells = useMemo(() => {
    if (!normalizedQuery) return SPELL_TILE_CATALOG;
    return SPELL_TILE_CATALOG.filter(
      (t) =>
        t.label.toLowerCase().includes(normalizedQuery) ||
        t.keywords.some((k) => k.includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const handleDownload = () => {
    const baseSlug = hero.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'hero';
    if (isPortrait) {
      downloadPortraitImage(currentPortrait, baseSlug);
      return;
    }
    const spellSlug =
      activeTarget.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') ||
      activeTarget.slot.toLowerCase();
    downloadCroppedSpellTile(
      spellTiles[activeTarget.slot],
      `${baseSlug}-${activeTarget.slot.toLowerCase()}-${spellSlug}.png`
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isPortrait ? `${hero.name} Concept Portrait` : `${activeTarget.name} Spell Icon`}
      className="fixed inset-0 z-50 bg-[#05070B]/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg border border-[#2B364B] bg-[#111620] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
              {isPortrait ? hero.name : activeTarget.name}
            </h3>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              {isPortrait
                ? `${hero.title} · ${currentPortrait.label}`
                : `Slot ${activeTarget.slot} · ${activeTarget.type} · ${currentSpellTile?.label}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#94A3B8] hover:text-white hover:bg-[#1B2435] transition-colors"
            aria-label="Close artwork preview"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex justify-center">
          {isPortrait ? (
            <HeroPortrait
              hero={hero}
              portraitOverride={portraitOverride}
              className="w-52"
              interactive={false}
            />
          ) : (
            <AbilityIcon
              ability={activeTarget}
              tile={spellTiles[activeTarget.slot]}
              size="lg"
            />
          )}
        </div>

        <p className="mt-3.5 text-xs text-[#CBD5E1] leading-relaxed text-center max-w-md mx-auto">
          {isPortrait ? visuals.artCaption : activeTarget.summary}
        </p>

        {/* Artwork Picker Grid with Search */}
        <div className="mt-6 pt-5 border-t border-[#1E2635]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
            <span className="text-xs font-semibold text-[#E2E8F0]">
              {isPortrait
                ? `Switch Portrait (${filteredPortraits.length}/${HERO_PORTRAIT_CATALOG.length})`
                : `Switch Spell Icon (${filteredSpells.length}/${SPELL_TILE_CATALOG.length})`}
            </span>
            <div className="relative w-full sm:w-56">
              <Search
                className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isPortrait ? 'Filter heroes (e.g. frost, samurai)...' : 'Filter spells (e.g. fire, hook)...'}
                className="w-full rounded-md bg-[#0C1018] border border-[#263042] pl-8 pr-3 py-1.5 text-xs text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none focus:border-[#475569] focus-visible:ring-1 focus-visible:ring-[#F5C55A]"
              />
            </div>
          </div>

          {isPortrait ? (
            <div className="max-h-64 overflow-y-auto pr-1 grid grid-cols-4 sm:grid-cols-7 gap-2">
              {filteredPortraits.map((entry) => {
                const selected = currentPortrait.id === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => onSelectPortrait(entry.id)}
                    title={entry.label}
                    className={`relative aspect-[3/4] rounded overflow-hidden border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C55A] ${
                      selected
                        ? 'border-[#F5C55A] ring-1 ring-[#F5C55A]/60'
                        : 'border-[#263042] opacity-80 hover:opacity-100 hover:border-[#475569]'
                    }`}
                  >
                    <HeroPortraitMedia
                      portrait={entry}
                      alt={entry.label}
                      lazy
                      fallbackText={entry.label}
                    />
                    {selected && (
                      <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#0B0E14]/90 text-[#F5C55A] flex items-center justify-center">
                        <Check className="w-2.5 h-2.5" aria-hidden="true" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="max-h-64 overflow-y-auto pr-1 grid grid-cols-5 sm:grid-cols-9 gap-2">
              {filteredSpells.map((tile) => {
                const selected = currentSpellTile?.id === tile.id;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => onSelectSpellTile(activeTarget.slot, tile.id)}
                    title={tile.label}
                    className={`relative aspect-square rounded overflow-hidden border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C55A] ${
                      selected
                        ? 'border-[#F5C55A] ring-1 ring-[#F5C55A]/60'
                        : 'border-[#263042] opacity-80 hover:opacity-100 hover:border-[#475569]'
                    }`}
                  >
                    <SpellTileThumb tile={tile} alt={tile.label} lazy />
                    {selected && (
                      <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#0B0E14]/90 text-[#F5C55A] flex items-center justify-center">
                        <Check className="w-2.5 h-2.5" aria-hidden="true" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#2C374C] bg-[#182132] text-xs font-medium text-[#F1F5F9] hover:bg-[#222F47] transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isPortrait ? 'Download Portrait' : 'Download Icon PNG'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 rounded-md text-xs font-medium text-[#94A3B8] hover:text-white transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
