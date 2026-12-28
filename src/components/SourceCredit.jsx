// Credits the original work a tool is ported from. parts: text in
// order, each with an optional href.
export default function SourceCredit({ parts }) {
  if (!parts) return null;
  return (
    <p
      data-part="source-credit"
      className="m-0 mt-2 pl-3 text-sm leading-relaxed text-muted"
      style={{ borderLeft: '3px solid var(--c-tool)' }}
    >
      {parts.map((part, i) =>
        part.href ? (
          <a
            key={i}
            href={part.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline decoration-1 underline-offset-[3px] hover:decoration-2"
          >
            {part.text}
          </a>
        ) : (
          part.text
        ),
      )}
    </p>
  );
}
