import Picture from '@/components/Picture';
import LoopVideo from './LoopVideo';
import StoreLinks from './StoreLinks';

export default function LuckyLineHero({ game, copy, t, status }) {
  return (
    <section className="mk-ll-hero">
      <div className="mk-wrap grid items-center gap-10 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-20">
        <div className="flex flex-col items-start gap-6">
          <h1 className="mk-ll-logo">
            <Picture
              src={game.logo.src}
              sizes="min(100vw, 580px)"
              width={game.logo.width}
              height={game.logo.height}
              alt={game.title}
              className="block h-auto w-full"
            />
          </h1>
          <p className="m-0 max-w-[22em] text-[22px] leading-snug text-ink">{copy.tagline}</p>
          <p className="m-0 text-[17px] font-semibold text-primary">{status}</p>
          <StoreLinks game={game} t={t} />
        </div>
        <LoopVideo
          {...game.media[0]}
          label={copy.blocks[0].heading}
          className="mk-frame block aspect-[1560/878] w-full"
        />
      </div>
    </section>
  );
}
