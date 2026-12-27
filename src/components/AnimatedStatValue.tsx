import { useEffect, useState } from 'react';

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function getDecimalPlaces(numStr: string): number {
  const dotIdx = numStr.indexOf('.');
  return dotIdx === -1 ? 0 : numStr.length - dotIdx - 1;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface AnimatedStatValueProps {
  /** Target formatted string: either "<base> + <gain>" (e.g. "21 + 2.4") or numeric string (e.g. "315", "3.2", "-1"). */
  value: string;
  /** Increments each time a new hero is forged. 0 means initial/hydrated render (no count-up). */
  animateKey: number;
  /** Optional stagger delay in milliseconds for cascading left-to-right count-up. */
  delayMs?: number;
  /** Animation duration in milliseconds. */
  durationMs?: number;
}

export function AnimatedStatValue({
  value,
  animateKey,
  delayMs = 0,
  durationMs = 1200,
}: AnimatedStatValueProps) {
  const [displayValue, setDisplayValue] = useState<string>(value);

  useEffect(() => {
    if (animateKey === 0 || prefersReducedMotion()) {
      setDisplayValue(value);
      return;
    }

    // Match "<base> + <gain>" attribute format
    const gainMatch = value.trim().match(/^(-?\d+(?:\.\d+)?)\s*\+\s*(-?\d+(?:\.\d+)?)$/);
    // Match plain numeric format (move speed, armor, attack range)
    const numericMatch = !gainMatch ? value.trim().match(/^(-?\d+(?:\.\d+)?)$/) : null;

    if (!gainMatch && !numericMatch) {
      setDisplayValue(value);
      return;
    }

    let rafId = 0;
    const startTime = performance.now() + delayMs;

    if (gainMatch) {
      const targetBase = Number(gainMatch[1]);
      const targetGain = Number(gainMatch[2]);
      const baseDecimals = getDecimalPlaces(gainMatch[1]);
      const gainDecimals = getDecimalPlaces(gainMatch[2]);

      setDisplayValue(
        `${(0).toFixed(baseDecimals)} + ${(0).toFixed(gainDecimals)}`
      );

      const tick = (now: number) => {
        if (now < startTime) {
          rafId = requestAnimationFrame(tick);
          return;
        }
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = easeOutCubic(progress);

        const currentBase = targetBase * eased;
        const currentGain = targetGain * eased;

        if (progress >= 1) {
          setDisplayValue(value);
        } else {
          setDisplayValue(
            `${currentBase.toFixed(baseDecimals)} + ${currentGain.toFixed(gainDecimals)}`
          );
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }

    if (numericMatch) {
      const targetNum = Number(numericMatch[1]);
      const decimals = getDecimalPlaces(numericMatch[1]);

      setDisplayValue((0).toFixed(decimals));

      const tick = (now: number) => {
        if (now < startTime) {
          rafId = requestAnimationFrame(tick);
          return;
        }
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = easeOutCubic(progress);

        if (progress >= 1) {
          setDisplayValue(value);
        } else {
          const current = targetNum * eased;
          const formatted =
            decimals === 0 ? String(Math.round(current)) : current.toFixed(decimals);
          setDisplayValue(formatted === '-0' ? '0' : formatted);
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }
  }, [value, animateKey, delayMs, durationMs]);

  return <>{displayValue}</>;
}
