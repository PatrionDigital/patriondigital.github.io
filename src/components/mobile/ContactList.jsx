import { Mail } from 'lucide-react';
import {
  XIcon,
  BlueskyIcon,
  LinkedInIcon,
  YouTubeIcon,
  ItchIcon,
  GitHubIcon,
  OpenUpmIcon,
} from '@/components/icons/brand';

const CONTACT_ICONS = {
  x: XIcon,
  bluesky: BlueskyIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
  itch: ItchIcon,
  github: GitHubIcon,
  openupm: OpenUpmIcon,
};

const ROW =
  'flex min-h-14 items-center gap-3 px-3.5 py-1.5 no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary';

// The phone Contact page: an Email row, then Social / Games & video / Code,
// each row with an icon, the site name and the handle written out.
export default function ContactList({ contact }) {
  return (
    <div className="flex min-h-0 flex-auto flex-col gap-4 overflow-y-auto pb-2">
      <a
        href={`mailto:${contact.email}`}
        className={`${ROW} rounded-[3px] bg-sb-bg text-sb-ink`}
      >
        <Mail size={20} strokeWidth={1.8} aria-hidden="true" className="flex-none" />
        <span className="flex flex-col">
          <span className="font-bold">Email</span>
          <span className="font-mono text-[13px] text-sb-accent">{contact.email}</span>
        </span>
      </a>

      {contact.groups.map((group) => {
        const items = group.items.filter((item) => !item.hidden);
        if (items.length === 0) return null;
        return (
          <section
            key={group.key}
            aria-labelledby={`contact-${group.key}`}
            className="flex flex-col gap-1.5"
          >
            <h3
              id={`contact-${group.key}`}
              className="m-0 font-mono text-xs font-medium tracking-[0.1em] text-muted uppercase"
            >
              {group.title}
            </h3>
            <div
              className="flex flex-col rounded-[3px] bg-surface"
              style={{ border: '1.5px solid var(--c-line)' }}
            >
              {items.map((item, i) => {
                const Icon = CONTACT_ICONS[item.key];
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${ROW} text-ink`}
                    style={i < items.length - 1 ? { borderBottom: '1px solid var(--c-line)' } : undefined}
                  >
                    <span className="inline-flex w-5 flex-none justify-center">
                      {Icon && <Icon size={20} />}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="font-bold">{item.site}</span>
                      <span className="font-mono text-[13px] break-all text-muted">
                        {item.handle}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
