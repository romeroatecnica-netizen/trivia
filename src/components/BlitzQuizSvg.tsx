import type {AnsweredItem} from '../types/quiz';

interface PlaySvgProps {
  mode: 'play';
  totalQuestions: number;
  currentIndex: number;
  answered: AnsweredItem[];
  timeLeft: number;
  duration: number;
  streak: number;
  multiplier: number;
  labels: {
    timeTrack: string;
    questionTrail: string;
    streakGauge: string;
  };
}

interface SummarySvgProps {
  mode: 'summary';
  playerName: string;
  playerCorrect: number;
  playerSeconds: number;
  totalQuestions: number;
  duration: number;
  challenger?: {
    name: string;
    correct: number;
    seconds: number;
  } | null;
  labels: {
    title: string;
    correctLabel: string;
    secondsLabel: string;
    youLabel: string;
    challengerLabel: string;
  };
}

export type BlitzQuizSvgProps = PlaySvgProps | SummarySvgProps;

export function BlitzQuizSvg(props: BlitzQuizSvgProps) {
  if (props.mode === 'play') {
    const {
      totalQuestions,
      currentIndex,
      answered,
      timeLeft,
      duration,
      streak,
      multiplier,
      labels,
    } = props;

    const timeRatio = Math.max(0, Math.min(1, timeLeft / duration));
    const trackWidth = 680;
    const fillWidth = Math.round(trackWidth * timeRatio);
    const timerColor = timeLeft <= 8 ? '#DC2626' : timeLeft <= 15 ? '#D97706' : '#1E40AF';

    const nodeCount = Math.max(1, totalQuestions);
    const nodeStartX = 24;
    const nodeEndX = 480;
    const nodeStep = nodeCount > 1 ? (nodeEndX - nodeStartX) / (nodeCount - 1) : 0;

    const streakSteps = 5; // 0..5 -> 1.0x..3.0x
    const activeStreakSteps = Math.min(streakSteps, streak);

    return (
      <div className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
        <svg
          viewBox="0 0 728 112"
          className="w-full h-auto block"
          role="img"
          aria-label={`${labels.timeTrack} · ${labels.questionTrail} · ${labels.streakGauge}`}
        >
          {/* Time Progress Bar */}
          <text x="24" y="20" fill="#475569" fontSize="11" fontWeight="600">
            {labels.timeTrack}
          </text>
          <text
            x="704"
            y="20"
            textAnchor="end"
            fill={timerColor}
            fontSize="12"
            fontWeight="700"
            style={{fontVariantNumeric: 'tabular-nums'}}
          >
            {timeLeft.toFixed(1)}s / {duration}s
          </text>
          <rect x="24" y="28" width={trackWidth} height="10" rx="5" fill="#E2E8F0" />
          <rect x="24" y="28" width={fillWidth} height="10" rx="5" fill={timerColor} />

          {/* Question Accuracy Trail */}
          <text x="24" y="64" fill="#475569" fontSize="11" fontWeight="600">
            {labels.questionTrail}
          </text>
          <line x1={nodeStartX} y1="86" x2={nodeEndX} y2="86" stroke="#CBD5E1" strokeWidth="2" />
          {Array.from({length: nodeCount}).map((_, idx) => {
            const cx = nodeStartX + idx * nodeStep;
            const item = answered[idx];
            const isCurrent = idx === currentIndex && !item;
            let fill = '#FFFFFF';
            let stroke = '#CBD5E1';
            let textFill = '#64748B';
            if (item) {
              fill = item.isCorrect ? '#059669' : '#DC2626';
              stroke = fill;
              textFill = '#FFFFFF';
            } else if (isCurrent) {
              fill = '#1E40AF';
              stroke = '#1E40AF';
              textFill = '#FFFFFF';
            }
            return (
              <g key={idx}>
                <circle cx={cx} cy="86" r="12" fill={fill} stroke={stroke} strokeWidth="2" />
                <text
                  x={cx}
                  y="90"
                  textAnchor="middle"
                  fill={textFill}
                  fontSize="10"
                  fontWeight="700"
                  style={{fontVariantNumeric: 'tabular-nums'}}
                >
                  {idx + 1}
                </text>
              </g>
            );
          })}

          {/* Streak & Multiplier Gauge */}
          <text x="530" y="64" fill="#475569" fontSize="11" fontWeight="600">
            {labels.streakGauge}
          </text>
          <text
            x="704"
            y="64"
            textAnchor="end"
            fill="#D97706"
            fontSize="12"
            fontWeight="700"
            style={{fontVariantNumeric: 'tabular-nums'}}
          >
            {streak} · {multiplier.toFixed(1)}x
          </text>
          {Array.from({length: streakSteps}).map((_, idx) => {
            const x = 530 + idx * 35;
            const active = idx < activeStreakSteps;
            return (
              <rect
                key={idx}
                x={x}
                y="76"
                width="30"
                height="18"
                rx="4"
                fill={active ? '#D97706' : '#E2E8F0'}
              />
            );
          })}
        </svg>
      </div>
    );
  }

  // Summary comparison SVG
  const {playerName, playerCorrect, playerSeconds, totalQuestions, duration, challenger, labels} = props;
  const maxBarWidth = 340;
  const pCorrectW = Math.round((Math.min(playerCorrect, totalQuestions) / Math.max(1, totalQuestions)) * maxBarWidth);
  const pSecW = Math.round((Math.min(playerSeconds, duration) / Math.max(1, duration)) * maxBarWidth);

  const cCorrectW = challenger
    ? Math.round((Math.min(challenger.correct, totalQuestions) / Math.max(1, totalQuestions)) * maxBarWidth)
    : 0;
  const cSecW = challenger
    ? Math.round((Math.min(challenger.seconds, duration) / Math.max(1, duration)) * maxBarWidth)
    : 0;

  return (
    <div className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4 print-surface">
      <svg
        viewBox={challenger ? '0 0 728 164' : '0 0 728 110'}
        className="w-full h-auto block"
        role="img"
        aria-label={labels.title}
      >
        <text x="20" y="20" fill="#0F172A" fontSize="12" fontWeight="700">
          {labels.title}
        </text>

        {/* Correct Answers Section */}
        <text x="20" y="44" fill="#475569" fontSize="11" fontWeight="600">
          {labels.correctLabel}
        </text>
        <text x="20" y="66" fill="#0F172A" fontSize="11" fontWeight="600">
          {playerName || labels.youLabel}
        </text>
        <rect x="130" y="54" width={maxBarWidth} height="14" rx="4" fill="#E2E8F0" />
        <rect x="130" y="54" width={Math.max(4, pCorrectW)} height="14" rx="4" fill="#059669" />
        <text
          x="482"
          y="65"
          fill="#059669"
          fontSize="12"
          fontWeight="700"
          style={{fontVariantNumeric: 'tabular-nums'}}
        >
          {playerCorrect}/{totalQuestions}
        </text>

        {challenger && (
          <>
            <text x="20" y="90" fill="#475569" fontSize="11" fontWeight="600">
              {challenger.name || labels.challengerLabel}
            </text>
            <rect x="130" y="78" width={maxBarWidth} height="14" rx="4" fill="#E2E8F0" />
            <rect x="130" y="78" width={Math.max(4, cCorrectW)} height="14" rx="4" fill="#1E40AF" />
            <text
              x="482"
              y="89"
              fill="#1E40AF"
              fontSize="12"
              fontWeight="700"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {challenger.correct}/{totalQuestions}
            </text>
          </>
        )}

        {/* Seconds Used Section */}
        <text x="20" y={challenger ? 116 : 90} fill="#475569" fontSize="11" fontWeight="600">
          {labels.secondsLabel}
        </text>
        <text x="20" y={challenger ? 136 : 106} fill="#0F172A" fontSize="11" fontWeight="600">
          {playerName || labels.youLabel}
        </text>
        <rect x="130" y={challenger ? 124 : 94} width={maxBarWidth} height="12" rx="4" fill="#E2E8F0" />
        <rect x="130" y={challenger ? 124 : 94} width={Math.max(4, pSecW)} height="12" rx="4" fill="#D97706" />
        <text
          x="482"
          y={challenger ? 134 : 104}
          fill="#B45309"
          fontSize="12"
          fontWeight="700"
          style={{fontVariantNumeric: 'tabular-nums'}}
        >
          {playerSeconds.toFixed(1)}s
        </text>

        {challenger && (
          <>
            <text x="20" y="156" fill="#475569" fontSize="11" fontWeight="600">
              {challenger.name || labels.challengerLabel}
            </text>
            <rect x="130" y="144" width={maxBarWidth} height="12" rx="4" fill="#E2E8F0" />
            <rect x="130" y="144" width={Math.max(4, cSecW)} height="12" rx="4" fill="#64748B" />
            <text
              x="482"
              y="154"
              fill="#475569"
              fontSize="12"
              fontWeight="700"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {challenger.seconds.toFixed(1)}s
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
