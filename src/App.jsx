import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useHashRoute } from '@/lib/route';
import { works } from '@/content';
import { homePictures } from '@/pictures/home';
import { PicturesContext } from '@/hooks/usePictureUrl';
import DesktopLayout from '@/components/desktop/DesktopLayout';
import WorksPanel from '@/components/desktop/WorksPanel';
import MobileLayout from '@/components/mobile/MobileLayout';

const knownSlugs = works.map((w) => w.slug);

// One hash route for both layouts, so a link (or a resize across the
// breakpoint) shows the same filter and item on desktop and phone.
export default function App() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [route, setRoute] = useHashRoute(knownSlugs);
  return (
    <PicturesContext value={homePictures}>
      {isDesktop ? (
        <DesktopLayout panel={<WorksPanel route={route} setRoute={setRoute} />} />
      ) : (
        <MobileLayout route={route} setRoute={setRoute} />
      )}
    </PicturesContext>
  );
}
