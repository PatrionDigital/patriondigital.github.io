import { contact } from '@/content';

// Footer order differs from the sidebar's grouping: code and work first.
const ORDER = ['github', 'linkedin', 'x', 'bluesky', 'youtube', 'itch', 'openupm'];

export default function Footer({ className = '' }) {
  const items = contact.groups
    .flatMap((group) => group.items)
    .filter((item) => !item.hidden)
    .sort((a, b) => ORDER.indexOf(a.key) - ORDER.indexOf(b.key));

  return (
    <footer
      className={`box-border flex-none border-t border-line bg-footer py-3.5 text-[13px] text-muted ${className}`}
    >
      <div className="mx-auto box-border flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 px-8">
        <span>© {new Date().getFullYear()} Patrion Digital</span>
        <span className="flex flex-wrap gap-3.5">
          <a href={`mailto:${contact.email}`} className="text-muted hover:text-ink">
            Email
          </a>
          {items.map((item) => (
            <a
              key={item.key}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
