import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { GitHubIcon } from './icons/brand';

const BTN = 'inline-flex items-center justify-center gap-2 rounded-[3px] px-4 py-2 font-mono text-sm font-semibold';

export default function PlayButton({ work, className = '' }) {
  const linkRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (work.kind !== 'GAME') return;
    const itch = window.Itch;
    if (itch?.attachBuyButton && linkRef.current) {
      try {
        itch.attachBuyButton(linkRef.current, { user: 'patriondigital', game: work.slug });
      } catch {
        /* the plain link still works */
      }
    }
  }, [work.kind, work.slug]);

  useEffect(() => () => clearTimeout(timer.current), []);

  if (work.kind === 'GAME') {
    return (
      <a
        ref={linkRef}
        href={work.href}
        className={`${BTN} ${className}`}
        style={{ background: 'var(--c-game)', color: 'var(--c-onGame)' }}
      >
        Play free on itch.io
      </a>
    );
  }

  if (!work.isPublic) {
    return (
      <button
        type="button"
        disabled
        className={`${BTN} cursor-not-allowed opacity-60 ${className}`}
        style={{ background: 'var(--c-fill)', color: 'var(--c-muted)' }}
      >
        Coming soon
      </button>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(work.installUrl);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <a
        href={work.href}
        className={BTN}
        style={{ background: 'var(--c-tool)', color: 'var(--c-onTool)' }}
      >
        <GitHubIcon size={16} /> View on GitHub
      </a>
      <button
        type="button"
        onClick={copy}
        className={`${BTN} border`}
        style={{ borderColor: 'var(--c-lineStrong)', color: 'var(--c-ink)' }}
      >
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {copied ? 'Copied' : 'Copy install URL'}
      </button>
    </div>
  );
}
