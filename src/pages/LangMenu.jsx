import { ChevronDown } from 'lucide-react';
import { LANGS, ui } from '@/content/pages';

// Top-right language menu. A native select, so it works with touch, keyboard
// and screen readers on every platform.
export default function LangMenu({ lang, setLang }) {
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
