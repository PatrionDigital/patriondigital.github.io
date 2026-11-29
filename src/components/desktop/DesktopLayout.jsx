import Sidebar from './Sidebar';
import Footer from './Footer';

// The 100vh desktop shell: 360 px sidebar + work panel, fixed footer below.
// The page itself never scrolls; the panel manages its own scrolling.
export default function DesktopLayout({ panel = null }) {
  return (
    <div className="box-border flex h-screen flex-col overflow-hidden bg-ground text-[15px] leading-normal text-ink">
      <div className="mx-auto box-border flex min-h-0 w-full max-w-[1280px] flex-auto gap-10 px-8 pt-8">
        <Sidebar className="mb-4 w-[360px] flex-none" />
        <main className="flex min-h-0 min-w-0 flex-auto flex-col">{panel}</main>
      </div>
      <Footer />
    </div>
  );
}
