import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { AppleIcon, GitHubIcon, SteamIcon } from './icons/brand';
import { isOut } from '@/lib/launch';

const ITCH_API_SELECTOR = 'script[src="https://static.itch.io/api.js"]';

const BTN = 'inline-flex items-center justify-center gap-2 rounded-[3px] px-4 py-2 font-mono text-sm font-semibold';

const STORES = {
  steam: { Icon: SteamIcon, label: (out) => (out ? 'Get it on Steam' : 'Wishlist on Steam') },
  appstore: { Icon: AppleIcon, label: () => 'Get it on the App Store' },
};

function ComingSoon({ className }) {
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

function StoreButton({ store, className }) {
  const { Icon, label } = STORES[store.kind];
  return (
    <a
      href={store.href}
      className={`${BTN} ${className}`}
      style={{ background: 'var(--c-game)', color: 'var(--c-onGame)' }}
    >
      <Icon size={16} /> {label(isOut(store.launchAt))}
    </a>
  );
}

export default function PlayButton({ work, className = '' }) {
  const linkRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  // itch.io's api.js loads async (index.html) so it can never hold up the
  // page. Attach now if it is already here, otherwise when it loads; until
  // then (or if it never loads) the plain link to the game page works.
  useEffect(() => {
    if (work.kind !== 'GAME') return undefined;
    const attach = () => {
      const itch = window.Itch;
      if (!itch?.attachBuyButton || !linkRef.current) return;
      try {
        itch.attachBuyButton(linkRef.current, { user: 'patriondigital', game: work.slug });
      } catch {
        /* the plain link still works */
      }
    };
    if (window.Itch) {
      attach();
      return undefined;
    }
    const script = document.querySelector(ITCH_API_SELECTOR);
    if (!script) return undefined;
    script.addEventListener('load', attach, { once: true });
    return () => script.removeEventListener('load', attach);
  }, [work.kind, work.slug]);

  useEffect(() => () => clearTimeout(timer.current), []);

  if (work.comingSoon) return <ComingSoon className={className} />;
  if (work.store) return <StoreButton store={work.store} className={className} />;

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
    return <ComingSoon className={className} />;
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
        <span data-part="copy-label">{copied ? 'Copied' : 'Copy install URL'}</span>
      </button>
    </div>
  );
}
