import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { latestItem } from '@/lib/credits';
import { hasText } from '@/lib/works';

const EXPAND_EASE = [0.22, 1, 0.36, 1];
const EXPAND_DURATION = 0.48;
const MotionDiv = motion.div;

const pill =
  'min-h-8 rounded-[2px] border-[1.5px] border-sb-accent bg-transparent px-2.5 text-[13px] text-sb-ink cursor-pointer hover:bg-sb-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sb-accent';

function overlayId(company) {
  return `experience-${company.key}`;
}

export default function ExperienceCard({ company, expanded, inert, onShowMore, ref }) {
  const latest = latestItem(company);
  const more = company.entries.length - 2;

  return (
    <section
      ref={ref}
      inert={inert}
      aria-label={company.name}
      className="flex flex-none flex-col gap-1.5 rounded-[3px] border-[1.5px] border-sb-line bg-sb-surface px-3.5 py-3 short:gap-1 short:py-2"
    >
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="m-0 text-[15px] font-bold">{company.name}</h2>
        <span className="font-mono text-xs whitespace-nowrap text-sb-muted">{company.years}</span>
      </div>
      <span className="text-sm font-semibold">{company.title}</span>
      {latest && (
        <div data-part="latest" className="flex flex-col border-l-[3px] border-sb-accent pl-2.5">
          <div className="flex items-baseline justify-between gap-2 text-[13px]">
            <span className="font-semibold">{latest.title}</span>
            <span className="font-mono text-xs whitespace-nowrap text-sb-muted">{latest.years}</span>
          </div>
          <span className="text-xs text-sb-muted">{latest.org}</span>
        </div>
      )}
      {more > 0 && (
        <button
          type="button"
          onClick={onShowMore}
          aria-expanded={expanded ? 'true' : 'false'}
          aria-controls={overlayId(company)}
          className={`${pill} self-start short:min-h-7`}
        >
          {`Show more (${more})`}
        </button>
      )}
    </section>
  );
}

// The expanded card: grows from the card's own box (from.top/from.height) to
// fill the visible sidebar body (to.top/to.height), and shrinks back on exit.
export function ExperienceOverlay({ company, from, to, reducedMotion, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  const transition = { duration: reducedMotion ? 0 : EXPAND_DURATION, ease: EXPAND_EASE };

  return (
    <MotionDiv
      id={overlayId(company)}
      role="region"
      aria-label={`${company.name} experience`}
      initial={{ top: from.top, height: from.height }}
      animate={{ top: to.top, height: to.height }}
      exit={{ top: from.top, height: from.height }}
      transition={transition}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
      }}
      className="absolute inset-x-0 z-10 box-border flex flex-col overflow-hidden rounded-[3px] border-[1.5px] border-sb-line-strong bg-sb-surface shadow-[0_12px_32px_rgba(0,8,40,0.35)]"
    >
      <div className="flex flex-none flex-col gap-1 border-b border-sb-line px-3.5 py-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="m-0 text-[15px] font-bold">
            {company.name}{' '}
            <span className="text-xs font-normal text-sb-muted">· {company.years}</span>
          </h2>
          <button ref={closeRef} type="button" onClick={onClose} className={pill}>
            Show less
          </button>
        </div>
        <span className="text-sm font-semibold">{company.title}</span>
      </div>
      <ul className="m-0 min-h-0 flex-auto list-none overflow-y-auto overscroll-contain px-3.5 pt-1 pb-3">
        {company.entries.map((entry, i) => (
          <li
            key={`${entry.title}-${i}`}
            className="flex flex-col gap-0.5 border-b border-sb-line py-2.5 last:border-b-0"
          >
            <div className="flex items-baseline justify-between gap-2.5">
              <span className="text-sm font-bold">{entry.title}</span>
              <span className="font-mono text-xs whitespace-nowrap text-sb-muted">{entry.years}</span>
            </div>
            <span className="text-xs text-sb-muted">{entry.org}</span>
            {hasText(entry.blurb) && (
              <p className="m-0 mt-0.5 text-[13px] text-sb-body2">{entry.blurb}</p>
            )}
          </li>
        ))}
      </ul>
    </MotionDiv>
  );
}
