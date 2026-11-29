import { Fragment, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { companies, contact, intro } from '@/content';
import { companiesWithEntries } from '@/lib/credits';
import { useTheme } from '@/theme/ThemeProvider';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import Mark from '@/components/Mark';
import ExperienceCard, { ExperienceOverlay } from './ExperienceCard';
import ContactLinks from './ContactLinks';

// jsdom (and a not-yet-laid-out page) reports 0 for every size.
const FALLBACK_BODY_HEIGHT = 560;
const FALLBACK_CARD_HEIGHT = 140;

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  const Icon = theme === 'dark' ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="ml-auto inline-flex size-10 flex-none cursor-pointer items-center justify-center rounded-[2px] border-[1.5px] border-sb-line-strong bg-sb-surface p-0 text-sb-accent hover:bg-sb-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sb-accent"
    >
      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}

export default function Sidebar({ className = '' }) {
  const reducedMotion = useReducedMotion();
  const bodyRef = useRef(null);
  const cardRefs = useRef({});
  const lastOpenKey = useRef(null);
  // { key, from: { top, height }, to: { top, height } } while a card is expanded
  const [open, setOpen] = useState(null);

  const list = companiesWithEntries(companies);
  const openCompany = open ? list.find((c) => c.key === open.key) : null;

  // The visible part of the body: it scrolls on windows too short for it, so
  // the expanded card starts at the current scroll offset.
  const measureBody = () => ({
    top: bodyRef.current?.scrollTop || 0,
    height: bodyRef.current?.clientHeight || FALLBACK_BODY_HEIGHT,
  });

  const expand = (company) => {
    const card = cardRefs.current[company.key];
    lastOpenKey.current = company.key;
    setOpen({
      key: company.key,
      from: {
        top: card?.offsetTop || 0,
        height: card?.offsetHeight || FALLBACK_CARD_HEIGHT,
      },
      to: measureBody(),
    });
  };

  const collapse = () => setOpen(null);

  // Keep the expanded card filling the body when the window is resized.
  const isOpen = open !== null;
  useEffect(() => {
    if (!isOpen) return undefined;
    const onResize = () =>
      setOpen((current) => (current ? { ...current, to: measureBody() } : current));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isOpen]);

  // Hand focus back to the card's Show more once the overlay is dismissed.
  useEffect(() => {
    if (isOpen || !lastOpenKey.current) return;
    cardRefs.current[lastOpenKey.current]
      ?.querySelector('button[aria-expanded]')
      ?.focus({ preventScroll: true });
    lastOpenKey.current = null;
  }, [isOpen]);

  return (
    <aside
      className={`box-border flex min-w-0 flex-col overflow-hidden rounded-[4px] bg-sb-bg px-[22px] py-6 text-sb-ink short:py-4 ${className}`}
    >
      <div data-part="header" className="flex flex-none items-center gap-2.5 pb-4 short:pb-3">
        <Mark size={40} veins accent="var(--sb-accent)" className="flex-none text-sb-ink" />
        <h1 className="m-0 text-[26px] leading-[1.1] font-bold whitespace-nowrap">
          Patrick Davis
        </h1>
        <ThemeToggle />
      </div>

      <div
        ref={bodyRef}
        data-part="body"
        className={`relative flex min-h-0 flex-auto flex-col gap-4 overscroll-contain short:gap-2.5 ${
          isOpen ? 'overflow-hidden' : 'overflow-y-auto'
        }`}
      >
        <div inert={isOpen} className="flex flex-none flex-col gap-1.5">
          <p data-part="intro" className="m-0 text-base">
            {intro.lines.map((line, i) => (
              <Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </p>
          <p className="m-0 text-[13px] text-sb-accent">{intro.availability}</p>
        </div>

        {list.map((company) => (
          <ExperienceCard
            key={company.key}
            ref={(el) => {
              cardRefs.current[company.key] = el;
            }}
            company={company}
            expanded={open?.key === company.key}
            inert={isOpen}
            onShowMore={() => expand(company)}
          />
        ))}

        <AnimatePresence>
          {openCompany && (
            <ExperienceOverlay
              key={openCompany.key}
              company={openCompany}
              from={open.from}
              to={open.to}
              reducedMotion={reducedMotion}
              onClose={collapse}
            />
          )}
        </AnimatePresence>

        <ContactLinks contact={contact} inert={isOpen} />
      </div>
    </aside>
  );
}
