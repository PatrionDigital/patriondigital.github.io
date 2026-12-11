import { contact } from '@/content';
import { LAST_UPDATED } from '@/content/pages';
import Mark from '@/components/Mark';
import Footer from '@/components/desktop/Footer';

const linkClass =
  'font-medium text-primary underline decoration-1 underline-offset-[3px] hover:decoration-2';

function Section({ heading, paragraphs = [], list, email, link }) {
  return (
    <section className="border-t border-line pt-6">
      <h2 className="m-0 mb-3 text-[19px] leading-snug font-semibold text-ink">{heading}</h2>
      {paragraphs.map((p) => (
        <p key={p} className="m-0 mb-3 text-[15px] leading-relaxed text-body2">
          {p}
        </p>
      ))}
      {list && (
        <ul className="m-0 mb-3 list-disc pl-5 text-[15px] leading-relaxed text-body2">
          {list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {email && (
        <p className="m-0 mb-3 text-[15px]">
          <a href={`mailto:${contact.email}`} className={`${linkClass} font-mono`}>
            {contact.email}
          </a>
        </p>
      )}
      {link && (
        <p className="m-0 mb-3 text-[15px]">
          <a href={link.href} className={linkClass}>
            {link.label}
          </a>
        </p>
      )}
    </section>
  );
}

// A plain, standalone page in the site's look: the Reflex Blue band, one
// readable column, and the site footer.
export default function InfoPage({ page }) {
  return (
    <div className="flex min-h-screen flex-col bg-ground text-ink">
      <header className="bg-sb-bg text-sb-ink">
        <div className="mx-auto box-border flex w-full max-w-[720px] items-center gap-2.5 px-6 py-4">
          <a href="/" className="flex items-center gap-2.5 text-sb-ink no-underline">
            <Mark size={34} veins accent="var(--sb-accent)" className="flex-none" />
            <span className="text-[19px] leading-none font-bold">Patrion Digital</span>
          </a>
        </div>
      </header>
      <main className="mx-auto box-border w-full max-w-[720px] flex-1 px-6 pt-10 pb-14">
        <h1 className="m-0 mb-3 text-[32px] leading-tight font-bold text-ink">{page.title}</h1>
        <p className="m-0 mb-8 text-[17px] leading-relaxed text-body2">{page.lede}</p>
        <div className="flex flex-col gap-6">
          {page.sections.map((s) => (
            <Section key={s.heading} {...s} />
          ))}
        </div>
        <p className="m-0 mt-10 font-mono text-xs text-muted">Last updated {LAST_UPDATED}</p>
      </main>
      <Footer />
    </div>
  );
}
