import { useEffect, useRef, useState } from 'react';
import { Gamepad2, Wrench } from 'lucide-react';
import { works, companies, contact } from '@/content';
import { filterWorks } from '@/lib/works';
import { companiesWithEntries, flattenCredits } from '@/lib/credits';
import MobileHeader from './MobileHeader';
import BottomNav from './BottomNav';
import Selector from './Selector';
import Carousel from './Carousel';
import WorkTile from './WorkTile';
import CreditTile from './CreditTile';
import MobileItemPage from './MobileItemPage';
import ContactList from './ContactList';

const TITLES = { works: 'Works', credits: 'Credits', contact: 'Contact' };
const NOTES = { works: 'swipe ← →', credits: 'newest first' };

const credits = flattenCredits(companies);

const worksOptions = [
  { key: 'all', label: 'All', count: works.length },
  { key: 'games', label: 'Games', count: filterWorks(works, 'games').length, Icon: Gamepad2 },
  { key: 'tools', label: 'Tools', count: filterWorks(works, 'tools').length, Icon: Wrench },
];

const creditsOptions = [
  { key: 'all', label: 'All', count: credits.length },
  ...companiesWithEntries(companies).map((c) => ({
    key: c.key,
    label: c.name,
    count: credits.filter((credit) => credit.company === c.key).length,
  })),
];

function filterCredits(list, filter) {
  return filter === 'all' ? list : list.filter((c) => c.company === filter);
}

function initialView() {
  return {
    section: 'works',
    index: { works: 0, credits: 0 },
    openCredit: null,
    // the route this view last followed
    synced: { filter: 'all', workSlug: null },
  };
}

// Follow the hash route: a new works filter starts the carousel at its first
// tile; a work route (deep link, Open →, Back/Forward) shows Works with that
// work's item page, the carousel on its tile so "← Works" lands there.
function followRoute(view, route) {
  let index = view.index;
  let { section, openCredit } = view;
  if (route.filter !== view.synced.filter) index = { ...index, works: 0 };
  if (route.workSlug && route.workSlug !== view.synced.workSlug) {
    const at = filterWorks(works, route.filter).findIndex((w) => w.slug === route.workSlug);
    if (at >= 0) index = { ...index, works: at };
    section = 'works';
    openCredit = null;
  }
  return { section, index, openCredit, synced: { filter: route.filter, workSlug: route.workSlug } };
}

// The phone screen: header band, content area, selector and bottom bar. The
// page never scrolls; only the Contact list and item pages scroll inside.
// The works filter and the open work come from the hash route (as on
// desktop), so links work and Back closes an item page; Credits and Contact
// stay out of the URL.
export default function MobileLayout({ route, setRoute }) {
  const [creditsFilter, setCreditsFilter] = useState('all');
  const [viewState, setView] = useState(() => followRoute(initialView(), route));
  let view = viewState;
  if (view.synced.filter !== route.filter || view.synced.workSlug !== route.workSlug) {
    view = followRoute(view, route);
    setView(view);
  }
  const { section, index, openCredit } = view;
  const worksFilter = route.filter;
  const openWork =
    section === 'works' && route.workSlug ? works.find((w) => w.slug === route.workSlug) : null;
  const openItem = openCredit
    ? { type: 'credit', credit: openCredit }
    : openWork
      ? { type: 'work', work: openWork }
      : null;
  const openKey = openCredit
    ? `credit:${openCredit.company}-${openCredit.title}`
    : openWork
      ? `work:${openWork.slug}`
      : null;

  const carouselRef = useRef(null);
  const wasOpen = useRef(false);

  // Hand focus back to the carousel when an item page closes.
  useEffect(() => {
    if (openKey) {
      wasOpen.current = true;
    } else if (wasOpen.current) {
      wasOpen.current = false;
      carouselRef.current?.focus({ preventScroll: true });
    }
  }, [openKey]);

  const inCarousel = section === 'works' || section === 'credits';
  const filter = section === 'works' ? worksFilter : creditsFilter;
  const list =
    section === 'works'
      ? filterWorks(works, worksFilter)
      : section === 'credits'
        ? filterCredits(credits, creditsFilter)
        : [];

  const closeWork = () => setRoute({ filter: route.filter, workSlug: null });

  const selectSection = (key) => {
    wasOpen.current = false;
    if (route.workSlug) closeWork();
    setView((v) => ({ ...v, section: key, openCredit: null }));
  };

  const changeFilter = (key) => {
    if (section === 'works') setRoute({ filter: key, workSlug: null });
    else setCreditsFilter(key);
    setView((v) => ({ ...v, index: { ...v.index, [section]: 0 } }));
  };

  const setSectionIndex = (i) => setView((v) => ({ ...v, index: { ...v.index, [section]: i } }));

  const renderItem =
    section === 'works'
      ? (work) => (
          <WorkTile work={work} onOpen={() => setRoute({ filter: route.filter, workSlug: work.slug })} />
        )
      : (credit) => (
          <CreditTile credit={credit} onOpen={() => setView((v) => ({ ...v, openCredit: credit }))} />
        );

  const getKey =
    section === 'works' ? (work) => work.slug : (credit) => `${credit.company}-${credit.title}`;

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-ground text-[15px] leading-[1.45] text-ink supports-[height:100dvh]:h-dvh">
      <MobileHeader />

      <main className="relative flex min-h-0 flex-auto flex-col">
        <div
          inert={openItem !== null}
          className="box-border flex min-h-0 flex-auto flex-col px-4 pt-3.5 pb-2.5"
        >
          <div className="mb-2.5 flex flex-none items-baseline justify-between">
            <h2 className="m-0 text-2xl leading-tight font-bold">{TITLES[section]}</h2>
            {NOTES[section] && (
              <span className="font-mono text-xs text-muted">{NOTES[section]}</span>
            )}
          </div>
          {inCarousel ? (
            <Carousel
              key={`${section}-${filter}`}
              ref={carouselRef}
              label={TITLES[section]}
              items={list}
              index={index[section]}
              onIndexChange={setSectionIndex}
              getKey={getKey}
              renderItem={renderItem}
            />
          ) : (
            <ContactList contact={contact} />
          )}
        </div>

        {openItem && (
          <MobileItemPage
            item={openItem}
            backLabel={TITLES[section]}
            onBack={
              openItem.type === 'work'
                ? closeWork
                : () => setView((v) => ({ ...v, openCredit: null }))
            }
          />
        )}
      </main>

      {inCarousel && !openItem && (
        <Selector
          label={section === 'works' ? 'Show games or tools' : 'Show by employer'}
          options={section === 'works' ? worksOptions : creditsOptions}
          value={filter}
          onChange={changeFilter}
        />
      )}
      <BottomNav section={section} onSelect={selectSection} />
    </div>
  );
}
