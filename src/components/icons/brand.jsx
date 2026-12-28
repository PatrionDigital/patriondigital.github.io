import { Package } from 'lucide-react';
import { siX, siBluesky, siYoutube, siGithub, siItchdotio, siSteam, siApple } from 'simple-icons';

function simple(path, label) {
  const Icon = ({ size = 20, className }) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={path} />
    </svg>
  );
  Icon.displayName = label;
  return Icon;
}

export const XIcon = simple(siX.path, 'XIcon');
export const BlueskyIcon = simple(siBluesky.path, 'BlueskyIcon');
export const YouTubeIcon = simple(siYoutube.path, 'YouTubeIcon');
export const GitHubIcon = simple(siGithub.path, 'GitHubIcon');
export const ItchIcon = simple(siItchdotio.path, 'ItchIcon');
export const SteamIcon = simple(siSteam.path, 'SteamIcon');
export const AppleIcon = simple(siApple.path, 'AppleIcon');

// Hand-drawn "in" mark (not in simple-icons).
export const LinkedInIcon = simple(
  'M4.5 2.5a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5ZM2.5 9h4v12.5h-4V9Zm7 0h3.8v1.8h.1c.5-1 1.8-2.1 3.8-2.1 4 0 4.8 2.6 4.8 6.1v6.7h-4v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v6h-4V9Z',
  'LinkedInIcon',
);

export const OpenUpmIcon = ({ size = 20, className }) => (
  <Package size={size} className={className} aria-hidden="true" />
);
