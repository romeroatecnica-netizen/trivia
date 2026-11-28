import {isSupportedLang} from '../config/seo';
import type {CategoryKey, LangCode, RoundRecord, StoredProfile} from '../types/quiz';

const STORAGE_KEY = 'blitzquizcue_profile_v1';

export function detectBrowserLang(): LangCode {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (isSupportedLang(queryLang)) return queryLang;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredProfile>;
      if (isSupportedLang(parsed.lang)) return parsed.lang;
    }
  } catch {
    // ignore storage errors
  }

  const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const entry of navLangs) {
    if (!entry) continue;
    const base = entry.toLowerCase().split('-')[0];
    if (isSupportedLang(base)) return base;
  }
  return 'en';
}

export function getDefaultProfile(): StoredProfile {
  return {
    playerName: '',
    lang: detectBrowserLang(),
    soundEnabled: true,
    bestByCategory: {},
    maxStreakEver: 0,
    history: [],
    notes: '',
  };
}

export function loadProfile(): StoredProfile {
  const fallback = getDefaultProfile();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StoredProfile>;
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    const resolvedLang = isSupportedLang(urlLang)
      ? urlLang
      : isSupportedLang(parsed.lang)
        ? parsed.lang
        : fallback.lang;

    return {
      playerName: typeof parsed.playerName === 'string' ? parsed.playerName.slice(0, 24) : '',
      lang: resolvedLang,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      bestByCategory: parsed.bestByCategory && typeof parsed.bestByCategory === 'object' ? parsed.bestByCategory : {},
      maxStreakEver: typeof parsed.maxStreakEver === 'number' ? Math.max(0, parsed.maxStreakEver) : 0,
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 60) : [],
      notes: typeof parsed.notes === 'string' ? parsed.notes : '',
    };
  } catch {
    return fallback;
  }
}

export function saveProfile(profile: StoredProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore quota errors
  }
}

export function recordRoundInProfile(profile: StoredProfile, record: RoundRecord): StoredProfile {
  const prevBest = profile.bestByCategory[record.category] ?? {
    bestPoints: 0,
    bestCorrect: 0,
    fastestSeconds: null,
    roundsPlayed: 0,
  };

  const nextBest = {
    bestPoints: Math.max(prevBest.bestPoints, record.points),
    bestCorrect: Math.max(prevBest.bestCorrect, record.correct),
    fastestSeconds:
      record.correct > 0
        ? prevBest.fastestSeconds === null
          ? record.seconds
          : Math.min(prevBest.fastestSeconds, record.seconds)
        : prevBest.fastestSeconds,
    roundsPlayed: prevBest.roundsPlayed + 1,
  };

  const next: StoredProfile = {
    ...profile,
    maxStreakEver: Math.max(profile.maxStreakEver, record.bestStreak),
    bestByCategory: {
      ...profile.bestByCategory,
      [record.category]: nextBest,
    },
    history: [record, ...profile.history].slice(0, 50),
  };
  saveProfile(next);
  return next;
}

export function exportProfileJson(profile: StoredProfile): void {
  const payload = {
    app: 'BlitzQuizCue',
    exportedAt: new Date().toISOString(),
    data: profile,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {type: 'application/json'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `blitzquizcue-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const VALID_CATEGORIES: CategoryKey[] = ['all', 'science', 'history', 'geography', 'arts', 'tech'];

export function parseImportedProfileJson(rawText: string): StoredProfile | null {
  try {
    const parsed = JSON.parse(rawText) as {data?: Partial<StoredProfile>} & Partial<StoredProfile>;
    const source = parsed && typeof parsed === 'object' && parsed.data ? parsed.data : parsed;
    if (!source || typeof source !== 'object') return null;

    const cleanBest: StoredProfile['bestByCategory'] = {};
    if (source.bestByCategory && typeof source.bestByCategory === 'object') {
      for (const cat of VALID_CATEGORIES) {
        const entry = source.bestByCategory[cat];
        if (entry && typeof entry === 'object') {
          cleanBest[cat] = {
            bestPoints: Math.max(0, Number(entry.bestPoints) || 0),
            bestCorrect: Math.max(0, Number(entry.bestCorrect) || 0),
            fastestSeconds:
              entry.fastestSeconds === null || entry.fastestSeconds === undefined
                ? null
                : Math.max(0.1, Number(entry.fastestSeconds) || 0),
            roundsPlayed: Math.max(0, Number(entry.roundsPlayed) || 0),
          };
        }
      }
    }

    const cleanHistory: RoundRecord[] = Array.isArray(source.history)
      ? source.history
          .filter((item) => item && typeof item === 'object' && VALID_CATEGORIES.includes(item.category))
          .slice(0, 50)
          .map((item) => ({
            id: String(item.id || `${Date.now()}-${Math.random()}`),
            timestamp: Number(item.timestamp) || Date.now(),
            category: item.category,
            duration: item.duration === 30 || item.duration === 45 || item.duration === 60 ? item.duration : 45,
            correct: Math.max(0, Number(item.correct) || 0),
            wrong: Math.max(0, Number(item.wrong) || 0),
            total: Math.max(1, Number(item.total) || 10),
            seconds: Math.max(0.1, Number(item.seconds) || 45),
            points: Math.max(0, Number(item.points) || 0),
            bestStreak: Math.max(0, Number(item.bestStreak) || 0),
            outcome:
              item.outcome === 'win' || item.outcome === 'loss' || item.outcome === 'tie'
                ? item.outcome
                : 'solo',
            opponentName: typeof item.opponentName === 'string' ? item.opponentName.slice(0, 24) : undefined,
            opponentCorrect:
              typeof item.opponentCorrect === 'number' ? Math.max(0, item.opponentCorrect) : undefined,
            opponentSeconds:
              typeof item.opponentSeconds === 'number' ? Math.max(0.1, item.opponentSeconds) : undefined,
          }))
      : [];

    const imported: StoredProfile = {
      playerName: typeof source.playerName === 'string' ? source.playerName.slice(0, 24) : '',
      lang: isSupportedLang(source.lang) ? source.lang : detectBrowserLang(),
      soundEnabled: typeof source.soundEnabled === 'boolean' ? source.soundEnabled : true,
      bestByCategory: cleanBest,
      maxStreakEver: Math.max(0, Number(source.maxStreakEver) || 0),
      history: cleanHistory,
      notes: typeof source.notes === 'string' ? source.notes.slice(0, 8000) : '',
    };
    saveProfile(imported);
    return imported;
  } catch {
    return null;
  }
}
