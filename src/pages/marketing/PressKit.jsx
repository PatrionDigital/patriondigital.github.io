import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, ExternalLink } from 'lucide-react';
import { contact } from '@/content';
import { fullText } from './text';

function CopyBlock({ title, text, t }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mk-card flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between gap-3">
        <h4 className="m-0 text-base font-semibold text-ink">{title}</h4>
        <button type="button" onClick={copy} className="mk-btn mk-btn-small" aria-label={`${t.copy}: ${title}`}>
          {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          <span aria-live="polite">{copied ? t.copied : t.copy}</span>
        </button>
      </div>
      <p className="m-0 max-h-[260px] overflow-y-auto text-[15px] leading-relaxed whitespace-pre-line text-body2" tabIndex={0}>
        {text}
      </p>
    </div>
  );
}

export default function PressKit({ game, copy, facts, t }) {
  const links = [
    [game.store.kind === 'steam' ? 'Steam' : 'App Store', game.store.href],
    ['itch.io', game.itch],
    [`${t.trailer} (YouTube)`, game.trailer?.youtube],
    ...contact.groups
      .flatMap((g) => g.items)
      .filter((i) => ['x', 'bluesky', 'youtube'].includes(i.key))
      .map((i) => [i.label, i.href]),
  ].filter(([, href]) => href);

  return (
    <section id="press" className="mk-press">
      <div className="mk-wrap flex flex-col gap-10 py-16 lg:py-20">
        <div>
          <h2 className="mk-h2">{t.press}</h2>
          <p className="mt-3 mb-0 text-[17px] text-body2">{t.pressIntro}</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="mk-h3">{t.facts}</h3>
            <dl className="m-0">
              {facts.map(([k, v, href]) => (
                <div key={k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,5fr)] gap-4 border-t border-line py-3 text-[15px]">
                  <dt className="text-muted">{k}</dt>
                  <dd className="m-0 text-ink">
                    {href ? (
                      <a href={href} className="mk-link">
                        {v}
                      </a>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <h3 className="mk-h3">{t.downloads}</h3>
            <ul className="m-0 list-none p-0">
              {game.downloads.map(([name, detail, href]) => {
                const local = href.startsWith('/');
                const Icon = local ? Download : ExternalLink;
                return (
                  <li key={href + name} className="border-t border-line">
                    <a href={href} {...(local ? { download: '' } : {})} className="mk-row">
                      <Icon size={16} aria-hidden="true" className="flex-none text-primary" />
                      <span className="min-w-0 flex-auto font-medium break-words text-ink">{name}</span>
                      <span className="text-right text-[13px] text-muted">{detail}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div>
          <h3 className="mk-h3">{t.copyHeading}</h3>
          <div className="grid gap-4 lg:grid-cols-2">
            <CopyBlock title={t.short} text={copy.short} t={t} />
            <CopyBlock title={t.long} text={fullText(copy)} t={t} />
          </div>
        </div>

        <div className="grid gap-8 text-[15px] leading-relaxed text-body2 lg:grid-cols-2">
          <div>
            <h3 className="mk-h3">{t.links}</h3>
            <p className="m-0 flex flex-wrap gap-x-5 gap-y-2">
              {links.map(([label, href]) => (
                <a key={label} href={href} className="mk-link">
                  {label}
                </a>
              ))}
              <a href="/support/" className="mk-link">
                {t.support}
              </a>
              <a href="/privacy/" className="mk-link">
                {t.privacy}
              </a>
            </p>
          </div>
          <div>
            <h3 className="mk-h3">{t.contact}</h3>
            <p className="m-0 mb-3">
              Patrion Digital,{' '}
              <a href={`mailto:${contact.email}`} className="mk-link">
                {contact.email}
              </a>
            </p>
            <p className="m-0">{t.permission}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
