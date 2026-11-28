import {useCallback, useEffect, useState} from 'react';
import {AdSlot} from './components/AdSlot';
import {AffiliateGear} from './components/AffiliateGear';
import {Header} from './components/Header';
import {QuizArena} from './components/QuizArena';
import {RecordsPanel} from './components/RecordsPanel';
import {SeoEditorialSection} from './components/SeoEditorialSection';
import {applySeoToDocument, CANONICAL_ORIGIN, SUPPORTED_LANGUAGES} from './config/seo';
import {EDITORIAL_TRANSLATIONS} from './i18n/editorial';
import {UI_TRANSLATIONS} from './i18n/translations';
import type {ChallengePayload, LangCode, RoundRecord, StoredProfile} from './types/quiz';
import {extractChallengeFromHash} from './utils/challengeCodec';
import {getDefaultProfile, loadProfile, recordRoundInProfile, saveProfile} from './utils/storage';

export default function App() {
  const [profile, setProfile] = useState<StoredProfile>(() => loadProfile());
  const [incomingChallenge, setIncomingChallenge] = useState<ChallengePayload | null>(() =>
    typeof window !== 'undefined' ? extractChallengeFromHash(window.location.hash) : null,
  );

  const lang = profile.lang;
  const t = UI_TRANSLATIONS[lang];
  const editorial = EDITORIAL_TRANSLATIONS[lang];

  // Keep SEO head tags, canonical, hreflang, dir="rtl", and JSON-LD synced with selected language
  useEffect(() => {
    applySeoToDocument({
      lang,
      title: t.seoTitle,
      description: t.seoDescription,
      howToName: editorial.howToName,
      howToDescription: editorial.howToDescription,
      howToSteps: editorial.howToSteps,
      faqs: editorial.faqs,
    });
  }, [lang, t.seoTitle, t.seoDescription, editorial]);

  // Listen to hashchange so opening a new #q=... challenge link loads immediately
  useEffect(() => {
    const onHashChange = () => {
      const parsed = extractChallengeFromHash(window.location.hash);
      if (parsed) {
        setIncomingChallenge(parsed);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleChangeLang = useCallback((nextLang: LangCode) => {
    setProfile((prev) => {
      const updated = {...prev, lang: nextLang};
      saveProfile(updated);
      return updated;
    });
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState(null, '', url.toString());
    }
  }, []);

  const handleChangePlayerName = useCallback((name: string) => {
    setProfile((prev) => {
      const updated = {...prev, playerName: name.slice(0, 24)};
      saveProfile(updated);
      return updated;
    });
  }, []);

  const handleToggleSound = useCallback(() => {
    setProfile((prev) => {
      const updated = {...prev, soundEnabled: !prev.soundEnabled};
      saveProfile(updated);
      return updated;
    });
  }, []);

  const handleRecordRound = useCallback((record: RoundRecord) => {
    setProfile((prev) => recordRoundInProfile(prev, record));
  }, []);

  const handleUpdateNotes = useCallback((notes: string) => {
    setProfile((prev) => {
      const updated = {...prev, notes};
      saveProfile(updated);
      return updated;
    });
  }, []);

  const handleImportProfile = useCallback((next: StoredProfile) => {
    setProfile(next);
  }, []);

  const handleResetProfile = useCallback(() => {
    const fresh = getDefaultProfile();
    fresh.lang = profile.lang;
    saveProfile(fresh);
    setProfile(fresh);
  }, [profile.lang]);

  const handleClearIncomingChallenge = useCallback(() => {
    setIncomingChallenge(null);
    if (typeof window !== 'undefined' && window.location.hash.includes('q=')) {
      const cleanUrl = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, '', cleanUrl);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      <Header
        lang={lang}
        onChangeLang={handleChangeLang}
        navLabels={{
          play: t.navPlay,
          challenge: t.navChallenge,
          records: t.navRecords,
          guide: t.navGuide,
        }}
      />

      <main className="flex-1">
        <QuizArena
          lang={lang}
          t={t}
          playerName={profile.playerName}
          onChangePlayerName={handleChangePlayerName}
          soundEnabled={profile.soundEnabled}
          onToggleSound={handleToggleSound}
          incomingChallenge={incomingChallenge}
          onClearIncomingChallenge={handleClearIncomingChallenge}
          onRecordRound={handleRecordRound}
        />

        {/* Media.net Ad Slot 1: Between Quiz/Comparison Arena and Records/SEO Guide */}
        <AdSlot slotId="medianet-blitzquizcue-mid" label={t.adLabel} />

        <RecordsPanel
          profile={profile}
          t={t}
          onUpdateNotes={handleUpdateNotes}
          onImportProfile={handleImportProfile}
          onResetProfile={handleResetProfile}
        />

        <AffiliateGear
          heading={t.affiliateHeading}
          disclosure={t.affiliateDisclosure}
          items={t.affiliateItems}
        />

        <SeoEditorialSection
          editorial={editorial}
          transparentNotice={t.transparentNotice}
        />

        {/* Media.net Ad Slot 2: Bottom of page before footer */}
        <AdSlot slotId="medianet-blitzquizcue-bottom" label={t.adLabel} />
      </main>

      <footer className="no-print border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <span className="font-bold text-slate-800">BlitzQuizCue</span> · {t.footerLinksNote}
          </div>
          <nav aria-label="Language versions" className="flex flex-wrap items-center gap-3">
            {SUPPORTED_LANGUAGES.map((item) => {
              const href = item.code === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${item.code}`;
              return (
                <a
                  key={item.code}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleChangeLang(item.code);
                  }}
                  className={`hover:text-indigo-800 hover:underline underline-offset-4 ${
                    item.code === lang ? 'font-bold text-indigo-800' : ''
                  }`}
                >
                  {item.nativeLabel}
                </a>
              );
            })}
          </nav>
        </div>
      </footer>
    </div>
  );
}
