import { useCallback, useMemo, useState } from 'react';
import { Gamepad2, Wrench } from 'lucide-react';
import { works } from '@/content';
import { filterWorks } from '@/lib/works';
import { paginate } from '@/lib/paging';
import { toHash } from '@/lib/route';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import { usePagedStack } from '@/hooks/usePagedStack';
import PagedStack from './PagedStack';
import WorkCard from './WorkCard';
import ItemPage from './ItemPage';

const FILTERS = [
  { key: 'all', label: 'All', Icon: null },
  { key: 'games', label: 'Games', Icon: Gamepad2 },
  { key: 'tools', label: 'Tools', Icon: Wrench },
];

const COUNTS = Object.fromEntries(FILTERS.map((f) => [f.key, filterWorks(works, f.key).length]));
const TITLES = Object.fromEntries(works.map((w) => [w.slug, w.title]));
const titleOf = (slug) => TITLES[slug] ?? slug;

const ARROW =
  'h-10 w-10 cursor-pointer rounded-[2px] border-[1.5px] border-line-strong bg-surface text-lg text-ink disabled:cursor-default disabled:opacity-40';

function FilterBar({ filter, onPick }) {
  return (
    <div
      role="group"
      aria-label="Filter the work"
      className="inline-flex overflow-hidden rounded-[2px] border-[1.5px] border-line-strong"
    >
      {FILTERS.map(({ key, label, Icon }) => {
        const on = filter === key;
        return (
          <button
            key={key}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(key)}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 border-0 px-4 text-sm"
            style={{
              background: on ? 'var(--c-primary)' : 'var(--c-surface)',
              color: on ? 'var(--c-onPrimary)' : 'var(--c-ink)',
            }}
          >
            {Icon && <Icon size={16} aria-hidden="true" />}
            <span>{label}</span> <span className="font-mono text-xs opacity-75">{COUNTS[key]}</span>
          </button>
        );
      })}
    </div>
  );
}

function Pager({ page, pageCount, goPage }) {
  if (pageCount <= 1) return null;
  return (
    <div className="ml-auto flex items-center gap-2 text-[13px] text-muted">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page === 0}
        onClick={() => goPage(page - 1)}
        className={ARROW}
      >
        ‹
      </button>
      <span aria-live="polite">{`Page ${page + 1} of ${pageCount}`}</span>
      <button
        type="button"
        aria-label="Next page"
        disabled={page === pageCount - 1}
        onClick={() => goPage(page + 1)}
        className={ARROW}
      >
        ›
      </button>
    </div>
  );
}

// The desktop work panel: filter + pager header over the paged stacking list.
// While route.workSlug is set, the list gives way to the item page.
export default function WorksPanel({ route, setRoute }) {
  const reducedMotion = useReducedMotion();
  const shown = useMemo(() => filterWorks(works, route.filter), [route.filter]);

  // A Built with / Used in link to a card the filter hides switches to All and
  // starts the rebuilt list at that card.
  const [pendingJump, setPendingJump] = useState(null);
  const jumpIndex = pendingJump ? shown.findIndex((w) => w.slug === pendingJump) : -1;

  const stack = usePagedStack({
    count: shown.length,
    resetKey: route.filter,
    initialAnchor: Math.max(0, jumpIndex),
    reducedMotion,
  });
  const { layout, page, goPage, goToIndex } = stack;
  const pages = useMemo(() => paginate(shown, layout.perPage), [shown, layout.perPage]);

  const pickFilter = (filter) => {
    setPendingJump(null);
    setRoute({ filter, workSlug: null });
  };

  const openDetails = useCallback(
    (workSlug) => setRoute({ ...route, workSlug }),
    [route, setRoute],
  );

  const jumpTo = useCallback(
    (slug) => {
      const index = shown.findIndex((w) => w.slug === slug);
      if (index >= 0) {
        goToIndex(index);
      } else {
        setPendingJump(slug);
        setRoute({ filter: 'all', workSlug: null });
      }
    },
    [shown, goToIndex, setRoute],
  );

  const current = route.workSlug ? works.find((w) => w.slug === route.workSlug) : null;
  if (current) {
    return (
      <div data-part="item-page" className="flex min-h-0 flex-auto flex-col">
        <ItemPage
          work={current}
          siblings={shown.some((w) => w.slug === current.slug) ? shown : works}
          onBack={() => setRoute({ ...route, workSlug: null })}
          onOpen={openDetails}
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-auto flex-col gap-4">
      <div className="flex flex-none flex-wrap items-center gap-2.5">
        <FilterBar filter={route.filter} onPick={pickFilter} />
        <Pager page={page} pageCount={layout.pageCount} goPage={goPage} />
      </div>
      <PagedStack
        pages={pages}
        stack={stack}
        reducedMotion={reducedMotion}
        renderCard={(work) => (
          <WorkCard
            key={work.slug}
            work={work}
            titleOf={titleOf}
            detailsHref={toHash({ ...route, workSlug: work.slug })}
            onDetails={openDetails}
            onJump={jumpTo}
          />
        )}
      />
    </div>
  );
}
