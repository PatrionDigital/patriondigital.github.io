import TypeTag from '@/components/TypeTag';
import PlayButton from '@/components/PlayButton';
import NoMedia from '@/components/NoMedia';
import { STACK_DEFAULTS } from '@/lib/paging';
import { hasText } from '@/lib/works';

// A compact card in the desktop works list: thumbnail on the left, then the
// type tag, title and meta, a two-line blurb, Built with / Used in links,
// the main button and "Details →".
//
// The card is exactly STACK_DEFAULTS.cardH (176 px) tall, which leaves a 145 px
// content column (176 - 2 × 14 padding - 3 border). Every row has a fixed
// height so nothing is squeezed: header 24 + blurb 40 + links 20 + buttons 40
// + three 4 px gaps + 4 px above the buttons = 140 px. The meta truncates
// rather than wrapping, and the thumbnail narrows below 1120 px so the main
// button and Details → stay on one row.
export default function WorkCard({ work, titleOf, detailsHref, onDetails, onJump }) {
  const game = work.kind === 'GAME';
  const { label, slugs } = work.links;

  const jump = (slug) => (event) => {
    event.preventDefault();
    onJump(slug);
  };

  const details = (event) => {
    event.preventDefault();
    onDetails(work.slug);
  };

  return (
    <article
      id={`card-${work.slug}`}
      aria-labelledby={`card-${work.slug}-title`}
      className="box-border flex flex-none gap-4 rounded-[3px] bg-surface p-3.5 min-[1120px]:gap-[18px]"
      style={{
        height: STACK_DEFAULTS.cardH,
        border: '1.5px solid var(--c-line)',
        borderLeft: `5px solid ${game ? 'var(--c-game)' : 'var(--c-tool)'}`,
      }}
    >
      <div className="w-[150px] flex-none self-stretch overflow-hidden rounded-[2px] bg-fill min-[1120px]:w-[200px]">
        {work.thumb ? (
          <img src={work.thumb} alt="" loading="lazy" className="block h-full w-full object-cover" />
        ) : (
          <NoMedia work={work} variant="thumb" />
        )}
      </div>
      <div className="flex min-w-0 flex-auto flex-col justify-center gap-1">
        <div className="flex h-6 flex-none items-baseline gap-2">
          <TypeTag kind={work.kind} className="self-center" />
          <h3 id={`card-${work.slug}-title`} className="m-0 flex-none text-[19px] leading-6 font-bold whitespace-nowrap">
            {work.title}
          </h3>
          <span className="min-w-0 truncate text-[13px] text-muted">{work.meta}</span>
        </div>
        {hasText(work.blurb) && <p className="m-0 line-clamp-2 flex-none text-sm">{work.blurb}</p>}
        {slugs.length > 0 && (
          <div className="flex flex-none flex-wrap items-center gap-x-2.5 text-[13px] leading-5">
            <span className="text-muted">{label}</span>
            {slugs.map((slug) => (
              <a key={slug} href={`#card-${slug}`} onClick={jump(slug)} className="text-ink underline">
                {titleOf(slug)}
              </a>
            ))}
          </div>
        )}
        <div className="mt-1 flex flex-none flex-wrap items-center gap-2">
          <PlayButton work={work} />
          <a
            href={detailsHref}
            data-part="details"
            onClick={details}
            className="inline-flex min-h-10 items-center rounded-[2px] bg-surface px-3.5 text-sm font-semibold text-ink no-underline"
            style={{ border: '1.5px solid var(--c-ink)' }}
          >
            Details →
          </a>
        </div>
      </div>
    </article>
  );
}
