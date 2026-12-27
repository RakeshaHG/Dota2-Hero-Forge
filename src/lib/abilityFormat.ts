export interface AbilityRuleNote {
  label: string;
  value: string;
}

export interface ParsedAbilitySummary {
  lead: string;
  details: string[];
  rules: AbilityRuleNote[];
}

const RULE_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  {
    label: 'Damage Type',
    regex: /\bDamage\s*Type\s*:\s*([^.;]+?)(?=\s*[.;]|$)/gi,
  },
  {
    label: 'Pierces Debuff Immunity',
    regex: /\b(?:Pierces\s+)?Debuff\s*Immunity\s*:\s*([^.;]+?)(?=\s*[.;]|$)/gi,
  },
  {
    label: 'Dispellable',
    regex: /\bDispell?able\s*:\s*([^.;]+?)(?=\s*[.;]|$)/gi,
  },
  {
    label: 'Breakable',
    regex: /\b(?:Disabled\s+by\s+Break|Breakable|Break)\s*:\s*([^.;]+?)(?=\s*[.;]|$)/gi,
  },
];

function cleanProse(text: string): string {
  return text
    .replace(/\(\s*\)/g, '')
    .replace(/\s*[·|]\s*(?=[.;]|$)/g, '')
    .replace(/\s+([.,;!?])/g, '$1')
    .replace(/([.;])\s*[.;]+/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s.;·|-]+|[\s·|-]+$/g, '')
    .trim();
}

export function parseAbilitySummary(rawSummary: string): ParsedAbilitySummary {
  let working = rawSummary.trim();
  const rules: AbilityRuleNote[] = [];

  for (const { label, regex } of RULE_PATTERNS) {
    regex.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(working)) !== null) {
      const val = match[1].trim().replace(/[.)]+$/, '');
      if (val && !rules.some((r) => r.label === label)) {
        rules.push({ label, value: val });
      }
    }
    working = working.replace(regex, '');
  }

  working = cleanProse(working);

  // Split into natural sentences while avoiding decimals like "1.5s" or "2.4"
  const rawSentences = working
    .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (rawSentences.length === 0) {
    return {
      lead: rawSummary.trim(),
      details: [],
      rules,
    };
  }

  // Group secondary sentences cleanly so there is one crisp lead sentence and calm detail beats
  const [lead, ...rest] = rawSentences;
  return {
    lead,
    details: rest,
    rules,
  };
}

export interface TextSegment {
  text: string;
  isScaling: boolean;
}

/**
 * Splits prose into plain text and Dota-style level-scaling sequences
 * (e.g. "80/140/200/260", "1.2s/1.6s/2.0s/2.4s", "20%/25%/30%/35%")
 * so numeric scaling scans effortlessly without noisy boxes.
 */
export function splitScalingSegments(text: string): TextSegment[] {
  const scalingRegex = /([+-]?\d+(?:\.\d+)?[%s]?(?:\/[+-]?\d+(?:\.\d+)?[%s]?){1,4})/g;
  const segments: TextSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = scalingRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, match.index), isScaling: false });
    }
    segments.push({ text: match[0], isScaling: true });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), isScaling: false });
  }

  return segments.length > 0 ? segments : [{ text, isScaling: false }];
}
