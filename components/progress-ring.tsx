const SIZE = 148;
const STROKE = 12;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ProgressRing({ value }: { value: number }) {
  const filled = (Math.min(Math.max(value, 0), 100) / 100) * CIRCUMFERENCE;

  return (
    <div
      className="progress-ring"
      role="img"
      aria-label={`Готовность ${value} процентов`}
    >
      <svg className="progress-ring__svg" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden>
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="var(--color-track)"
          strokeWidth={STROKE}
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${CIRCUMFERENCE}`}
        />
      </svg>
      <div className="progress-ring__text" aria-hidden>
        <span className="text-ring font-bold leading-none">{value}%</span>
        <span className="mt-2 text-card font-semibold tracking-[0.08em] text-muted">
          готовность
        </span>
      </div>
    </div>
  );
}
