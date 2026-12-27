import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LANGS, ui } from '@/content/pages';
import { pickLang, readStoredLang, storeLang } from './lang';
import { isExternal, isInternal, parseInline } from './inline';
import Mark from '@/components/Mark';
import Footer from '@/components/desktop/Footer';

const linkClass =
  'font-medium text-primary underline decoration-1 underline-offset-[3px] hover:decoration-2';
const textClass = 'm-0 mb-3 text-[15px] leading-relaxed text-body2';

function Inline({ text }) {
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
        <a key={i} href={part.href} className={linkClass}>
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

function Paragraphs({ items = [], className = textClass }) {
  return items.map((p) => (
    <p key={p} className={className}>
      <Inline text={p} />
    </p>
  ));
}

function Section({ heading, paragraphs, list, after }) {
  return (
    <section className="border-t border-line pt-6">
      <h2 className="m-0 mb-3 text-[19px] leading-snug font-semibold text-ink">{heading}</h2>
      <Paragraphs items={paragraphs} />
      {list && (
        <ul className="m-0 mb-3 flex list-disc flex-col gap-1 pl-5 text-[15px] leading-relaxed text-body2">
          {list.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      )}
      <Paragraphs items={after} />
    </section>
  );
}

// Top-right language menu. A native select, so it works with touch, keyboard
// and screen readers on every platform.
function LangMenu({ lang, setLang }) {
  return (
    <label className="relative ml-auto flex-none">
      <span className="sr-only">{ui[lang].language}</span>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        className="h-10 cursor-pointer appearance-none rounded-[2px] border-[1.5px] border-sb-line-strong bg-sb-surface py-0 pr-8 pl-3 font-sans text-[14px] text-sb-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sb-accent"
      >
        {LANGS.map((l) => (
          <option key={l.code} value={l.code} lang={l.tag}>
            {`${l.flag} ${l.label}`}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        strokeWidth={2}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-sb-accent"
      />
    </label>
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
    document.documentElement.lang = LANGS.find((l) => l.code === lang)?.tag ?? lang;
    document.title = `${page.title} · ${ui[lang].site}`;
  }, [lang, page.title]);

  const setLang = (next) => {
    setLangState(next);
    storeLang(next);
    // A ?lang= in the address would override the choice on the next visit.
    if (new URLSearchParams(window.location.search).has('lang')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-ground text-ink">
      <header className="bg-sb-bg text-sb-ink">
        <div className="mx-auto box-border flex w-full max-w-[720px] items-center gap-2.5 px-6 py-4">
          <a href="/" className="flex items-center gap-2.5 text-sb-ink no-underline">
            <Mark size={34} veins accent="var(--sb-accent)" className="flex-none" />
            <span className="text-[19px] leading-none font-bold whitespace-nowrap">{ui[lang].site}</span>
          </a>
          <LangMenu lang={lang} setLang={setLang} />
        </div>
      </header>
      <main className="mx-auto box-border w-full max-w-[720px] flex-1 px-6 pt-10 pb-14">
        <h1 className="m-0 mb-3 text-[32px] leading-tight font-bold text-ink">{page.title}</h1>
        <div className="mb-8">
          <Paragraphs
            items={page.intro}
            className="m-0 mb-3 text-[17px] leading-relaxed text-body2"
          />
        </div>
        <div className="flex flex-col gap-6">
          {page.sections.map((s) => (
            <Section key={s.heading} {...s} />
          ))}
        </div>
        {page.outro && (
          <div className="mt-10 border-t border-line pt-6">
            <Paragraphs items={page.outro} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
