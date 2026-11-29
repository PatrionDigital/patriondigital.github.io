import { AtSign, Briefcase, LayoutGrid } from 'lucide-react';

const SECTIONS = [
  { key: 'works', label: 'Works', Icon: LayoutGrid },
  { key: 'credits', label: 'Credits', Icon: Briefcase },
  { key: 'contact', label: 'Contact', Icon: AtSign },
];

// Works · Credits · Contact, an icon over a label; the active one is filled.
export default function BottomNav({ section, onSelect }) {
  return (
    <nav
      aria-label="Sections"
      className="flex flex-none gap-2 border-t border-line bg-surface px-4 pt-2 pb-[max(14px,env(safe-area-inset-bottom))]"
    >
      {SECTIONS.map((entry) => {
        const { key, label, Icon } = entry;
        const active = key === section;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            aria-current={active ? 'page' : undefined}
            className="flex min-h-14 flex-1 cursor-pointer flex-col items-center justify-center gap-[3px] rounded-[3px] text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            style={{
              border: `1.5px solid ${active ? 'var(--c-primary)' : 'var(--c-line)'}`,
              background: active ? 'var(--c-primary)' : 'var(--c-surface)',
              color: active ? 'var(--c-onPrimary)' : 'var(--c-ink)',
            }}
          >
            <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
