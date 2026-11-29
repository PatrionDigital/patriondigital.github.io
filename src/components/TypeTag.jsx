import { Gamepad2, Wrench } from 'lucide-react';

export default function TypeTag({ kind, size = 'sm', className = '' }) {
  const game = kind === 'GAME';
  const Icon = game ? Gamepad2 : Wrench;
  const dims = size === 'md' ? 'gap-1.5 px-2.5 py-1 text-xs' : 'gap-1 px-1.5 py-0.5 text-[10px]';
  return (
    <span
      className={`inline-flex items-center rounded-[3px] font-mono font-semibold uppercase tracking-wider ${dims} ${className}`}
      style={{
        background: game ? 'var(--c-game)' : 'var(--c-tool)',
        color: game ? 'var(--c-onGame)' : 'var(--c-onTool)',
      }}
    >
      <Icon size={size === 'md' ? 14 : 11} aria-hidden="true" />
      {kind}
    </span>
  );
}
