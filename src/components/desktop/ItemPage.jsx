import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import TypeTag from '@/components/TypeTag';
import PlayButton from '@/components/PlayButton';
import GameLinks from '@/components/GameLinks';
import NoMedia from '@/components/NoMedia';
import SourceCredit from '@/components/SourceCredit';
import Picture from '@/components/Picture';
import { hasText } from '@/lib/works';
import { useReducedMotion } from '@/hooks/useMediaQuery';

const MotionDiv = motion.div;

const OUTLINE =
  'inline-flex min-h-10 cursor-pointer items-center rounded-[2px] bg-surface px-3.5 text-sm text-ink';
const SECTION_HEADING = 'm-0 font-mono text-[13px] font-medium uppercase tracking-widest text-muted';

// Every hero is up to 280px tall. An image takes its own width at that height;
// the title card and videos, which have no width of their own, are 16:9.
const WIDE_HERO = 'aspect-video w-[498px] max-w-full';

function Hero({ work }) {
  if (!work.hero) return <NoMedia work={work} variant="hero" className={`min-h-0! ${WIDE_HERO}`} />;
  if (work.hero.type === 'video') {
    return (
      <video
        src={work.hero.src}
        autoPlay
        muted
        loop
        playsInline
        aria-label={work.title}
        className={`block object-cover ${WIDE_HERO}`}
      />
    );
  }
  // Never cropped: an itch cover (315×250) carries the game's own title.
  return <Picture src={work.hero.src} box={[760, 280]} contain alt="" className="block h-auto max-h-[280px] w-auto max-w-full" />;
}

export default function ItemPage({ work, siblings, onBack, onOpen }) {
  const reducedMotion = useReducedMotion();
  const headingRef = useRef(null);
  const game = work.kind === 'GAME';

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [work.slug]);

  const list = siblings;
  const index = list.findIndex((w) => w.slug === work.slug);
  const prev = index > 0 ? list[index - 1] : null;
  const next = index >= 0 && index < list.length - 1 ? list[index + 1] : null;

  const paragraphs = work.long.filter(hasText);
  const features = work.features.filter(hasText);
  const shots = work.shots.filter(hasText);
  const facts = work.facts.filter(([, v]) => hasText(v));
  const { label, items } = work.links;

  return (
    <div className="flex min-h-0 flex-auto flex-col gap-3">
      <div className="flex flex-none flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className={OUTLINE}
          style={{ border: '1.5px solid var(--c-lineStrong)' }}
        >
          ← All work
        </button>
        {index >= 0 && <span className="text-[13px] text-muted">{`${index + 1} of ${list.length}`}</span>}
      </div>

      <MotionDiv
        key={work.slug}
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
        animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
        transition={{ duration: reducedMotion ? 0.2 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="@container min-h-0 flex-auto overflow-y-auto"
      >
        <article
          // With room for both, the facts sit beside the hero; otherwise they
          // follow the text. Everything else spans the full width.
          className="grid grid-cols-1 gap-5 rounded-[3px] bg-surface p-6 *:col-span-full @min-[640px]:grid-cols-[minmax(0,max-content)_minmax(220px,1fr)]"
          style={{
            border: '1.5px solid var(--c-line)',
            borderTop: `5px solid ${game ? 'var(--c-game)' : 'var(--c-tool)'}`,
          }}
        >
          <div
            data-part="hero"
            className={`justify-self-start self-start overflow-hidden rounded-[2px] ${facts.length > 0 ? '@min-[640px]:col-[1]! @min-[640px]:row-[1]' : ''}`}
          >
            <Hero work={work} />
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-2">
                <TypeTag kind={work.kind} size="md" className="self-center" />
                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="m-0 text-[30px] leading-[1.1] outline-none"
                >
                  {work.title}
                </h2>
              </div>
              <span className="text-sm text-muted">{work.meta}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <PlayButton work={work} />
              <GameLinks work={work} />
            </div>
          </div>

          <div className="flex min-w-0 max-w-[72ch] flex-col gap-3">
            {paragraphs.map((text, i) => (
              <p key={i} className="m-0 text-base leading-relaxed">
                {text}
              </p>
            ))}
            {features.length > 0 && (
              <>
                <h3 className={`${SECTION_HEADING} mt-2`}>What it does</h3>
                <ul className="m-0 flex flex-col gap-1 pl-5">
                  {features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </>
            )}
            <SourceCredit parts={work.credit} />
          </div>

          {facts.length > 0 && (
            <dl className="m-0 grid min-w-0 grid-cols-[max-content_minmax(0,1fr)] gap-x-3.5 content-start gap-y-2 rounded-[2px] bg-ground p-3.5 text-sm @min-[640px]:col-[2]! @min-[640px]:row-[1]">
              {facts.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted">{k}</dt>
                  <dd className="m-0 break-words">{v}</dd>
                </div>
              ))}
            </dl>
          )}

          {shots.length > 0 && (
            <div className="flex flex-col gap-2">
              <h3 className={SECTION_HEADING}>Screenshots</h3>
              <div className="grid grid-cols-5 gap-2">
                {shots.map((src) => (
                  <Picture
                    key={src}
                    src={src}
                    box={[150, 120]}
                    alt={`${work.title} screenshot`}
                    loading="lazy"
                    className="block h-[120px] w-full rounded-[2px] bg-fill object-cover"
                  />
                ))}
              </div>
            </div>
          )}

          {items.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 text-sm">
              <span className="text-muted">{label}</span>
              {items.map(({ slug, title }) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => onOpen(slug)}
                  className="min-h-9 cursor-pointer rounded-[2px] bg-surface px-3 text-[13px] text-ink"
                  style={{ border: '1px solid var(--c-lineStrong)' }}
                >
                  {title}
                </button>
              ))}
            </div>
          )}

          <nav
            aria-label="Other work"
            className="flex justify-between gap-3 pt-4"
            style={{ borderTop: '1px solid var(--c-fill)' }}
          >
            {prev ? (
              <button
                type="button"
                onClick={() => onOpen(prev.slug)}
                className={`${OUTLINE} min-h-11`}
                style={{ border: '1.5px solid var(--c-lineStrong)' }}
              >
                {`← ${prev.title}`}
              </button>
            ) : (
              <span />
            )}
            {next && (
              <button
                type="button"
                onClick={() => onOpen(next.slug)}
                className={`${OUTLINE} min-h-11`}
                style={{ border: '1.5px solid var(--c-lineStrong)' }}
              >
                {`${next.title} →`}
              </button>
            )}
          </nav>
        </article>
      </MotionDiv>
    </div>
  );
}
