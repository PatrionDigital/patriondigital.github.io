import Picture from '@/components/Picture';
import StoreLinks from './StoreLinks';

// The whole riverbank across the page, with the title lettered over the grass
// as in the key art.
export default function RiversidePotionHero({ game, copy, t, status }) {
  return (
    <section className="mk-rp-hero">
      <div className="mk-rp-art">
        {/* 43vw tall, at least 340px, and 21:9, so never drawn narrower than 793px. */}
        <Picture
          src={game.header.src}
          sizes="max(100vw, 793px)"
          width={game.header.width}
          height={game.header.height}
          alt=""
        />
        <h1 className="mk-rp-title">{game.title}</h1>
      </div>
      <div className="mk-wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-8">
        <div className="min-w-0">
          <p className="m-0 text-[24px] leading-snug font-semibold text-ink">{copy.tagline}</p>
          <p className="mt-2 mb-0 text-[17px] font-semibold text-primary">{status}</p>
        </div>
        <StoreLinks game={game} t={t} />
      </div>
    </section>
  );
}
