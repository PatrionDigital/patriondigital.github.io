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

const link =
  'flex min-h-8 items-center gap-[7px] text-sm text-sb-ink no-underline hover:text-sb-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sb-accent';

export default function ContactLinks({ contact, inert }) {
  return (
    <section aria-label="Contact" inert={inert} className="mt-auto flex flex-none flex-col gap-1.5">
      <h2 className="m-0 font-mono text-xs font-medium tracking-[0.1em] text-sb-muted uppercase">
        Contact
      </h2>
      <a href={`mailto:${contact.email}`} className={`${link} gap-2`}>
        <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
        <span className="underline underline-offset-2">{contact.email}</span>
      </a>
      <div className="flex flex-col gap-0.5 pt-0.5">
        {contact.groups.map((group) => {
          const items = group.items.filter((item) => !item.hidden);
          if (items.length === 0) return null;
          return (
            <div key={group.key} className="grid grid-cols-3 gap-x-3">
              {items.map((item) => {
                const Icon = CONTACT_ICONS[item.key];
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link}
                  >
                    {Icon && <Icon size={18} />}
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}
