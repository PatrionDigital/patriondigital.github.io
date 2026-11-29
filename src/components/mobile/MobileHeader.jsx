import { Fragment } from 'react';
import { Moon, Sun } from 'lucide-react';
import { intro } from '@/content';
import { useTheme } from '@/theme/ThemeProvider';
import Mark from '@/components/Mark';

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
      className="ml-auto inline-flex size-10 flex-none cursor-pointer items-center justify-center rounded-[2px] border-[1.5px] border-sb-line-strong bg-sb-surface p-0 text-sb-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sb-accent"
    >
      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}

// The Reflex Blue band at the top of the phone screen.
export default function MobileHeader() {
  return (
    <header className="flex flex-none flex-col gap-1.5 bg-sb-bg px-4 pt-3.5 pb-3 text-sb-ink">
      <div className="flex items-center gap-2.5">
        <Mark size={34} veins accent="var(--sb-accent)" className="flex-none text-sb-ink" />
        <h1 className="m-0 text-[21px] leading-[1.1] font-bold whitespace-nowrap">Patrick Davis</h1>
        <ThemeToggle />
      </div>
      <p data-part="intro" className="m-0 text-[13px] text-sb-body2">
        {intro.lines.map((line, i) => (
          <Fragment key={line}>
            {i > 0 && <br />}
            {line}
          </Fragment>
        ))}
      </p>
      <p className="m-0 text-xs text-sb-accent">{intro.availability}</p>
    </header>
  );
}
