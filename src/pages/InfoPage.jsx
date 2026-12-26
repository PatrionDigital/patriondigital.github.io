import { useEffect, useState } from 'react';
import { LANGS, ui } from '@/content/pages';
import { pickLang, readStoredLang, storeLang, withLang } from './lang';
import { isExternal, isInternal, parseInline } from './inline';
import Mark from '@/components/Mark';
import Footer from '@/components/desktop/Footer';

const linkClass =
  'font-medium text-primary underline decoration-1 underline-offset-[3px] hover:decoration-2';
const textClass = 'm-0 mb-3 text-[15px] leading-relaxed text-body2';

function Inline({ text, lang }) {
  return parseInline(text).map((part, i) => {
    if (part.bold) {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.text}
        </strong>
      );
    }
    if (!part.href) return part.text;
    if (isInternal(part.href)) {
      return (
        <a key={i} href={withLang(part.href, lang)} className={linkClass}>
          {part.text}
        </a>
      );
    }
    const external = isExternal(part.href);
    return (
      <a
        key={i}
        href={part.href}
        className={linkClass}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {part.text}
      </a>
    );
  });
}

function Paragraphs({ items = [], lang, className = textClass }) {
  return items.map((p) => (
    <p key={p} className={className}>
      <Inline text={p} lang={lang} />
    </p>
  ));
}

function Section({ heading, paragraphs, list, after, lang }) {
  return (
    <section className="border-t border-line pt-6">
      <h2 className="m-0 mb-3 text-[19px] leading-snug font-semibold text-ink">{heading}</h2>
      <Paragraphs items={paragraphs} lang={lang} />
      {list && (
        <ul className="m-0 mb-3 flex list-disc flex-col gap-1 pl-5 text-[15px] leading-relaxed text-body2">
          {list.map((item) => (
            <li key={item}>
              <Inline text={item} lang={lang} />
            </li>
          ))}
        </ul>
      )}
      <Paragraphs items={after} lang={lang} />
    </section>
  );
}

function LangToggle({ lang, setLang }) {
  return (
    <div
      role="group"
      aria-label={ui[lang].language}
      className="ml-auto flex flex-none gap-1.5"
    >
      {LANGS.map((l) => {
        const active = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            aria-label={l.label}
            title={l.label}
            className={`inline-flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-[2px] border-[1.5px] p-0 px-2 text-[20px] leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sb-accent ${
              active
                ? 'border-sb-accent bg-sb-surface'
                : 'border-sb-line bg-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <span aria-hidden="true">{l.flag}</span>
          </button>
        );
      })}
    </div>
  );
}

// A plain, standalone page in the site's look: the Reflex Blue band, one
// readable column, and the site footer.
export default function InfoPage({ pages }) {
  const [lang, setLangState] = useState(() =>
    pickLang({
      search: window.location.search,
      stored: readStoredLang(),
      languages: navigator.languages ?? [navigator.language],
    }),
  );
  const page = pages[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${page.title} · ${ui[lang].site}`;
  }, [lang, page.title]);

  const setLang = (next) => {
    setLangState(next);
    storeLang(next);
    // Keep the URL shareable in the chosen language, without a history entry.
    window.history.replaceState(null, '', withLang(window.location.pathname, next));
  };

  return (
    <div className="flex min-h-screen flex-col bg-ground text-ink">
      <header className="bg-sb-bg text-sb-ink">
        <div className="mx-auto box-border flex w-full max-w-[720px] items-center gap-2.5 px-6 py-4">
          <a href="/" className="flex items-center gap-2.5 text-sb-ink no-underline">
            <Mark size={34} veins accent="var(--sb-accent)" className="flex-none" />
            <span className="text-[19px] leading-none font-bold">{ui[lang].site}</span>
          </a>
          <LangToggle lang={lang} setLang={setLang} />
        </div>
      </header>
      <main className="mx-auto box-border w-full max-w-[720px] flex-1 px-6 pt-10 pb-14">
        <h1 className="m-0 mb-3 text-[32px] leading-tight font-bold text-ink">{page.title}</h1>
        <div className="mb-8">
          <Paragraphs
            items={page.intro}
            lang={lang}
            className="m-0 mb-3 text-[17px] leading-relaxed text-body2"
          />
        </div>
        <div className="flex flex-col gap-6">
          {page.sections.map((s) => (
            <Section key={s.heading} {...s} lang={lang} />
          ))}
        </div>
        {page.outro && (
          <div className="mt-10 border-t border-line pt-6">
            <Paragraphs items={page.outro} lang={lang} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
