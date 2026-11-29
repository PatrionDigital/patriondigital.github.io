// A segmented control above the bottom bar: All · Games · Tools on Works,
// All · Square Enix · Patrion Digital on Credits.
// options: [{ key, label, count, Icon? }]
export default function Selector({ label, options, value, onChange }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="mx-4 mb-2 flex flex-none overflow-hidden rounded-[3px] bg-surface"
      style={{ border: '1.5px solid var(--c-lineStrong)' }}
    >
      {options.map(({ key, label: text, count, Icon }) => {
        const on = key === value;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            aria-pressed={on}
            className="inline-flex min-h-10 flex-auto cursor-pointer items-center justify-center gap-[5px] border-0 px-2 text-[13px] whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            style={{
              background: on ? 'var(--c-primary)' : 'var(--c-surface)',
              color: on ? 'var(--c-onPrimary)' : 'var(--c-ink)',
            }}
          >
            {Icon && <Icon size={14} aria-hidden="true" />}
            <span>{text}</span>
            <span className="font-mono text-[11px] opacity-75">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
