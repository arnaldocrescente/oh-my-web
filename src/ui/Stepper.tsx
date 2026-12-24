interface Props {
  index: number;
  count: number;
  onStep: (step: -1 | 1) => void;
  /** What is being browsed, as in "previous book". */
  labels: { previous: string; next: string };
}

/** "2 / 11" with a previous and a next button. */
export function Stepper({ index, count, onStep, labels }: Props) {
  return (
    <div className="stepper">
      <span>
        {count && index + 1} / {count}
      </span>
      <div>
        <button
          type="button"
          onClick={() => onStep(-1)}
          aria-disabled={index === 0}
          aria-label={labels.previous}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => onStep(1)}
          aria-disabled={index >= count - 1}
          aria-label={labels.next}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
