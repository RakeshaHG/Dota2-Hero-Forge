import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  HERO_BLUEPRINT_JSON_SCHEMA,
  extractJsonCandidate,
  validateHeroBlueprint,
} from './src/types/hero.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_ID = 'gemini-3.5-flash-lite';

const HERO_DESIGNER_SYSTEM_INSTRUCTION = `You are a veteran Dota 2 hero designer (Patch 7.41+ / 7.42 era, after Hero Facets were removed) crafting original, tournament-viable hero blueprints.

Design & Balance Guardrails:
- Do NOT include Hero Facets (they were retired in Patch 7.41). Use a unified base hero kit, a Patch 7.41+ Innate Ability, and a 4-tier Talent Tree (Levels 10, 15, 20, 25).
- Anchor all attributes, base stats, cooldowns, mana costs, cast points, durations, and damage scaling to plausible Dota 2 baselines:
  - Total level-1 attributes roughly 52-66; stat gains typically 1.6-3.8 (Universal heroes average balanced ~2.1-2.7 across all three).
  - Move speed strictly between 270 and 340.
  - Level-1 armor between -1 and 7.
  - Attack range: 150-175 (up to 200 for spears/whips) for Melee; 350-700 for Ranged.
  - Standard basic ability cooldowns (4s-30s) and mana costs (50-160); ultimate cooldowns (45s-150s) and mana costs (125-350), scaled cleanly across 4 basic levels or 3 ultimate levels (e.g. "16/14/12/10s", "90/75/60s", or "Passive" / "0").
- Keep mechanical summaries razor-sharp and unambiguous:
  - Explicitly state targeting (Point Target, Unit Target, No Target, Area Target, Passive, Toggle), damage type (Physical, Magical, Pure), cast point where relevant, dispel rules (Dispellable with Basic Dispel, Strong Dispel only, Undispellable), and Debuff Immunity interaction (Pierces Debuff Immunity / Does not pierce Debuff Immunity).
  - Never mix flavor text or lore prose into ability, innate, talent, or Aghanim's summaries.
- Patch 7.41+ Innate Ability: Must either provide a constant passive bonus or scale strictly with hero level (never scaling with other skill levels), and state whether Break disables it.
- Talent Tree (Levels 10, 15, 20, 25): Provide concise, balanced left vs. right build pivots (Level 10 minor utility/stats, Level 15 tempo/skill tweaks, Level 20 mid-late scaling, Level 25 impactful capstone choices).
- Ensure Q, W, E, and R form a cohesive gameplay loop with clear counterplay and synergies.
- Keep lore grounded in Dota 2's mythic tone (concise 1-2 paragraphs) and write 3 punchy, memorable voice lines.
- Populate "visuals" with a cohesive 1-sentence artCaption describing the hero's look and weapons plus primaryColor and secondaryColor hex codes matching the hero's theme.
- Strictly honor any "Avoid / Originality Notes" provided by the user so the blueprint never copies existing hero kits or unwanted tropes.
- Output ONLY a single valid JSON object matching the required schema.`;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please verify your API key in Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isTransientError(err: unknown): boolean {
  const status = (err as { status?: number })?.status;
  if (typeof status === 'number' && (status === 429 || status >= 500)) {
    return true;
  }
  const msg = String((err as Error)?.message ?? '').toLowerCase();
  return (
    msg.includes('timeout') ||
    msg.includes('econnreset') ||
    msg.includes('temporarily unavailable') ||
    msg.includes('503') ||
    msg.includes('502')
  );
}

async function callGeminiHeroJson(
  ai: GoogleGenAI,
  input: string,
  systemInstruction: string
): Promise<string> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: MODEL_ID,
        input,
        system_instruction: systemInstruction,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: HERO_BLUEPRINT_JSON_SCHEMA as unknown as Record<string, unknown>,
        },
        store: false,
      });

      const text = interaction.output_text?.trim();
      if (!text) {
        throw new Error('Model returned an empty response.');
      }
      return text;
    } catch (err) {
      lastErr = err;
      console.error(`[forge-hero] Gemini attempt ${attempt + 1} failed:`, err);
      if (attempt === 0 && isTransientError(err)) {
        await sleep(800);
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

function tryParseAndValidate(rawText: string) {
  const candidate = extractJsonCandidate(rawText);
  try {
    const parsed = JSON.parse(candidate) as unknown;
    return validateHeroBlueprint(parsed);
  } catch (parseErr) {
    return {
      valid: false as const,
      errors: [`JSON syntax error: ${(parseErr as Error).message}`],
    };
  }
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/forge-hero', async (req, res) => {
    const concept = typeof req.body?.concept === 'string' ? req.body.concept.trim() : '';
    const avoidNotes =
      typeof req.body?.avoidNotes === 'string' ? req.body.avoidNotes.trim() : '';

    if (!concept) {
      res.status(400).json({ error: 'Please provide a hero concept before forging.' });
      return;
    }
    if (concept.length > 1200) {
      res.status(400).json({ error: 'Hero concept is too long (maximum 1,200 characters).' });
      return;
    }

    let ai: GoogleGenAI;
    try {
      ai = getGeminiClient();
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
      return;
    }

    const userPromptParts = [
      `Design a complete, original Patch 7.41+ Dota 2 hero blueprint for the following concept:`,
      `Concept: ${concept}`,
    ];
    if (avoidNotes) {
      userPromptParts.push(`Avoid / Originality Notes: ${avoidNotes}`);
    }
    userPromptParts.push(
      `Return strictly valid JSON with all required fields: name, title, primaryAttribute, attackType, faction, complexity (1-3), roles (2-4), baseStats (str, agi, int as "base + gain", moveSpeed 270-340, armor, attackRange 150-700), visuals, innate, talents (4 tiers for levels 10, 15, 20, 25), abilities (4 in order Q, W, E, R with distinct iconArt), aghanims (shard, scepter), lore, and voiceLines (3).`
    );

    try {
      const firstRaw = await callGeminiHeroJson(
        ai,
        userPromptParts.join('\n\n'),
        HERO_DESIGNER_SYSTEM_INSTRUCTION
      );

      const firstCheck = tryParseAndValidate(firstRaw);
      if (firstCheck.valid && firstCheck.hero) {
        res.json({ hero: firstCheck.hero, repaired: false });
        return;
      }

      // JSON repair / retry fallback pass
      const repairPrompt = [
        `The previous Dota 2 hero JSON blueprint failed strict schema validation.`,
        `Validation errors to fix:`,
        ...firstCheck.errors.map((e) => `- ${e}`),
        ``,
        `Original concept: ${concept}`,
        avoidNotes ? `Avoid / Originality Notes: ${avoidNotes}` : '',
        ``,
        `Malformed JSON output to repair:`,
        firstRaw,
        ``,
        `Repair and return ONLY a single strictly valid JSON object conforming to the schema with every constraint satisfied.`,
      ]
        .filter(Boolean)
        .join('\n');

      const repairedRaw = await callGeminiHeroJson(
        ai,
        repairPrompt,
        HERO_DESIGNER_SYSTEM_INSTRUCTION
      );

      const secondCheck = tryParseAndValidate(repairedRaw);
      if (secondCheck.valid && secondCheck.hero) {
        res.json({ hero: secondCheck.hero, repaired: true });
        return;
      }

      res.status(502).json({
        error: 'The hero blueprint could not pass schema validation after automatic repair.',
        details: secondCheck.errors.join(' '),
      });
    } catch (err) {
      const errorObj = err as { status?: number; message?: string };
      const message = errorObj?.message || 'Unexpected error while forging hero blueprint.';

      if (
        errorObj?.status === 403 ||
        message.includes('PERMISSION_DENIED') ||
        message.includes('API_KEY_INVALID')
      ) {
        res.status(403).json({
          error:
            'Gemini API authentication failed. Please verify your API key in Settings > Secrets.',
        });
        return;
      }

      if (errorObj?.status === 429 || message.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error:
            'Gemini API rate limit reached. Wait a moment and retry, or check your API quota in Settings > Secrets.',
        });
        return;
      }

      res.status(500).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dota2-Hero-Forge server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
