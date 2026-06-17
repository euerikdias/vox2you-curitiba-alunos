'use client';
import { useEffect, useState } from 'react';

export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_term',
  'utm_campaign',
  'utm_content',
  'fbclid',
  'gclid',
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmData = Record<UtmKey, string>;

const empty: UtmData = UTM_KEYS.reduce(
  (acc, k) => ({ ...acc, [k]: '' }),
  {} as UtmData,
);

export function useUtmCapture(): UtmData {
  const [utms, setUtms] = useState<UtmData>(empty);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const next: UtmData = { ...empty };
    UTM_KEYS.forEach((k) => {
      const v = params.get(k);
      if (v) next[k] = v;
    });
    setUtms(next);
  }, []);

  return utms;
}
