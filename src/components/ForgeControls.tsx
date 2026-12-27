import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { AlertCircle, ChevronDown, ChevronUp, Hammer, Loader2, RotateCcw } from 'lucide-react';
import { FORGE_PRESETS, type ForgePreset } from '../types/hero';
import type { AttributeTheme } from '../lib/theme';

interface ForgeControlsProps {
  concept: string;
  avoidNotes: string;
  isLoading: boolean;
  error: string | null;
  errorDetails: string | null;
  theme: AttributeTheme;
  onConceptChange: (value: string) => void;
  onAvoidNotesChange: (value: string) => void;
  onSelectPreset: (preset: ForgePreset) => void;
  onForge: () => void;
  onDismissError: () => void;
}

export function ForgeControls({
  concept,
  avoidNotes,
  isLoading,
  error,
  errorDetails,
  theme,
  onConceptChange,
  onAvoidNotesChange,
  onSelectPreset,
  onForge,
  onDismissError,
}: ForgeControlsProps) {
  const [showAvoid, setShowAvoid] = useState<boolean>(avoidNotes.trim().length > 0);
  const avoidOpen = showAvoid || avoidNotes.trim().length > 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      onForge();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !isLoading) {
      e.preventDefault();
      onForge();
    }
  };

  return (
    <aside
      id="concept"
      className="bg-[#111620] border border-[#222B3B] rounded-lg p-5 sm:p-6 lg:sticky lg:top-24"
    >
      <div className="mb-4 flex items-baseline justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-[#F1F5F9] tracking-wide">
          Hero Concept
        </h2>
        <span className="text-xs text-[#64748B]">Patch 7.41+</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="hero-concept-input" className="sr-only">
            Hero concept prompt
          </label>
          <textarea
            id="hero-concept-input"
            rows={4}
            value={concept}
            disabled={isLoading}
            onChange={(e) => onConceptChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your own hero concept or pick an existing preset below."
            className={`w-full rounded-md bg-[#0C1018] border border-[#263042] px-3.5 py-3 text-sm text-[#F1F5F9] placeholder:text-[#7C8DA5] leading-relaxed resize-y focus:outline-none focus:border-[#475569] focus-visible:ring-2 ${theme.ringFocus} disabled:opacity-60`}
          />
        </div>

        <div className="grid grid-cols-3 gap-2" role="group" aria-label="Hero concept presets">
          {FORGE_PRESETS.map((preset) => {
            const isSelected = concept.trim() === preset.concept.trim();
            return (
              <button
                key={preset.id}
                type="button"
                disabled={isLoading}
                onClick={() => onSelectPreset(preset)}
                className={`px-2.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 ${theme.ringFocus} disabled:opacity-50 ${
                  isSelected
                    ? `${theme.accentBgSubtle} ${theme.accentBorder} text-[#F8FAFC]`
                    : 'bg-[#161D2B] border-[#263042] text-[#CBD5E1] hover:bg-[#1C2536] hover:text-white'
                }`}
                title={preset.concept}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div>
          <button
            type="button"
            onClick={() => setShowAvoid((prev) => !prev)}
            aria-expanded={avoidOpen}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8091A8] hover:text-[#CBD5E1] transition-colors"
          >
            {avoidOpen ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>Avoid notes (optional)</span>
          </button>

          {avoidOpen && (
            <input
              id="avoid-notes-input"
              type="text"
              value={avoidNotes}
              disabled={isLoading}
              onChange={(e) => onAvoidNotesChange(e.target.value)}
              placeholder="e.g., Avoid Io tether healing or global teleports"
              className={`mt-2 w-full rounded-md bg-[#0C1018] border border-[#263042] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none focus:border-[#475569] focus-visible:ring-2 ${theme.ringFocus} disabled:opacity-60`}
            />
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading || concept.trim().length === 0}
          className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111620] ${theme.ringFocus} ${theme.buttonBg} ${theme.buttonHover} ${theme.buttonText} disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
              <span>Forging Hero...</span>
            </>
          ) : (
            <>
              <Hammer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Forge Hero</span>
            </>
          )}
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-md border border-[#EF4444]/40 bg-[#EF4444]/10 p-3.5 text-sm text-[#FECACA]"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#F87171] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="font-medium text-[#FEE2E2]">Forge failed</p>
              <p className="mt-1 text-xs text-[#FECACA]/90 leading-relaxed">{error}</p>
              {errorDetails && (
                <p className="mt-1.5 text-xs font-mono text-[#FCA5A5]/80 break-words">
                  {errorDetails}
                </p>
              )}
              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={onForge}
                  disabled={isLoading}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium bg-[#EF4444]/20 border border-[#EF4444]/40 text-white hover:bg-[#EF4444]/30 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Retry</span>
                </button>
                <button
                  type="button"
                  onClick={onDismissError}
                  className="text-xs text-[#FCA5A5] hover:text-white transition-colors whitespace-nowrap"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
