import { hasText } from '@/lib/works';

const OPEN_BUTTON =
  'inline-flex min-h-11 flex-auto cursor-pointer items-center justify-center rounded-[2px] bg-surface px-4 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

export function EmployerTag({ name }) {
  return (
    <span
      data-part="employer"
      className="self-start rounded-[2px] bg-sb-bg px-[7px] py-0.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-sb-ink uppercase"
    >
      {name}
    </span>
  );
}

// One role in the phone Credits carousel: employer tag, years in large mono,
// title, team or role, and the blurb when there is one.
export default function CreditTile({ credit, onOpen }) {
  return (
    <article
      className="box-border flex min-h-0 w-full flex-col overflow-hidden rounded-[3px] bg-surface"
      style={{ border: '1.5px solid var(--c-line)', borderTop: '5px solid var(--sb-bg)' }}
    >
      {/* Tapping anywhere on the tile opens it; Open → is the keyboard path. */}
      <div
        onClick={onOpen}
        className="flex min-h-0 flex-auto cursor-pointer flex-col gap-2.5 overflow-hidden px-4 pt-[18px] pb-3"
      >
        <EmployerTag name={credit.companyName} />
        <span className="font-mono text-[30px] leading-none font-medium">{credit.years}</span>
        <h3 className="m-0 text-[22px] leading-[1.2] font-bold">{credit.title}</h3>
        <span className="text-sm text-muted">{credit.org}</span>
        {hasText(credit.blurb) && <p className="m-0 text-[15px] text-body2">{credit.blurb}</p>}
      </div>
      <div className="flex flex-none px-4 pb-4">
        <button
          type="button"
          onClick={onOpen}
          className={OPEN_BUTTON}
          style={{ border: '1.5px solid var(--c-ink)' }}
        >
          Open →
        </button>
      </div>
    </article>
  );
}
