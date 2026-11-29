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

// The phone screen: header band, content area, selector and bottom bar. The
// page never scrolls; only the Contact list and item pages scroll inside.
export default function MobileLayout() {
  const [section, setSection] = useState('works');
  const [worksFilter, setWorksFilter] = useState('all');
  const [creditsFilter, setCreditsFilter] = useState('all');
  const [index, setIndex] = useState({ works: 0, credits: 0 });
  const [openItem, setOpenItem] = useState(null);
  const carouselRef = useRef(null);
  const wasOpen = useRef(false);

  // Hand focus back to the carousel when an item page closes.
  useEffect(() => {
    if (openItem) {
      wasOpen.current = true;
    } else if (wasOpen.current) {
      wasOpen.current = false;
      carouselRef.current?.focus({ preventScroll: true });
    }
  }, [openItem]);

  const inCarousel = section === 'works' || section === 'credits';
  const filter = section === 'works' ? worksFilter : creditsFilter;
  const list =
    section === 'works'
      ? filterWorks(works, worksFilter)
      : section === 'credits'
        ? filterCredits(credits, creditsFilter)
        : [];

  const selectSection = (key) => {
    wasOpen.current = false;
    setOpenItem(null);
    setSection(key);
  };

  const changeFilter = (key) => {
    if (section === 'works') setWorksFilter(key);
    else setCreditsFilter(key);
    setIndex((current) => ({ ...current, [section]: 0 }));
  };

  const setSectionIndex = (i) => setIndex((current) => ({ ...current, [section]: i }));

  const renderItem =
    section === 'works'
      ? (work) => <WorkTile work={work} onOpen={() => setOpenItem({ type: 'work', work })} />
      : (credit) => (
          <CreditTile credit={credit} onOpen={() => setOpenItem({ type: 'credit', credit })} />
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
            onBack={() => setOpenItem(null)}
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
