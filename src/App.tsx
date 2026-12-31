import { useCallback, useEffect, useMemo, useState } from 'react';
import { Hammer, Loader2 } from 'lucide-react';
import {
  FORGE_PRESETS,
  heroToMarkdown,
  heroToSlug,
  validateHeroBlueprint,
  type AbilitySlot,
  type ForgePreset,
} from './types/hero';
import { ATTRIBUTE_THEMES, DEFAULT_THEME, FACTION_ATMOSPHERE } from './lib/theme';
import {
  assignSpellTiles,
  pickNextHeroPortrait,
  pickNextSpellTiles,
  selectHeroPortrait,
  type HeroPortraitId,
  type SpellTileId,
} from './lib/artCatalog';
import { ForgeControls } from './components/ForgeControls';
import { HeroDossier, type DossierTab } from './components/HeroDossier';
import {
  HeroRosterBar,
  type SavedHeroEntry,
  type TalentChoiceMap,
} from './components/HeroRosterBar';

const LEGACY_STORAGE_KEY = 'dota2-hero-forge:state:v2';
const ROSTER_STORAGE_KEY = 'dota2-hero-forge:roster:v3';
const MAX_SAVED_HEROES = 24;

interface ExampleLoaderSpec {
  id: string;
  concept: string;
  avoidNotes: string;
  portraitOverride: HeroPortraitId;
  load: () => Promise<{ default: unknown }>;
}

const EXAMPLE_LOADERS: Record<string, ExampleLoaderSpec> = {
  aethel: {
    id: 'example-aethel',
    concept: 'Universal tempo mid duelist with astral tether mechanics',
    avoidNotes: 'Avoid Io tether healing, Windranger shackles, or generic shadow assassins.',
    portraitOverride: 'void_reaver',
    load: () => import('../examples/aethel.json'),
  },
  'magma-vane': {
    id: 'example-magma-vane',
    concept:
      'Dire Strength offlane vanguard who reshapes choke points with molten basalt armor and counter-initiation pulses',
    avoidNotes:
      'Avoid Earthshaker Fissure clones, Axe Berserker Call copies, or plain passive damage aura tanks.',
    portraitOverride: 'strength_colossus',
    load: () => import('../examples/magma-vane.json'),
  },
  prismata: {
    id: 'example-prismata',
    concept:
      'Ranged Intelligence position 4/5 tactical support who manipulates vision corridors, projectile speed, and delayed ally saves',
    avoidNotes:
      'Avoid Dazzle Shallow Grave, Oracle False Promise, or simple point-click heal bots.',
    portraitOverride: 'intelligence_mystic',
    load: () => import('../examples/prismata.json'),
  },
};

interface PersistedRosterState {
  roster: SavedHeroEntry[];
  activeId: string | null;
}

function createEntryId(heroName: string): string {
  const slug = heroToSlug(heroName) || 'hero';
  return `${slug}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function sanitizeTalentChoices(raw: unknown): TalentChoiceMap {
  if (!raw || typeof raw !== 'object') return {};
  const obj = raw as Record<string, unknown>;
  const out: TalentChoiceMap = {};
  for (const lvl of [10, 15, 20, 25] as const) {
    const val = obj[String(lvl)];
    if (val === 'left' || val === 'right') {
      out[lvl] = val;
    }
  }
  return out;
}

function loadInitialRosterState(): PersistedRosterState {
  try {
    const rawRoster = window.localStorage.getItem(ROSTER_STORAGE_KEY);
    if (rawRoster) {
      const parsed = JSON.parse(rawRoster) as {
        roster?: unknown;
        activeId?: unknown;
      };
      if (Array.isArray(parsed.roster)) {
        const validEntries: SavedHeroEntry[] = [];
        for (const item of parsed.roster) {
          if (!item || typeof item !== 'object') continue;
          const rec = item as Record<string, unknown>;
          const validation = validateHeroBlueprint(rec.hero);
          if (!validation.valid || !validation.hero) continue;
          validEntries.push({
            id:
              typeof rec.id === 'string' && rec.id.trim()
                ? rec.id
                : createEntryId(validation.hero.name),
            savedAt: typeof rec.savedAt === 'number' ? rec.savedAt : Date.now(),
            hero: validation.hero,
            concept: typeof rec.concept === 'string' ? rec.concept : '',
            avoidNotes: typeof rec.avoidNotes === 'string' ? rec.avoidNotes : '',
            portraitOverride:
              typeof rec.portraitOverride === 'string'
                ? (rec.portraitOverride as HeroPortraitId)
                : undefined,
            spellTileOverrides:
              rec.spellTileOverrides && typeof rec.spellTileOverrides === 'object'
                ? (rec.spellTileOverrides as Partial<Record<AbilitySlot, SpellTileId>>)
                : undefined,
            selectedTalents: sanitizeTalentChoices(rec.selectedTalents),
          });
        }

        const activeId =
          typeof parsed.activeId === 'string' &&
          validEntries.some((e) => e.id === parsed.activeId)
            ? parsed.activeId
            : validEntries[0]?.id ?? null;
        return { roster: validEntries.slice(0, MAX_SAVED_HEROES), activeId };
      }
    }

    // Seamless migration from v2 single-hero storage
    const rawLegacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawLegacy) {
      const parsed = JSON.parse(rawLegacy) as Record<string, unknown>;
      const validation = validateHeroBlueprint(parsed.hero);
      if (validation.valid && validation.hero) {
        const migrated: SavedHeroEntry = {
          id: createEntryId(validation.hero.name),
          savedAt: Date.now(),
          hero: validation.hero,
          concept: typeof parsed.concept === 'string' ? parsed.concept : '',
          avoidNotes: typeof parsed.avoidNotes === 'string' ? parsed.avoidNotes : '',
          portraitOverride:
            typeof parsed.portraitOverride === 'string'
              ? (parsed.portraitOverride as HeroPortraitId)
              : undefined,
          spellTileOverrides:
            parsed.spellTileOverrides && typeof parsed.spellTileOverrides === 'object'
              ? (parsed.spellTileOverrides as Partial<Record<AbilitySlot, SpellTileId>>)
              : undefined,
          selectedTalents: {},
        };
        return { roster: [migrated], activeId: migrated.id };
      }
    }
  } catch {
    // Ignore storage errors cleanly
  }
  return { roster: [], activeId: null };
}

function saveRosterState(state: PersistedRosterState): void {
  try {
    window.localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export default function App() {
  const [initial] = useState<PersistedRosterState>(() => loadInitialRosterState());
  const [roster, setRoster] = useState<SavedHeroEntry[]>(initial.roster);
  const [activeId, setActiveId] = useState<string | null>(initial.activeId);

  const activeEntry = useMemo(
    () => roster.find((entry) => entry.id === activeId) ?? roster[0] ?? null,
    [roster, activeId]
  );

  const [concept, setConcept] = useState<string>(activeEntry?.concept ?? '');
  const [avoidNotes, setAvoidNotes] = useState<string>(activeEntry?.avoidNotes ?? '');
  const [activeTab, setActiveTab] = useState<DossierTab>('abilities');
  const [isForgeOpen, setIsForgeOpen] = useState<boolean>(true);

  const [recentPortraits, setRecentPortraits] = useState<HeroPortraitId[]>(() =>
    initial.roster
      .map((entry) => selectHeroPortrait(entry.hero, entry.portraitOverride).id)
      .slice(0, 16)
  );
  const [recentSpellTiles, setRecentSpellTiles] = useState<SpellTileId[]>(() =>
    initial.roster
      .flatMap((entry) =>
        Object.values(assignSpellTiles(entry.hero.abilities, entry.spellTileOverrides)).map(
          (t) => t.id
        )
      )
      .slice(0, 24)
  );

  const [wasRepaired, setWasRepaired] = useState<boolean>(false);
  const [forgeSequence, setForgeSequence] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const [copiedMarkdown, setCopiedMarkdown] = useState<boolean>(false);

  const hero = activeEntry?.hero ?? null;
  const theme = hero ? ATTRIBUTE_THEMES[hero.primaryAttribute] ?? DEFAULT_THEME : DEFAULT_THEME;
  const atmosphere = hero
    ? FACTION_ATMOSPHERE[hero.faction] ?? FACTION_ATMOSPHERE.Neutral
    : FACTION_ATMOSPHERE.Neutral;

  // Persist roster whenever it changes
  useEffect(() => {
    saveRosterState({ roster, activeId });
  }, [roster, activeId]);

  useEffect(() => {
    if (!copiedMarkdown) return;
    const timer = window.setTimeout(() => setCopiedMarkdown(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedMarkdown]);

  // Optional ?example=aethel|magma-vane|prismata loader to inspect exported example blueprints live
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('example')?.trim().toLowerCase();
    if (!slug || !Object.prototype.hasOwnProperty.call(EXAMPLE_LOADERS, slug)) return;
    const spec = EXAMPLE_LOADERS[slug];
    let cancelled = false;

    void spec.load().then((mod) => {
      if (cancelled) return;
      const validated = validateHeroBlueprint(mod.default);
      if (!validated.valid || !validated.hero) return;

      const exampleEntry: SavedHeroEntry = {
        id: spec.id,
        savedAt: Date.now(),
        hero: validated.hero,
        concept: spec.concept,
        avoidNotes: spec.avoidNotes,
        portraitOverride: spec.portraitOverride,
        selectedTalents: {},
      };

      setRoster((prev) =>
        [exampleEntry, ...prev.filter((e) => e.id !== exampleEntry.id)].slice(0, MAX_SAVED_HEROES)
      );
      setActiveId(exampleEntry.id);
      setConcept(exampleEntry.concept);
      setAvoidNotes(exampleEntry.avoidNotes);
      setActiveTab('abilities');
      setForgeSequence((seq) => seq + 1);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const updateActiveEntry = useCallback(
    (updater: (entry: SavedHeroEntry) => SavedHeroEntry) => {
      if (!activeEntry) return;
      setRoster((prev) =>
        prev.map((item) => (item.id === activeEntry.id ? updater(item) : item))
      );
    },
    [activeEntry]
  );

  const handleSelectPreset = useCallback((preset: ForgePreset) => {
    setConcept(preset.concept);
    setAvoidNotes(preset.avoidNotes);
    setError(null);
    setErrorDetails(null);
  }, []);

  const handleSelectRosterHero = useCallback(
    (id: string) => {
      const target = roster.find((e) => e.id === id);
      if (!target) return;
      setActiveId(target.id);
      setConcept(target.concept);
      setAvoidNotes(target.avoidNotes);
      setWasRepaired(false);
      setCopiedMarkdown(false);
      setForgeSequence((seq) => seq + 1);
    },
    [roster]
  );

  const handleDeleteRosterHero = useCallback(
    (id: string) => {
      setRoster((prev) => {
        const next = prev.filter((e) => e.id !== id);
        if (next.length === 0) {
          setActiveId(null);
          setConcept('');
          setAvoidNotes('');
          setIsForgeOpen(true);
        } else if (activeId === id) {
          const fallback = next[0];
          setActiveId(fallback.id);
          setConcept(fallback.concept);
          setAvoidNotes(fallback.avoidNotes);
        }
        return next;
      });
    },
    [activeId]
  );

  const handleNewHeroDraft = useCallback(() => {
    setConcept('');
    setAvoidNotes('');
    setError(null);
    setErrorDetails(null);
    setIsForgeOpen(true);
    window.setTimeout(() => {
      const input = document.getElementById('hero-concept-input');
      if (input) {
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus();
      }
    }, 60);
  }, []);

  const handleSelectPortrait = useCallback(
    (id: HeroPortraitId) => {
      updateActiveEntry((entry) => ({ ...entry, portraitOverride: id }));
    },
    [updateActiveEntry]
  );

  const handleSelectSpellTile = useCallback(
    (slot: AbilitySlot, id: SpellTileId) => {
      updateActiveEntry((entry) => ({
        ...entry,
        spellTileOverrides: { ...(entry.spellTileOverrides ?? {}), [slot]: id },
      }));
    },
    [updateActiveEntry]
  );

  const handleSelectTalent = useCallback(
    (level: 10 | 15 | 20 | 25, side: 'left' | 'right') => {
      updateActiveEntry((entry) => {
        const prev = entry.selectedTalents ?? {};
        const next: TalentChoiceMap = { ...prev };
        if (prev[level] === side) {
          delete next[level];
        } else {
          next[level] = side;
        }
        return { ...entry, selectedTalents: next };
      });
    },
    [updateActiveEntry]
  );

  const handleResetTalents = useCallback(() => {
    updateActiveEntry((entry) => ({ ...entry, selectedTalents: {} }));
  }, [updateActiveEntry]);

  const handleShuffleArtwork = useCallback(() => {
    if (!activeEntry) return;
    const currentPortrait = selectHeroPortrait(activeEntry.hero, activeEntry.portraitOverride);
    const currentSpells = assignSpellTiles(
      activeEntry.hero.abilities,
      activeEntry.spellTileOverrides
    );
    const currentSpellIds = Object.values(currentSpells).map((t) => t.id);

    const portraitHistory = [
      currentPortrait.id,
      ...recentPortraits.filter((id) => id !== currentPortrait.id),
    ].slice(0, 20);
    const spellHistory = [
      ...currentSpellIds,
      ...recentSpellTiles.filter((id) => !currentSpellIds.includes(id)),
    ].slice(0, 24);

    const nextPortrait = pickNextHeroPortrait(activeEntry.hero, portraitHistory);
    const nextSpells = pickNextSpellTiles(activeEntry.hero.abilities, spellHistory);
    const nextSpellOverrideMap: Partial<Record<AbilitySlot, SpellTileId>> = {
      Q: nextSpells.Q.id,
      W: nextSpells.W.id,
      E: nextSpells.E.id,
      R: nextSpells.R.id,
    };

    updateActiveEntry((entry) => ({
      ...entry,
      portraitOverride: nextPortrait.id,
      spellTileOverrides: nextSpellOverrideMap,
    }));

    setRecentPortraits(
      [nextPortrait.id, ...portraitHistory.filter((id) => id !== nextPortrait.id)].slice(0, 20)
    );
    setRecentSpellTiles(
      [
        nextSpells.Q.id,
        nextSpells.W.id,
        nextSpells.E.id,
        nextSpells.R.id,
        ...spellHistory.filter(
          (id) =>
            id !== nextSpells.Q.id &&
            id !== nextSpells.W.id &&
            id !== nextSpells.E.id &&
            id !== nextSpells.R.id
        ),
      ].slice(0, 24)
    );
  }, [activeEntry, recentPortraits, recentSpellTiles, updateActiveEntry]);

  const runForge = useCallback(
    async (conceptText: string, avoidText: string) => {
      const trimmedConcept = conceptText.trim();
      if (!trimmedConcept) {
        setIsForgeOpen(true);
        setError('Describe a hero concept or pick a preset before forging.');
        setErrorDetails(null);
        return;
      }

      setIsLoading(true);
      setError(null);
      setErrorDetails(null);
      setCopiedMarkdown(false);

      try {
        const response = await fetch('/api/forge-hero', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            concept: trimmedConcept,
            avoidNotes: avoidText.trim(),
          }),
        });

      const payload = (await response.json().catch(() => null)) as {
        hero?: unknown;
        repaired?: boolean;
        error?: string;
        details?: string;
      } | null;

      if (!response.ok) {
        setIsForgeOpen(true);
        setError(payload?.error || `Request failed with status ${response.status}.`);
        setErrorDetails(payload?.details || null);
        return;
      }

      const validated = validateHeroBlueprint(payload?.hero);
      if (!validated.valid || !validated.hero) {
        setIsForgeOpen(true);
        setError('Received an incomplete hero blueprint from the server.');
        setErrorDetails(validated.errors.join(' '));
        return;
      }

      const chosenPortrait = pickNextHeroPortrait(validated.hero, recentPortraits);
      const chosenSpells = pickNextSpellTiles(validated.hero.abilities, recentSpellTiles);
      const chosenSpellOverrides: Partial<Record<AbilitySlot, SpellTileId>> = {
        Q: chosenSpells.Q.id,
        W: chosenSpells.W.id,
        E: chosenSpells.E.id,
        R: chosenSpells.R.id,
      };
      const newSpellIds: SpellTileId[] = [
        chosenSpells.Q.id,
        chosenSpells.W.id,
        chosenSpells.E.id,
        chosenSpells.R.id,
      ];

      const newEntry: SavedHeroEntry = {
        id: createEntryId(validated.hero.name),
        savedAt: Date.now(),
        hero: validated.hero,
        concept: trimmedConcept,
        avoidNotes: avoidText.trim(),
        portraitOverride: chosenPortrait.id,
        spellTileOverrides: chosenSpellOverrides,
        selectedTalents: {},
      };

      setRoster((prev) => [newEntry, ...prev].slice(0, MAX_SAVED_HEROES));
      setActiveId(newEntry.id);
      setActiveTab('abilities');
      setRecentPortraits((prev) =>
        [chosenPortrait.id, ...prev.filter((id) => id !== chosenPortrait.id)].slice(0, 20)
      );
      setRecentSpellTiles((prev) =>
        [...newSpellIds, ...prev.filter((id) => !newSpellIds.includes(id))].slice(0, 24)
      );
      setWasRepaired(Boolean(payload?.repaired));
      setForgeSequence((seq) => seq + 1);
    } catch (err) {
      setIsForgeOpen(true);
      setError(
        err instanceof Error
          ? err.message
          : 'Network error while reaching the hero forge server.'
      );
      setErrorDetails(null);
    } finally {
      setIsLoading(false);
    }
  }, [recentPortraits, recentSpellTiles]);

  const handleForge = useCallback(() => {
    void runForge(concept, avoidNotes);
  }, [concept, avoidNotes, runForge]);

  const handleForgeSampleOrCurrent = useCallback(() => {
    if (concept.trim().length > 0) {
      void runForge(concept, avoidNotes);
      return;
    }
    const sample = FORGE_PRESETS[Math.floor(Math.random() * FORGE_PRESETS.length)];
    setConcept(sample.concept);
    setAvoidNotes(sample.avoidNotes);
    void runForge(sample.concept, sample.avoidNotes);
  }, [concept, avoidNotes, runForge]);

  const handleCopyMarkdown = useCallback(async () => {
    if (!hero) return;
    const markdown = heroToMarkdown(hero);
    try {
      await navigator.clipboard.writeText(markdown);
      setCopiedMarkdown(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = markdown;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedMarkdown(true);
    }
  }, [hero]);

  const handleDownloadJson = useCallback(() => {
    if (!hero) return;
    const slug = heroToSlug(hero.name);
    const jsonBlob = new Blob([JSON.stringify(hero, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(jsonBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${slug}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [hero]);

  return (
    <div
      className="relative min-h-screen text-[#E6ECF5] flex flex-col transition-colors duration-500"
      style={{ backgroundColor: atmosphere.pageBg }}
    >
      {/* Auto-Match Faction Atmosphere ambient glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{ backgroundImage: atmosphere.ambientGradient }}
        aria-hidden="true"
      />

      {/* Clean Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#1E2635]/90 bg-[#0B0E14]/82 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#dossier"
            className="font-display text-lg font-bold tracking-wide text-[#F8FAFC] whitespace-nowrap shrink-0"
          >
            Dota2-Hero-Forge
          </a>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleForge}
              disabled={isLoading || concept.trim().length === 0}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${theme.ringFocus} ${theme.buttonBg} ${theme.buttonHover} ${theme.buttonText} disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
                  <span>Forging...</span>
                </>
              ) : (
                <>
                  <Hammer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Forge Hero</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <main className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Saved Hero Roster & Collapsible Forge Controls Strip */}
        <HeroRosterBar
          roster={roster}
          activeId={activeEntry?.id ?? null}
          isForgeOpen={isForgeOpen}
          onSelectHero={handleSelectRosterHero}
          onDeleteHero={handleDeleteRosterHero}
          onToggleForge={() => setIsForgeOpen((open) => !open)}
          onNewHero={handleNewHeroDraft}
        />

        <div
          className={`grid grid-cols-1 gap-6 lg:gap-8 items-start ${
            isForgeOpen ? 'lg:grid-cols-[360px_minmax(0,1fr)]' : 'lg:grid-cols-1'
          }`}
        >
          {isForgeOpen && (
            <ForgeControls
              concept={concept}
              avoidNotes={avoidNotes}
              isLoading={isLoading}
              error={error}
              errorDetails={errorDetails}
              theme={theme}
              onConceptChange={setConcept}
              onAvoidNotesChange={setAvoidNotes}
              onSelectPreset={handleSelectPreset}
              onForge={handleForge}
              onDismissError={() => {
                setError(null);
                setErrorDetails(null);
              }}
            />
          )}

          <HeroDossier
            hero={hero}
            forgeSequence={forgeSequence}
            activeTab={activeTab}
            portraitOverride={activeEntry?.portraitOverride}
            spellTileOverrides={activeEntry?.spellTileOverrides}
            selectedTalents={activeEntry?.selectedTalents ?? {}}
            isLoading={isLoading}
            wasRepaired={wasRepaired}
            copiedMarkdown={copiedMarkdown}
            onTabChange={setActiveTab}
            onSelectPortrait={handleSelectPortrait}
            onSelectSpellTile={handleSelectSpellTile}
            onSelectTalent={handleSelectTalent}
            onResetTalents={handleResetTalents}
            onShuffleArtwork={handleShuffleArtwork}
            onCopyMarkdown={handleCopyMarkdown}
            onDownloadJson={handleDownloadJson}
            onForge={handleForgeSampleOrCurrent}
          />
        </div>
      </main>

      <footer className="relative z-10 border-t border-[#18202E] mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>Dota2-Hero-Forge · Custom Hero Blueprint Studio</span>
          <span>Hero Roster &amp; talent choices saved automatically in your browser</span>
        </div>
      </footer>
    </div>
  );
}
