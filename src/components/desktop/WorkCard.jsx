import TypeTag from '@/components/TypeTag';
import PlayButton from '@/components/PlayButton';
import NoMedia from '@/components/NoMedia';
import Picture from '@/components/Picture';
import { hasText } from '@/lib/works';

// A compact card in the desktop works list: thumbnail on the left, then the
// type tag, title and meta, a two-line blurb, Built with / Used in links,
// the main button and "Details →".
//
// The panel sets the card's height (see fitCards in lib/paging). Every row has a
// fixed height so nothing is squeezed. Roomy, at 176 px: header 24 + blurb 40 +
// links 20 + buttons 40 + three 4 px gaps + 4 px above the buttons = 140 px, in
// a 145 px column (176 - 2 × 14 padding - 3 border). Compact, at 143 px or more:
// 24 + 40 + 20 + buttons 32 + three 2 px gaps + 2 px = 124 px, in at least
// 124 px (143 - 2 × 8 - 3). The meta truncates rather than wrapping, and in
// narrow windows the thumbnail narrows and Copy install URL becomes its icon, so
// the buttons and Details → stay on one row.
export default function WorkCard({ work, height, compact = false, titleOf, detailsHref, onDetails, onJump }) {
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
      className={`box-border flex flex-none gap-4 rounded-[3px] bg-surface min-[1120px]:gap-[18px] ${compact ? 'p-2' : 'p-3.5'}`}
      style={{
        height,
        border: '1.5px solid var(--c-line)',
        borderLeft: `5px solid ${game ? 'var(--c-game)' : 'var(--c-tool)'}`,
      }}
    >
      <div className="w-[150px] flex-none self-stretch overflow-hidden rounded-[2px] bg-fill min-[1120px]:w-[200px]">
        {work.thumb ? (
          <Picture src={work.thumb} box={[200, 145]} alt="" loading="lazy" className="block h-full w-full object-cover" />
        ) : (
          <NoMedia work={work} variant="thumb" />
        )}
      </div>
      <div className={`flex min-w-0 flex-auto flex-col justify-center ${compact ? 'gap-0.5' : 'gap-1'}`}>
        <div className="flex h-6 flex-none items-baseline gap-2">
          <TypeTag kind={work.kind} className="self-center" />
          <h3 id={`card-${work.slug}-title`} className="m-0 flex-none text-[19px] leading-6 font-bold whitespace-nowrap">
            {work.title}
          </h3>
          <span className="min-w-0 truncate text-[13px] text-muted">{work.meta}</span>
        </div>
        {hasText(work.blurb) && <p className="m-0 line-clamp-2 flex-none text-sm leading-5">{work.blurb}</p>}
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
        <div
          className={`flex flex-none flex-wrap items-center gap-2 max-[1240px]:[&_[data-part=copy-label]]:sr-only max-[1240px]:[&_:is(a,button)]:px-3 ${compact ? 'mt-0.5' : 'mt-1'}`}
        >
          <PlayButton
            work={work}
            className={compact ? 'h-8 [&>*]:h-8 [&>*]:py-0' : ''}
          />
          <a
            href={detailsHref}
            data-part="details"
            onClick={details}
            className={`inline-flex items-center rounded-[2px] bg-surface px-3.5 text-sm font-semibold text-ink no-underline ${compact ? 'min-h-8' : 'min-h-10'}`}
            style={{ border: '1.5px solid var(--c-ink)' }}
          >
            Details →
          </a>
        </div>
      </div>
    </article>
  );
}
