import type { Faction, PrimaryAttribute } from '../types/hero';

export interface FactionAtmosphere {
  label: Faction;
  pageBg: string;
  ambientGradient: string;
  stageAccentGlow: string;
}

export const FACTION_ATMOSPHERE: Record<Faction, FactionAtmosphere> = {
  Radiant: {
    label: 'Radiant',
    pageBg: '#090F0E',
    ambientGradient:
      'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(16, 185, 129, 0.14) 0%, rgba(16, 185, 129, 0.04) 45%, rgba(9, 15, 14, 0) 78%)',
    stageAccentGlow: 'rgba(16, 185, 129, 0.14)',
  },
  Dire: {
    label: 'Dire',
    pageBg: '#100B0D',
    ambientGradient:
      'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(220, 38, 38, 0.15) 0%, rgba(220, 38, 38, 0.04) 45%, rgba(16, 11, 13, 0) 78%)',
    stageAccentGlow: 'rgba(220, 38, 38, 0.15)',
  },
  Neutral: {
    label: 'Neutral',
    pageBg: '#0B0E14',
    ambientGradient:
      'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(148, 163, 184, 0.09) 0%, rgba(148, 163, 184, 0.02) 45%, rgba(11, 14, 20, 0) 78%)',
    stageAccentGlow: 'rgba(148, 163, 184, 0.09)',
  },
};

export interface AttributeTheme {
  label: PrimaryAttribute;
  hex: string;
  glowRgba: string;
  accentText: string;
  accentBorder: string;
  accentBgSubtle: string;
  accentRule: string;
  primaryStatCell: string;
  keycapBorder: string;
  keycapBg: string;
  buttonBg: string;
  buttonHover: string;
  buttonText: string;
  ringFocus: string;
}

export const ATTRIBUTE_THEMES: Record<PrimaryAttribute, AttributeTheme> = {
  Strength: {
    label: 'Strength',
    hex: '#E0483B',
    glowRgba: 'rgba(224, 72, 59, 0.24)',
    accentText: 'text-[#F87171]',
    accentBorder: 'border-[#E0483B]/45',
    accentBgSubtle: 'bg-[#E0483B]/10',
    accentRule: 'bg-[#E0483B]',
    primaryStatCell:
      'bg-gradient-to-b from-[#E0483B]/22 via-[#E0483B]/10 to-transparent shadow-[inset_0_2px_0_rgba(248,113,113,0.9),inset_0_0_26px_rgba(224,72,59,0.28)]',
    keycapBorder: 'border-[#E0483B]/60',
    keycapBg: 'bg-[#E0483B]/15',
    buttonBg: 'bg-[#C93B30]',
    buttonHover: 'hover:bg-[#DC483C]',
    buttonText: 'text-white',
    ringFocus: 'focus-visible:ring-[#F87171]',
  },
  Agility: {
    label: 'Agility',
    hex: '#22C55E',
    glowRgba: 'rgba(34, 197, 94, 0.22)',
    accentText: 'text-[#4ADE80]',
    accentBorder: 'border-[#22C55E]/40',
    accentBgSubtle: 'bg-[#22C55E]/10',
    accentRule: 'bg-[#22C55E]',
    primaryStatCell:
      'bg-gradient-to-b from-[#22C55E]/22 via-[#22C55E]/10 to-transparent shadow-[inset_0_2px_0_rgba(74,222,128,0.9),inset_0_0_26px_rgba(34,197,94,0.26)]',
    keycapBorder: 'border-[#22C55E]/55',
    keycapBg: 'bg-[#22C55E]/15',
    buttonBg: 'bg-[#1D9A4C]',
    buttonHover: 'hover:bg-[#22B158]',
    buttonText: 'text-white',
    ringFocus: 'focus-visible:ring-[#4ADE80]',
  },
  Intelligence: {
    label: 'Intelligence',
    hex: '#38BDF8',
    glowRgba: 'rgba(56, 189, 248, 0.22)',
    accentText: 'text-[#60A5FA]',
    accentBorder: 'border-[#38BDF8]/40',
    accentBgSubtle: 'bg-[#38BDF8]/10',
    accentRule: 'bg-[#38BDF8]',
    primaryStatCell:
      'bg-gradient-to-b from-[#38BDF8]/22 via-[#38BDF8]/10 to-transparent shadow-[inset_0_2px_0_rgba(96,165,250,0.92),inset_0_0_26px_rgba(56,189,248,0.26)]',
    keycapBorder: 'border-[#38BDF8]/55',
    keycapBg: 'bg-[#38BDF8]/15',
    buttonBg: 'bg-[#2574C8]',
    buttonHover: 'hover:bg-[#2E85E0]',
    buttonText: 'text-white',
    ringFocus: 'focus-visible:ring-[#60A5FA]',
  },
  Universal: {
    label: 'Universal',
    hex: '#D99B38',
    glowRgba: 'rgba(217, 155, 56, 0.22)',
    accentText: 'text-[#F5C55A]',
    accentBorder: 'border-[#D99B38]/45',
    accentBgSubtle: 'bg-[#D99B38]/10',
    accentRule: 'bg-[#D99B38]',
    primaryStatCell:
      'bg-gradient-to-b from-[#D99B38]/18 via-[#D99B38]/8 to-transparent shadow-[inset_0_2px_0_rgba(245,197,90,0.8),inset_0_0_22px_rgba(217,155,56,0.2)]',
    keycapBorder: 'border-[#D99B38]/60',
    keycapBg: 'bg-[#D99B38]/15',
    buttonBg: 'bg-[#C48625]',
    buttonHover: 'hover:bg-[#D69630]',
    buttonText: 'text-[#0B0E14]',
    ringFocus: 'focus-visible:ring-[#F5C55A]',
  },
};

export const DEFAULT_THEME = ATTRIBUTE_THEMES.Universal;
