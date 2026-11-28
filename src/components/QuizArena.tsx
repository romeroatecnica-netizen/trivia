import {
  Check,
  Copy,
  Flame,
  MessageCircle,
  Play,
  Printer,
  RotateCcw,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {pickRoundQuestions, ROUND_QUESTION_COUNT} from '../data/questions';
import type {UiStrings} from '../i18n/translations';
import type {
  AnsweredItem,
  CategoryKey,
  ChallengePayload,
  DuelOutcome,
  GameState,
  LangCode,
  QuizQuestion,
  RoundDuration,
  RoundRecord,
} from '../types/quiz';
import {buildChallengeUrl, buildWhatsAppChallengeHref} from '../utils/challengeCodec';
import {playCorrectFx, playRoundEndFx, playWrongFx} from '../utils/soundFx';
import {BlitzQuizSvg} from './BlitzQuizSvg';

interface QuizArenaProps {
  lang: LangCode;
  t: UiStrings;
  playerName: string;
  onChangePlayerName: (name: string) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  incomingChallenge: ChallengePayload | null;
  onClearIncomingChallenge: () => void;
  onRecordRound: (record: RoundRecord) => void;
}

const CATEGORIES: CategoryKey[] = ['all', 'science', 'history', 'geography', 'arts', 'tech'];
const DURATIONS: RoundDuration[] = [30, 45, 60];

function getStreakMultiplier(streak: number): number {
  if (streak <= 0) return 1.0;
  if (streak === 1) return 1.25;
  if (streak === 2) return 1.5;
  if (streak === 3) return 2.0;
  if (streak === 4) return 2.5;
  return 3.0;
}

function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ''));
}

export function QuizArena({
  lang,
  t,
  playerName,
  onChangePlayerName,
  soundEnabled,
  onToggleSound,
  incomingChallenge,
  onClearIncomingChallenge,
  onRecordRound,
}: QuizArenaProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>(
    incomingChallenge?.c ?? 'all',
  );
  const [selectedDuration, setSelectedDuration] = useState<RoundDuration>(
    incomingChallenge?.d ?? 45,
  );

  // Active duel opponent if playing an incoming challenge
  const [activeChallenge, setActiveChallenge] = useState<ChallengePayload | null>(null);
  const [roundQuestions, setRoundQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answered, setAnswered] = useState<AnsweredItem[]>([]);

  // Scoring & streak state
  const [points, setPoints] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  // Timer state (high-accuracy elapsed tracking excluding brief 450ms reveal pause)
  const [timeLeft, setTimeLeft] = useState<number>(45);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [feedback, setFeedback] = useState<{
    selectedIndex: number;
    isCorrect: boolean;
    pointsEarned: number;
    speedBonus: number;
    fact: string;
  } | null>(null);

  const [copiedUrl, setCopiedUrl] = useState(false);
  const [showReview, setShowReview] = useState(false);

  // Timing refs
  const activeElapsedMsRef = useRef<number>(0);
  const lastTickRef = useRef<number>(0);
  const questionStartMsRef = useRef<number>(0);
  const feedbackTimerRef = useRef<number | null>(null);
  const isPausedForFeedbackRef = useRef<boolean>(false);

  // Sync setup selectors when a new incoming challenge arrives via hash
  useEffect(() => {
    if (incomingChallenge && gameState === 'TITLE_MENU') {
      setSelectedCategory(incomingChallenge.c);
      setSelectedDuration(incomingChallenge.d);
    }
  }, [incomingChallenge, gameState]);

  const finishRound = useCallback(
    (
      finalAnswered: AnsweredItem[],
      finalPoints: number,
      finalBestStreak: number,
      finalSecondsRaw: number,
      questions: QuizQuestion[],
      category: CategoryKey,
      duration: RoundDuration,
      challengeOpponent: ChallengePayload | null,
    ) => {
      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current);
        feedbackTimerRef.current = null;
      }
      isPausedForFeedbackRef.current = false;
      setFeedback(null);

      const clampedSeconds = Math.max(0.5, Math.min(duration, Number(finalSecondsRaw.toFixed(1))));
      const correctCount = finalAnswered.filter((a) => a.isCorrect).length;
      const wrongCount = finalAnswered.filter((a) => !a.isCorrect).length;

      let outcome: DuelOutcome = 'solo';
      if (challengeOpponent) {
        if (correctCount > challengeOpponent.a) {
          outcome = 'win';
        } else if (correctCount < challengeOpponent.a) {
          outcome = 'loss';
        } else if (clampedSeconds < challengeOpponent.t) {
          outcome = 'win';
        } else if (clampedSeconds > challengeOpponent.t) {
          outcome = 'loss';
        } else {
          outcome = 'tie';
        }
      }

      setElapsedSeconds(clampedSeconds);
      setTimeLeft(Math.max(0, Number((duration - clampedSeconds).toFixed(1))));
      setGameState('ROUND_SUMMARY');
      setShowReview(false);
      setCopiedUrl(false);

      playRoundEndFx(outcome === 'win' || correctCount >= Math.ceil(questions.length * 0.7), soundEnabled);

      onRecordRound({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: Date.now(),
        category,
        duration,
        correct: correctCount,
        wrong: wrongCount,
        total: questions.length,
        seconds: clampedSeconds,
        points: finalPoints,
        bestStreak: finalBestStreak,
        outcome,
        opponentName: challengeOpponent?.n,
        opponentCorrect: challengeOpponent?.a,
        opponentSeconds: challengeOpponent?.t,
      });
    },
    [onRecordRound, soundEnabled],
  );

  const startRound = useCallback(
    (challengeToPlay: ChallengePayload | null) => {
      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current);
        feedbackTimerRef.current = null;
      }

      const category = challengeToPlay ? challengeToPlay.c : selectedCategory;
      const duration = challengeToPlay ? challengeToPlay.d : selectedDuration;
      const questions = pickRoundQuestions(category, challengeToPlay?.ids);

      setSelectedCategory(category);
      setSelectedDuration(duration);
      setActiveChallenge(challengeToPlay);
      setRoundQuestions(questions);
      setCurrentIdx(0);
      setAnswered([]);
      setPoints(0);
      setStreak(0);
      setBestStreak(0);
      setTimeLeft(duration);
      setElapsedSeconds(0);
      setFeedback(null);
      setShowReview(false);
      setCopiedUrl(false);

      activeElapsedMsRef.current = 0;
      lastTickRef.current = performance.now();
      questionStartMsRef.current = 0;
      isPausedForFeedbackRef.current = false;

      setGameState('PLAYING');
    },
    [selectedCategory, selectedDuration],
  );

  // High-precision timer loop during PLAYING
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    lastTickRef.current = performance.now();
    const interval = window.setInterval(() => {
      const now = performance.now();
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;

      if (isPausedForFeedbackRef.current) return;

      activeElapsedMsRef.current += delta;
      const elapsedSec = activeElapsedMsRef.current / 1000;
      const remaining = Math.max(0, selectedDuration - elapsedSec);

      setElapsedSeconds(elapsedSec);
      setTimeLeft(remaining);

      if (remaining <= 0) {
        window.clearInterval(interval);
        finishRound(
          answered,
          points,
          bestStreak,
          selectedDuration,
          roundQuestions,
          selectedCategory,
          selectedDuration,
          activeChallenge,
        );
      }
    }, 80);

    return () => window.clearInterval(interval);
  }, [
    gameState,
    selectedDuration,
    answered,
    points,
    bestStreak,
    roundQuestions,
    selectedCategory,
    activeChallenge,
    finishRound,
  ]);

  const currentQuestion = roundQuestions[currentIdx] ?? null;

  const advanceOrFinish = useCallback(
    (
      nextAnswered: AnsweredItem[],
      nextPoints: number,
      nextBestStreak: number,
      elapsedAtAnswer: number,
    ) => {
      isPausedForFeedbackRef.current = false;
      setFeedback(null);

      if (currentIdx + 1 >= roundQuestions.length || elapsedAtAnswer >= selectedDuration) {
        finishRound(
          nextAnswered,
          nextPoints,
          nextBestStreak,
          elapsedAtAnswer,
          roundQuestions,
          selectedCategory,
          selectedDuration,
          activeChallenge,
        );
      } else {
        setCurrentIdx((idx) => idx + 1);
        questionStartMsRef.current = activeElapsedMsRef.current;
      }
    },
    [
      currentIdx,
      roundQuestions,
      selectedDuration,
      finishRound,
      selectedCategory,
      activeChallenge,
    ],
  );

  const handleAnswer = useCallback(
    (optionIndex: number) => {
      if (gameState !== 'PLAYING' || !currentQuestion || feedback !== null) return;

      const nowElapsedMs = activeElapsedMsRef.current;
      const responseSec = Math.max(0.2, (nowElapsedMs - questionStartMsRef.current) / 1000);
      const isCorrect = optionIndex === currentQuestion.correctIndex;

      const nextStreak = isCorrect ? streak + 1 : 0;
      const nextBestStreak = Math.max(bestStreak, nextStreak);
      const mult = getStreakMultiplier(isCorrect ? streak : 0);

      let speedBonus = 0;
      let pointsEarned = 0;
      if (isCorrect) {
        if (responseSec <= 1.5) speedBonus = 60;
        else if (responseSec <= 2.5) speedBonus = 45;
        else if (responseSec <= 4.0) speedBonus = 25;
        else speedBonus = 10;
        pointsEarned = Math.round((100 + speedBonus) * mult);
        playCorrectFx(nextStreak, soundEnabled);
      } else {
        playWrongFx(soundEnabled);
      }

      const item: AnsweredItem = {
        questionId: currentQuestion.id,
        selectedIndex: optionIndex,
        correctIndex: currentQuestion.correctIndex,
        isCorrect,
        pointsEarned,
        speedBonus,
        responseSeconds: Number(responseSec.toFixed(1)),
      };

      const nextAnswered = [...answered, item];
      const nextPoints = points + pointsEarned;

      setAnswered(nextAnswered);
      setPoints(nextPoints);
      setStreak(nextStreak);
      setBestStreak(nextBestStreak);

      isPausedForFeedbackRef.current = true;
      setFeedback({
        selectedIndex: optionIndex,
        isCorrect,
        pointsEarned,
        speedBonus,
        fact: currentQuestion.translations[lang].fact,
      });

      const elapsedAtAnswer = nowElapsedMs / 1000;
      feedbackTimerRef.current = window.setTimeout(() => {
        advanceOrFinish(nextAnswered, nextPoints, nextBestStreak, elapsedAtAnswer);
      }, 480);
    },
    [
      gameState,
      currentQuestion,
      feedback,
      streak,
      bestStreak,
      soundEnabled,
      answered,
      points,
      lang,
      advanceOrFinish,
    ],
  );

  // Keyboard shortcuts (1-4 and A-D) during PLAYING
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      const key = e.key.toLowerCase();
      if (key === '1' || key === 'a') handleAnswer(0);
      else if (key === '2' || key === 'b') handleAnswer(1);
      else if (key === '3' || key === 'c') handleAnswer(2);
      else if (key === '4' || key === 'd') handleAnswer(3);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, handleAnswer]);

  // Build shareable challenge payload for the finished round
  const sharePayload: ChallengePayload | null = useMemo(() => {
    if (gameState !== 'ROUND_SUMMARY' || roundQuestions.length === 0) return null;
    const correctCount = answered.filter((a) => a.isCorrect).length;
    return {
      v: 1,
      c: selectedCategory,
      d: selectedDuration,
      ids: roundQuestions.map((q) => q.id),
      n: playerName.trim() || 'Player',
      a: correctCount,
      m: roundQuestions.length,
      t: Number(elapsedSeconds.toFixed(1)),
      s: points,
      k: bestStreak,
    };
  }, [
    gameState,
    roundQuestions,
    answered,
    selectedCategory,
    selectedDuration,
    playerName,
    elapsedSeconds,
    points,
    bestStreak,
  ]);

  const shareUrl = useMemo(() => {
    if (!sharePayload) return '';
    return buildChallengeUrl(sharePayload, lang);
  }, [sharePayload, lang]);

  const whatsAppHref = useMemo(() => {
    if (!sharePayload || !shareUrl) return '#';
    const catName = t.categories[selectedCategory];
    const msg = activeChallenge
      ? formatTemplate(t.whatsAppRematchMsg, {
          correct: sharePayload.a,
          total: sharePayload.m,
          seconds: sharePayload.t.toFixed(1),
          oppCorrect: activeChallenge.a,
          oppSeconds: activeChallenge.t.toFixed(1),
          url: shareUrl,
        })
      : formatTemplate(t.whatsAppChallengeMsg, {
          correct: sharePayload.a,
          total: sharePayload.m,
          seconds: sharePayload.t.toFixed(1),
          category: catName,
          duration: selectedDuration,
          url: shareUrl,
        });
    return buildWhatsAppChallengeHref(msg);
  }, [sharePayload, shareUrl, t, selectedCategory, activeChallenge, selectedDuration]);

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2400);
    } catch {
      // Fallback copy via temporary input if clipboard API unavailable
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2400);
    }
  };

  const correctCount = answered.filter((a) => a.isCorrect).length;
  const wrongCount = answered.filter((a) => !a.isCorrect).length;
  const activeMultiplier = getStreakMultiplier(streak);

  return (
    <section id="play" className="mx-auto max-w-6xl px-4 pt-6 pb-4 sm:px-6">
      {/* Hero Headline (kept compact and high-impact above the game card) */}
      <div className="no-print mb-5 max-w-3xl">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl font-display text-balance">
          {t.heroTitle}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          {t.heroSubtitle}
        </p>
      </div>

      {/* Main Game Workspace Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 print-surface">
        {gameState === 'TITLE_MENU' && (
          <div className="space-y-6">
            {/* Incoming Challenge Banner if #q=... is present */}
            {incomingChallenge && (
              <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-800">
                      <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.incomingChallengeTitle}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                      {formatTemplate(t.incomingChallengeDesc, {
                        name: incomingChallenge.n,
                        correct: incomingChallenge.a,
                        total: incomingChallenge.m,
                        seconds: incomingChallenge.t.toFixed(1),
                      })}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 tabular-nums">
                      {t.categories[incomingChallenge.c]} · {incomingChallenge.d}
                      {t.secondsSuffix} · {incomingChallenge.ids.length} Qs
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => startRound(incomingChallenge)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-indigo-800 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-900 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.acceptChallengeBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={onClearIncomingChallenge}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.playOwnRoundBtn}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Category Picker */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.categoryLabel}
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer text-start sm:text-center ${
                        active
                          ? 'border-indigo-800 bg-indigo-800 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {t.categories[cat]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Duration, Player Name & Sound Row */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
              <div className="md:col-span-4">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t.durationLabel}
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {DURATIONS.map((dur) => {
                    const active = selectedDuration === dur;
                    return (
                      <button
                        key={dur}
                        type="button"
                        onClick={() => setSelectedDuration(dur)}
                        className={`min-h-[44px] rounded-lg border px-3 py-2 text-sm font-bold tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'border-amber-600 bg-amber-600 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {dur}
                        {t.secondsSuffix}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="md:col-span-5">
                <label
                  htmlFor="player-name-input"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  {t.playerNameLabel}
                </label>
                <input
                  id="player-name-input"
                  type="text"
                  maxLength={24}
                  value={playerName}
                  onChange={(e) => onChangePlayerName(e.target.value)}
                  placeholder={t.playerNamePlaceholder}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-800"
                />
              </div>

              <div className="md:col-span-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleSound}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {soundEnabled ? (
                    <Volume2 className="h-4 w-4 text-indigo-800 shrink-0" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                  )}
                  <span>{soundEnabled ? t.soundOn : t.soundOff}</span>
                </button>
              </div>
            </div>

            {/* Primary Start CTA */}
            <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-slate-500 tabular-nums">
                {t.categories[selectedCategory]} · {ROUND_QUESTION_COUNT} Qs · {selectedDuration}
                {t.secondsSuffix}
              </div>
              <button
                type="button"
                onClick={() => startRound(null)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-indigo-800 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-900 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.startRoundBtn}</span>
              </button>
            </div>
          </div>
        )}

        {gameState === 'PLAYING' && currentQuestion && (
          <div className="space-y-4">
            {/* Compact HUD Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-1.5">
                  <Timer
                    className={`h-4 w-4 shrink-0 ${timeLeft <= 8 ? 'text-rose-600' : 'text-amber-600'}`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-slate-500">{t.hudTimeLeft}</span>
                  <span
                    className={`text-base font-extrabold tabular-nums ${
                      timeLeft <= 8 ? 'text-rose-600' : 'text-slate-900'
                    }`}
                  >
                    {timeLeft.toFixed(1)}
                    {t.secondsSuffix}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Flame className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-500">{t.hudStreak}</span>
                  <span className="text-base font-extrabold text-amber-700 tabular-nums">
                    {streak} ({activeMultiplier.toFixed(1)}x)
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium text-slate-500">{t.hudScore}</span>
                  <span className="text-base font-extrabold text-indigo-800 tabular-nums">
                    {points.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold tabular-nums">
                  <span className="text-emerald-700">
                    {t.hudCorrect}: {correctCount}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-rose-700">
                    {t.hudWrong}: {wrongCount}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleSound}
                  aria-label={soundEnabled ? t.soundOn : t.soundOff}
                  className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  {soundEnabled ? (
                    <Volume2 className="h-4 w-4 text-indigo-800" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    finishRound(
                      answered,
                      points,
                      bestStreak,
                      elapsedSeconds,
                      roundQuestions,
                      selectedCategory,
                      selectedDuration,
                      activeChallenge,
                    )
                  }
                  className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  {t.quitRoundBtn}
                </button>
              </div>
            </div>

            {/* Static Geometric SVG Progress & Streak Tracker */}
            <BlitzQuizSvg
              mode="play"
              totalQuestions={roundQuestions.length}
              currentIndex={currentIdx}
              answered={answered}
              timeLeft={timeLeft}
              duration={selectedDuration}
              streak={streak}
              multiplier={activeMultiplier}
              labels={{
                timeTrack: t.svgTimeTrack,
                questionTrail: t.svgQuestionTrail,
                streakGauge: t.svgStreakGauge,
              }}
            />

            {/* Active Question & 4 Quick Choices */}
            <div className="pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
                <span>
                  {t.categories[currentQuestion.category]} ·{' '}
                  <span className="tabular-nums">
                    {formatTemplate(t.questionCounter, {
                      current: currentIdx + 1,
                      total: roundQuestions.length,
                    })}
                  </span>
                </span>
                <span>{t.keyboardHint}</span>
              </div>

              <h2 className="mt-2.5 text-lg font-bold leading-snug text-slate-900 sm:text-xl font-display">
                {currentQuestion.translations[lang].q}
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentQuestion.translations[lang].options.map((optionText, idx) => {
                  const keyBadge = String.fromCharCode(65 + idx);
                  let styleClass =
                    'border-slate-200 bg-slate-50 text-slate-900 hover:border-indigo-700 hover:bg-indigo-50/60';
                  if (feedback) {
                    if (idx === currentQuestion.correctIndex) {
                      styleClass = 'border-emerald-600 bg-emerald-50 text-emerald-900';
                    } else if (idx === feedback.selectedIndex && !feedback.isCorrect) {
                      styleClass = 'border-rose-600 bg-rose-50 text-rose-900';
                    } else {
                      styleClass = 'border-slate-200 bg-white text-slate-400';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={feedback !== null}
                      onClick={() => handleAnswer(idx)}
                      className={`flex min-h-[52px] items-center gap-3 rounded-lg border px-4 py-3 text-start text-sm font-semibold transition-colors cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white text-xs font-bold text-slate-700 tabular-nums">
                        {keyBadge}
                      </span>
                      <span className="leading-snug">{optionText}</span>
                    </button>
                  );
                })}
              </div>

              {/* Brief Instant Feedback Strip */}
              <div className="mt-3 min-h-[44px]">
                {feedback && (
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold ${
                      feedback.isCorrect
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-rose-200 bg-rose-50 text-rose-900'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{feedback.isCorrect ? t.feedbackCorrect : t.feedbackWrong}</span>
                      {feedback.isCorrect && (
                        <span className="tabular-nums text-emerald-700">
                          {formatTemplate(t.feedbackSpeedBonus, {
                            points: feedback.pointsEarned,
                            bonus: feedback.speedBonus,
                          })}
                        </span>
                      )}
                      <span className="hidden sm:inline text-slate-600 font-normal">
                        — {feedback.fact}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {gameState === 'ROUND_SUMMARY' && (
          <div id="challenge-share" className="space-y-6">
            {/* Result Header */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl font-display">
                  {activeChallenge
                    ? correctCount > activeChallenge.a ||
                      (correctCount === activeChallenge.a && elapsedSeconds < activeChallenge.t)
                      ? t.summaryTitleWin
                      : correctCount === activeChallenge.a && elapsedSeconds === activeChallenge.t
                        ? t.summaryTitleTie
                        : t.summaryTitleLoss
                    : t.summaryTitleSolo}
                </h2>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm tabular-nums">
                  {activeChallenge
                    ? formatTemplate(t.summarySubtitleDuel, {
                        total: roundQuestions.length,
                        name: activeChallenge.n,
                        category: t.categories[selectedCategory],
                        duration: selectedDuration,
                      })
                    : formatTemplate(t.summarySubtitleSolo, {
                        total: roundQuestions.length,
                        category: t.categories[selectedCategory],
                        duration: selectedDuration,
                      })}
                </p>
              </div>
            </div>

            {/* Key Metric Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                <span className="text-xs font-medium text-slate-500">{t.metricCorrectAnswers}</span>
                <div className="mt-1 text-2xl font-extrabold text-emerald-700 tabular-nums font-display">
                  {correctCount}/{roundQuestions.length}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                <span className="text-xs font-medium text-slate-500">{t.metricSecondsUsed}</span>
                <div className="mt-1 text-2xl font-extrabold text-amber-700 tabular-nums font-display">
                  {elapsedSeconds.toFixed(1)}
                  {t.secondsSuffix}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                <span className="text-xs font-medium text-slate-500">{t.metricTotalPoints}</span>
                <div className="mt-1 text-2xl font-extrabold text-indigo-800 tabular-nums font-display">
                  {points.toLocaleString()}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                <span className="text-xs font-medium text-slate-500">{t.metricBestStreak}</span>
                <div className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums font-display">
                  {bestStreak}x
                </div>
              </div>
            </div>

            {/* Direct Side-by-Side Head-to-Head Comparison (Correct Answers & Seconds) */}
            {activeChallenge && (
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <tr>
                      <th className="px-4 py-2.5 text-start font-semibold">{t.duelTableMetric}</th>
                      <th className="px-4 py-2.5 text-end font-semibold text-indigo-800">
                        {playerName.trim() || t.duelYou}
                      </th>
                      <th className="px-4 py-2.5 text-end font-semibold text-slate-700">
                        {activeChallenge.n || t.duelChallenger}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    <tr>
                      <td className="px-4 py-3 font-medium text-slate-700">{t.metricCorrectAnswers}</td>
                      <td className="px-4 py-3 text-end font-bold text-emerald-700">
                        {correctCount}/{roundQuestions.length}
                      </td>
                      <td className="px-4 py-3 text-end font-bold text-slate-800">
                        {activeChallenge.a}/{activeChallenge.m}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-slate-700">{t.metricSecondsUsed}</td>
                      <td className="px-4 py-3 text-end font-bold text-amber-700">
                        {elapsedSeconds.toFixed(1)}
                        {t.secondsSuffix}
                      </td>
                      <td className="px-4 py-3 text-end font-bold text-slate-800">
                        {activeChallenge.t.toFixed(1)}
                        {t.secondsSuffix}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-slate-700">{t.metricTotalPoints}</td>
                      <td className="px-4 py-3 text-end font-semibold text-slate-900">
                        {points.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-end font-semibold text-slate-600">
                        {activeChallenge.s.toLocaleString()}
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold">
                  <span className="text-slate-700">
                    {t.accuracyWinnerLabel}:{' '}
                    <span className="text-emerald-700">
                      {correctCount > activeChallenge.a
                        ? playerName.trim() || t.duelYou
                        : correctCount < activeChallenge.a
                          ? activeChallenge.n
                          : t.tieLabel}
                    </span>
                  </span>
                  <span className="text-slate-700 tabular-nums">
                    {t.speedWinnerLabel}:{' '}
                    <span className="text-amber-700">
                      {elapsedSeconds < activeChallenge.t
                        ? `${playerName.trim() || t.duelYou} (${elapsedSeconds.toFixed(1)}s)`
                        : elapsedSeconds > activeChallenge.t
                          ? `${activeChallenge.n} (${activeChallenge.t.toFixed(1)}s)`
                          : t.tieLabel}
                    </span>
                  </span>
                </div>
              </div>
            )}

            {/* Static SVG Visual Comparison */}
            <BlitzQuizSvg
              mode="summary"
              playerName={playerName.trim() || t.duelYou}
              playerCorrect={correctCount}
              playerSeconds={elapsedSeconds}
              totalQuestions={roundQuestions.length}
              duration={selectedDuration}
              challenger={
                activeChallenge
                  ? {
                      name: activeChallenge.n,
                      correct: activeChallenge.a,
                      seconds: activeChallenge.t,
                    }
                  : null
              }
              labels={{
                title: t.svgComparisonTitle,
                correctLabel: t.metricCorrectAnswers,
                secondsLabel: t.metricSecondsUsed,
                youLabel: t.duelYou,
                challengerLabel: t.duelChallenger,
              }}
            />

            {/* Challenge Share & Rematch Actions */}
            <div className="no-print flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{activeChallenge ? t.sendRematchWhatsAppBtn : t.sendWhatsAppBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-indigo-800 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-900 transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedUrl ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{copiedUrl ? t.copiedBtn : t.copyChallengeLinkBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClearIncomingChallenge();
                  startRound(null);
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{activeChallenge ? t.playRematchBtn : t.playAgainBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => setGameState('TITLE_MENU')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.categoryLabel} / {t.durationLabel}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.printSummaryBtn}</span>
              </button>
            </div>

            {/* Question-by-Question Review Toggle */}
            <div className="border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setShowReview((v) => !v)}
                aria-expanded={showReview}
                className="no-print text-xs font-bold text-indigo-800 hover:underline underline-offset-4 cursor-pointer"
              >
                {t.reviewQuestionsTitle} ({roundQuestions.length}) {showReview ? '−' : '+'}
              </button>

              {(showReview || typeof window === 'undefined') && (
                <div className="mt-3 space-y-2.5">
                  {roundQuestions.map((q, idx) => {
                    const ans = answered[idx];
                    const tr = q.translations[lang];
                    return (
                      <div
                        key={q.id}
                        className="rounded-lg border border-slate-200 bg-slate-50/60 p-3 text-xs"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="font-semibold text-slate-900">
                            <span className="tabular-nums text-slate-500">{idx + 1}.</span> {tr.q}
                          </p>
                          <span
                            className={`shrink-0 font-bold tabular-nums ${
                              ans?.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {ans?.isCorrect ? `+${ans.pointsEarned}` : ans ? '0' : t.unansweredLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-slate-600">
                          {t.correctAnswerLabel}:{' '}
                          <span className="font-semibold text-emerald-800">
                            {tr.options[q.correctIndex]}
                          </span>
                          {ans && !ans.isCorrect && ans.selectedIndex !== null && (
                            <>
                              {' · '}
                              {t.yourAnswerLabel}:{' '}
                              <span className="font-semibold text-rose-700">
                                {tr.options[ans.selectedIndex]}
                              </span>
                            </>
                          )}
                        </p>
                        <p className="mt-1 text-slate-500">{tr.fact}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
