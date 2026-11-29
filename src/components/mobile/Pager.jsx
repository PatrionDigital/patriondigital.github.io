import NumberFlow from '@number-flow/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ARROW =
  'inline-flex size-11 flex-none cursor-pointer items-center justify-center rounded-[2px] bg-surface p-0 text-ink disabled:cursor-default disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

// "‹ n / total ›" under the carousel; the current number rolls with NumberFlow.
export default function Pager({ index, total, onPrev, onNext }) {
  const single = total < 2;
  return (
    <nav
      aria-label="Carousel pages"
      className="flex flex-none items-center justify-center gap-[18px] pt-2.5"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={single}
        aria-label="Previous"
        className={ARROW}
        style={{ border: '1.5px solid var(--c-lineStrong)' }}
      >
        <ChevronLeft size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>
      <span
        role="status"
        aria-label={`${index + 1} of ${total}`}
        className="inline-flex min-w-[72px] items-center justify-center gap-1.5 font-mono text-[17px] font-medium"
      >
        {/* Live regions announce their content, not their label. */}
        <span className="sr-only">{`${index + 1} of ${total}`}</span>
        <span aria-hidden="true" className="inline-flex">
          <NumberFlow value={index + 1} />
        </span>
        <span aria-hidden="true" className="text-muted">
          / {total}
        </span>
      </span>
      <button
        type="button"
        onClick={onNext}
        disabled={single}
        aria-label="Next"
        className={ARROW}
        style={{ border: '1.5px solid var(--c-lineStrong)' }}
      >
        <ChevronRight size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>
    </nav>
  );
}
