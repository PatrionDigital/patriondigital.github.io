import { Play } from 'lucide-react';
import { AppleIcon, ItchIcon, SteamIcon } from '@/components/icons/brand';
import { isOut } from '@/lib/launch';

// Before a game has a store page, its trailer is the main button.
export default function StoreLinks({ game, t }) {
  const steam = game.store.kind === 'steam';
  const Icon = steam ? SteamIcon : AppleIcon;
  const label = steam ? (isOut(game.launchAt) ? t.getSteam : t.wishlist) : t.appStore;
  return (
    <div className="flex flex-wrap gap-3">
      {game.store.href ? (
        <a href={game.store.href} className="mk-btn mk-btn-main">
          <Icon size={18} className="flex-none" /> {label}
        </a>
      ) : (
        <a href="#trailer" className="mk-btn mk-btn-main">
          <Play size={18} aria-hidden="true" className="flex-none" /> {t.watchTrailer}
        </a>
      )}
      {game.itch && (
        <a href={game.itch} className="mk-btn">
          <ItchIcon size={18} className="flex-none" /> {t.itch}
        </a>
      )}
    </div>
  );
}
