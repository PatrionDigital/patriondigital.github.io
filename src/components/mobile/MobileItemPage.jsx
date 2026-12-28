import { useEffect, useId, useRef } from 'react';
import { motion } from 'framer-motion';
import TypeTag from '@/components/TypeTag';
import PlayButton from '@/components/PlayButton';
import GameLinks from '@/components/GameLinks';
import NoMedia from '@/components/NoMedia';
import SourceCredit from '@/components/SourceCredit';
import Picture from '@/components/Picture';
import { hasText } from '@/lib/works';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import { EmployerTag } from './CreditTile';

const MotionSection = motion.section;

const BACK =
  'inline-flex min-h-10 flex-none cursor-pointer items-center self-start rounded-[2px] bg-surface px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

function Hero({ work }) {
  if (!work.hero) return <NoMedia work={work} variant="hero" className="min-h-0! rounded-none" />;
  if (work.hero.type === 'video') {
    return (
      <video
        src={work.hero.src}
        autoPlay
        muted
        loop
        playsInline
        aria-label={work.title}
        className="block h-full w-full object-cover"
      />
    );
  }
  // contain, as on desktop: keep an itch cover's own title in view.
  return <Picture src={work.hero.src} box={[360, 190]} contain alt="" className="block h-full w-full object-contain" />;
}

function WorkBody({ work, headingId, headingRef }) {
  const game = work.kind === 'GAME';
  const paragraphs = work.long.filter(hasText);
  const features = work.features.filter(hasText);
  const shots = work.shots.filter(hasText);
  const facts = work.facts.filter(([, v]) => hasText(v));

  return (
    <>
      <div
        data-part="hero"
        className="h-[190px] flex-none overflow-hidden rounded-[3px] bg-fill"
        style={{ borderTop: `5px solid ${game ? 'var(--c-game)' : 'var(--c-tool)'}` }}
      >
        <Hero work={work} />
      </div>
      <div className="flex flex-col gap-1">
        <TypeTag kind={work.kind} className="self-start" />
        <h2
          id={headingId}
          ref={headingRef}
          tabIndex={-1}
          className="m-0 text-[26px] leading-[1.15] outline-none"
        >
          {work.title}
        </h2>
        <span className="text-[13px] text-muted">{work.meta}</span>
      </div>
      <PlayButton work={work} className="min-h-12 flex-none" />
      <div className="flex flex-wrap gap-2 empty:hidden">
        <GameLinks work={work} />
      </div>
      {paragraphs.map((text, i) => (
        <p key={i} className="m-0 text-[15px] leading-relaxed">
          {text}
        </p>
      ))}
      {features.length > 0 && (
        <ul className="m-0 flex flex-col gap-1 pl-5 text-sm">
          {features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}
      <SourceCredit parts={work.credit} />
      {shots.length > 0 && (
        <div
          aria-label={`${work.title} screenshots`}
          role="group"
          className="-mx-4 flex flex-none snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1"
        >
          {shots.map((src, i) => (
            <Picture
              key={`${src}-${i}`}
              src={src}
              box={[0, 170]}
              alt={`${work.title} screenshot ${i + 1}`}
              loading="lazy"
              className="block h-[170px] w-auto max-w-[80%] flex-none snap-start rounded-[2px] bg-fill object-cover"
            />
          ))}
        </div>
      )}
      {facts.length > 0 && (
        <dl
          className="m-0 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 gap-y-1.5 rounded-[3px] bg-surface p-3 text-sm"
          style={{ border: '1.5px solid var(--c-line)' }}
        >
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-muted">{k}</dt>
              <dd className="m-0 break-words">{v}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}

function CreditBody({ credit, headingId, headingRef }) {
  return (
    <>
      <EmployerTag name={credit.companyName} />
      <span className="font-mono text-[28px] leading-none font-medium">{credit.years}</span>
      <h2
        id={headingId}
        ref={headingRef}
        tabIndex={-1}
        className="m-0 text-[26px] leading-[1.2] outline-none"
      >
        {credit.title}
      </h2>
      <span className="text-sm text-muted">{credit.org}</span>
      {hasText(credit.blurb) && (
        <p className="m-0 text-[15px] leading-relaxed">{credit.blurb}</p>
      )}
    </>
  );
}

// The full entry, slid in over the phone content area (header and bottom bar
// stay). item: { type: 'work', work } | { type: 'credit', credit }.
export default function MobileItemPage({ item, backLabel, onBack }) {
  const reducedMotion = useReducedMotion();
  const headingId = useId();
  const headingRef = useRef(null);
  const title = item.type === 'work' ? item.work.title : item.credit.title;

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [title]);

  return (
    <MotionSection
      aria-labelledby={headingId}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
      transition={{ duration: reducedMotion ? 0.2 : 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 z-10 box-border flex flex-col gap-3.5 overflow-y-auto bg-ground px-4 pt-3 pb-4"
    >
      <button
        type="button"
        onClick={onBack}
        className={BACK}
        style={{ border: '1.5px solid var(--c-lineStrong)' }}
      >
        {`← ${backLabel}`}
      </button>
      {item.type === 'work' ? (
        <WorkBody work={item.work} headingId={headingId} headingRef={headingRef} />
      ) : (
        <CreditBody credit={item.credit} headingId={headingId} headingRef={headingRef} />
      )}
    </MotionSection>
  );
}
