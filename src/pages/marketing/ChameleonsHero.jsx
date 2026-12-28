import StoreLinks from './StoreLinks';

// The game's own idea as the hero: a coloured wall closes in on a 3 x 3 grid,
// the blocks change to match it, and when it lands the target colour changes and it
// starts again from the edge. Matching never pushes it back. All CSS (marketing.css);
// with reduced motion it holds still on one matched frame.
const BLOCKS = [1, 0, 1, 0, 1, 1, 1, 0, 1];

export default function ChameleonsHero({ game, copy, t, status }) {
  return (
    <section className="mk-ch-hero">
      <div className="mk-ch-wall" aria-hidden="true" />
      <div className="mk-wrap relative grid items-center gap-12 py-24 lg:grid-cols-[minmax(0,1fr)_auto] lg:py-32">
        <div className="flex flex-col items-start gap-6">
          <h1 className="m-0 text-[clamp(38px,7vw,84px)] leading-none font-bold tracking-[-0.01em] text-ink uppercase">
            {game.title}
          </h1>
          <p className="m-0 max-w-[22em] text-[22px] leading-snug text-ink">{copy.tagline}</p>
          <p className="m-0 text-[17px] font-semibold text-body2">{status}</p>
          <StoreLinks game={game} t={t} />
        </div>
        <div className="mk-ch-grid" aria-hidden="true">
          {BLOCKS.map((on, i) => (
            <span key={i} className={on ? 'mk-ch-block' : 'mk-ch-empty'} style={{ '--i': i }} />
          ))}
        </div>
      </div>
    </section>
  );
}
