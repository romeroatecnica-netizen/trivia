import type {CategoryKey, ChallengePayload, LangCode, RoundDuration} from '../types/quiz';

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function encodeChallengePayload(payload: ChallengePayload): string {
  const compact = [
    payload.v,
    payload.c,
    payload.d,
    payload.ids.join(','),
    payload.n.trim().slice(0, 24) || 'Player',
    payload.a,
    payload.m,
    Number(payload.t.toFixed(1)),
    payload.s,
    payload.k,
  ];
  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  return bytesToBase64Url(bytes);
}

const VALID_CATEGORIES: CategoryKey[] = ['all', 'science', 'history', 'geography', 'arts', 'tech'];
const VALID_DURATIONS: RoundDuration[] = [30, 45, 60];

export function decodeChallengePayload(token: string): ChallengePayload | null {
  try {
    const clean = token.trim();
    if (!clean) return null;
    const bytes = base64UrlToBytes(clean);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!Array.isArray(parsed) || parsed.length < 10) return null;

    const [v, c, d, idsRaw, n, a, m, t, s, k] = parsed;
    if (v !== 1) return null;
    if (!VALID_CATEGORIES.includes(c)) return null;
    if (!VALID_DURATIONS.includes(d)) return null;
    if (typeof idsRaw !== 'string' || !idsRaw.length) return null;
    const ids = idsRaw.split(',').filter(Boolean);
    if (ids.length === 0 || ids.length > 20) return null;

    return {
      v: 1,
      c,
      d,
      ids,
      n: typeof n === 'string' && n.trim() ? n.trim().slice(0, 24) : 'Player',
      a: Math.max(0, Math.min(ids.length, Number(a) || 0)),
      m: Math.max(1, Math.min(20, Number(m) || ids.length)),
      t: Math.max(0.1, Math.min(60, Number(t) || d)),
      s: Math.max(0, Number(s) || 0),
      k: Math.max(0, Number(k) || 0),
    };
  } catch {
    return null;
  }
}

export function extractChallengeFromHash(hash: string): ChallengePayload | null {
  if (!hash) return null;
  const normalized = hash.startsWith('#') ? hash.slice(1) : hash;
  const params = new URLSearchParams(normalized);
  const raw = params.get('q');
  if (!raw) return null;
  return decodeChallengePayload(raw);
}

export function buildChallengeUrl(payload: ChallengePayload, lang: LangCode): string {
  const token = encodeChallengePayload(payload);
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://blitzquizcue.bastelar.com';
  const pathname =
    typeof window !== 'undefined' && window.location?.pathname ? window.location.pathname : '/';
  const langQuery = lang === 'en' ? '' : `?lang=${lang}`;
  return `${origin}${pathname}${langQuery}#q=${token}`;
}

export function buildWhatsAppChallengeHref(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
