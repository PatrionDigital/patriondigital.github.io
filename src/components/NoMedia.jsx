import { Gamepad2, Wrench } from 'lucide-react';

export default function NoMedia({ work, variant = 'thumb', className = '' }) {
  const game = work.kind === 'GAME';
  const Icon = game ? Gamepad2 : Wrench;
  const hero = variant === 'hero';
  return (
    <div
      role="img"
      aria-label={work.title}
      className={`flex h-full w-full flex-col items-start justify-between overflow-hidden rounded-[3px] ${hero ? 'min-h-64 p-8' : 'p-3'} ${className}`}
      style={{
        background: game ? 'var(--c-game)' : 'var(--c-tool)',
        color: game ? 'var(--c-onGame)' : 'var(--c-onTool)',
      }}
    >
      <Icon size={hero ? 32 : 18} aria-hidden="true" />
      <span className={`font-mono font-semibold leading-tight ${hero ? 'text-4xl' : 'text-base'}`} aria-hidden="true">
        {work.title}
      </span>
    </div>
  );
}
