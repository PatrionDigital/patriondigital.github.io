import TypeTag from '@/components/TypeTag';
import PlayButton from '@/components/PlayButton';
import NoMedia from '@/components/NoMedia';
import Picture from '@/components/Picture';
import { hasText } from '@/lib/works';

export const OPEN_BUTTON =
  'inline-flex min-h-11 flex-none cursor-pointer items-center justify-center rounded-[2px] bg-surface px-4 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

// One work in the phone carousel: type-colour top stripe, media, tag, title,
// meta, a three-line blurb, then Play (or Coming soon) and Open →.
export default function WorkTile({ work, onOpen }) {
  const game = work.kind === 'GAME';
  return (
    <article
      aria-labelledby={`tile-${work.slug}-title`}
      className="box-border flex min-h-0 w-full flex-col overflow-hidden rounded-[3px] bg-surface"
      style={{
        border: '1.5px solid var(--c-line)',
        borderTop: `5px solid ${game ? 'var(--c-game)' : 'var(--c-tool)'}`,
      }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${work.title}`}
        className="block min-h-0 flex-auto cursor-pointer overflow-hidden border-0 bg-fill p-0"
      >
        {work.thumb ? (
          <Picture src={work.thumb} box={[360, 310]} alt="" className="block h-full w-full object-cover" />
        ) : (
          <NoMedia work={work} variant="thumb" className="rounded-none" />
        )}
      </button>
      <div className="flex flex-none flex-col gap-1.5 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <TypeTag kind={work.kind} />
          <h3 id={`tile-${work.slug}-title`} className="m-0 text-xl leading-tight font-bold">
            {work.title}
          </h3>
        </div>
        <span className="text-xs text-muted">{work.meta}</span>
        {hasText(work.blurb) && <p className="m-0 line-clamp-3 text-sm">{work.blurb}</p>}
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <PlayButton work={work} className="min-h-11 flex-auto" />
          <button
            type="button"
            onClick={onOpen}
            className={OPEN_BUTTON}
            style={{ border: '1.5px solid var(--c-ink)' }}
          >
            Open →
          </button>
        </div>
      </div>
    </article>
  );
}
