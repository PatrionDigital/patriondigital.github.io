const LINK =
  'inline-flex min-h-10 items-center rounded-[2px] bg-surface px-3.5 text-sm font-semibold text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

// A game's other places, beside its main button on an item page: its own page
// on this site, and itch.io when the main button goes to a store.
export default function GameLinks({ work }) {
  const itch = work.store && work.href;
  if (!work.page && !itch) return null;
  const style = { border: '1.5px solid var(--c-lineStrong)' };
  return (
    <>
      {work.page && (
        <a href={work.page} className={LINK} style={style}>
          Game page and press kit
        </a>
      )}
      {itch && (
        <a href={work.href} className={LINK} style={style}>
          Play free on itch.io
        </a>
      )}
    </>
  );
}
