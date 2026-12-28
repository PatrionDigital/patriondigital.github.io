import { useEffect } from 'react';
import { LANGS, ui } from '@/content/pages';
import { marketingUi } from '@/content/marketing/ui';
import { isOut } from '@/lib/launch';
import { usePictureUrl } from '@/hooks/usePictureUrl';
import Mark from '@/components/Mark';
import Picture from '@/components/Picture';
import Footer from '@/components/desktop/Footer';
import LangMenu from '../LangMenu';
import { useLang } from '../useLang';
import LoopVideo from './LoopVideo';
import PressKit from './PressKit';
import StoreLinks from './StoreLinks';
import { formatDate, inLang } from './text';

function statusOf({ store, launchAt, devices }, t, date) {
  const out = isOut(launchAt);
  if (store.kind === 'steam') return out ? t.outSteam : t.comingSteam(date);
  if (!store.href || !out) return t.comingAppStore;
  return devices === 'iphone' ? t.outIphone : t.outAppStore;
}

function Block({ block, media, index }) {
  const { heading, text, items, after } = block;
  const pictureUrl = usePictureUrl();
  const many = items?.length > 3;
  return (
    <section className={`mk-block mk-block-${index + 1}`}>
      <div className={`mk-wrap mk-split ${index % 2 ? 'mk-split-flip' : ''}`}>
        <div className="min-w-0">
          <h2 className="mk-h2">{heading}</h2>
          {text && <p className="mt-4 mb-0 text-[17px] leading-relaxed text-body2">{text}</p>}
          {items && (
            <dl className={`mt-6 mb-0 grid gap-x-8 gap-y-5 ${many ? 'sm:grid-cols-2' : ''}`}>
              {items.map(([name, desc]) => (
                <div key={name}>
                  <dt className="mk-term">{name}</dt>
                  <dd className="m-0 mt-1 text-[15px] leading-relaxed text-body2">{desc}</dd>
                </div>
              ))}
            </dl>
          )}
          {after && <p className="mt-6 mb-0 text-[17px] leading-relaxed text-body2">{after}</p>}
        </div>
        {media?.video && (
          <LoopVideo {...media} label={heading} className="mk-frame block aspect-[1560/878] w-full" />
        )}
        {media?.trailer && (
          <video
            src={media.trailer}
            poster={pictureUrl(media.poster)}
            controls
            playsInline
            preload="none"
            aria-label={heading}
            className="mk-phone aspect-[720/1560] object-cover"
          />
        )}
        {media?.image && (
          <Picture src={media.image} sizes="258px" alt="" width="660" height="1434" loading="lazy" className="mk-phone" />
        )}
      </div>
    </section>
  );
}

// Widths of the screenshots in marketing.css, whose heights are fluid.
const WIDE_SHOT = 'clamp(338px, 60vw, 711px)';
const TALL_SHOT = 'clamp(193px, 24vw, 276px)';

// One page per game: hero, what it is, video, screenshots and a press kit.
// `hero` and the CSS class mk-<slug> carry the game's own look.
export default function GamePage({ game, hero }) {
  const Hero = hero;
  const [lang, setLang] = useLang();
  const pictureUrl = usePictureUrl();
  const t = marketingUi[lang];
  const copy = game.copy[lang];
  const tag = LANGS.find((l) => l.code === lang)?.tag ?? lang;
  const date = game.launchAt ? formatDate(game.launchAt, tag) : '';
  const facts = game.facts[lang].map(([k, v, href]) => [k, v.replace('{date}', date), href]);
  const status = statusOf(game, t, date);
  // The hero already shows Lucky Line's first clip.
  const media = game.media.map((m, i) => (i === 0 && m.video ? null : inLang(m, lang)));
  const shots = game.shots.map((src) => inLang(src, lang));

  useEffect(() => {
    document.documentElement.lang = tag;
    document.title = `${game.title} · ${copy.tagline}`;
  }, [tag, game.title, copy.tagline]);

  return (
    <div className={`mk mk-${game.slug} min-h-screen bg-ground text-ink`}>
      <header className="mk-header">
        <div className="mk-wrap flex items-center gap-2.5 py-3">
          <a href="/" className="flex items-center gap-2.5 text-ink no-underline">
            <Mark size={30} veins accent="var(--c-primary)" className="flex-none" />
            <span className="text-[17px] leading-none font-bold whitespace-nowrap">{ui[lang].site}</span>
          </a>
          <a href="#press" className="mk-link ml-auto text-[14px] max-[420px]:hidden">
            {t.press}
          </a>
          <div className="flex max-[420px]:ml-auto">
            <LangMenu lang={lang} setLang={setLang} />
          </div>
        </div>
      </header>
      <main>
        <Hero game={game} copy={copy} t={t} status={status} />
        {copy.blocks.map((block, i) => (
          <Block key={block.heading} block={block} media={media[i]} index={i} />
        ))}
        {game.trailer && (
          <section id="trailer" className="mk-wrap py-14 lg:py-20">
            <h2 className="mk-h2 mb-6">{t.trailer}</h2>
            <video
              src={game.trailer.video}
              poster={pictureUrl(game.trailer.poster)}
              controls
              playsInline
              preload="none"
              aria-label={`${game.title}: ${t.trailer}`}
              className="mk-frame block aspect-video w-full"
            />
          </section>
        )}
        <section className="py-14 lg:py-20">
          <h2 className="mk-wrap mk-h2 mb-6">{t.screenshots}</h2>
          <div className={`mk-shots ${game.portraitShots ? 'mk-shots-tall' : ''}`} role="group" aria-label={t.screenshots}>
            {shots.map((src, i) => (
              <a key={src} href={pictureUrl(src)} aria-label={t.openShot(i + 1)}>
                <Picture src={src} sizes={game.portraitShots ? TALL_SHOT : WIDE_SHOT} alt="" loading="lazy" />
              </a>
            ))}
          </div>
        </section>
        <section className="mk-cta">
          <div className="mk-wrap flex flex-wrap items-center justify-between gap-6 py-10">
            <p className="m-0 text-[22px] font-semibold">{status}</p>
            <StoreLinks game={game} t={t} />
          </div>
        </section>
        <PressKit game={game} copy={copy} facts={facts} t={t} />
      </main>
      <Footer />
    </div>
  );
}
