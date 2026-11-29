import { useCallback, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SCROLL_PAD_BOTTOM, STACK_DEFAULTS, SHEET_GAP, stackStyle } from '@/lib/paging';

const MotionSection = motion.section;

// One page: a sticky sheet that peeks out above the pages rolled up over it,
// shrinking towards 0.94 as the next page covers it. Focus moving into a page
// that isn't on screen (Tab from a later page, say) brings that page back,
// since a covered page counts as in view and the browser won't scroll to it.
function Sheet({ index, pageCount, layout, scrollY, reducedMotion, onFocusPage, children }) {
  const { top, zIndex } = stackStyle(index, 0);
  const isLast = index === pageCount - 1;
  const start = layout.stickAt[index];
  const end = isLast ? start : layout.stickAt[index + 1];
  const scale = useTransform(scrollY, (y) => {
    if (reducedMotion || end <= start) return 1;
    const progress = Math.min(1, Math.max(0, (y - start) / (end - start)));
    return stackStyle(index, progress).scale;
  });

  return (
    <MotionSection
      aria-label={`Page ${index + 1} of ${pageCount}`}
      onFocusCapture={() => onFocusPage(index)}
      className="box-border flex flex-none flex-col gap-3 rounded-[4px] bg-sheet"
      style={{
        position: 'sticky',
        top,
        height: layout.heights[index],
        zIndex,
        scale,
        transformOrigin: 'top center',
        border: '1.5px solid var(--c-line)',
        padding: STACK_DEFAULTS.pad,
        boxShadow: '0 -8px 20px rgba(20, 24, 31, 0.10)',
        marginBottom: isLast ? 0 : SHEET_GAP,
      }}
    >
      {children}
    </MotionSection>
  );
}

// The scrolling column of pages. `stack` comes from usePagedStack.
export default function PagedStack({ pages, stack, reducedMotion, renderCard }) {
  const { layout, page, attach, onScroll, goPage } = stack;
  const onFocusPage = (index) => {
    if (index !== page) goPage(index, 'auto');
  };
  const containerRef = useRef(null);
  const { scrollY } = useScroll({ container: containerRef });

  const setContainer = useCallback(
    (el) => {
      containerRef.current = el;
      const detach = attach(el);
      return () => {
        detach();
        containerRef.current = null;
      };
    },
    [attach],
  );

  return (
    <div
      ref={setContainer}
      onScroll={onScroll}
      data-part="works-scroll"
      className="box-border flex min-h-0 flex-auto flex-col overflow-y-auto overscroll-contain pr-2"
      style={{ paddingBottom: SCROLL_PAD_BOTTOM }}
    >
      {pages.map((items, i) => (
        <Sheet
          key={i}
          index={i}
          pageCount={pages.length}
          layout={layout}
          scrollY={scrollY}
          reducedMotion={reducedMotion}
          onFocusPage={onFocusPage}
        >
          {items.map(renderCard)}
        </Sheet>
      ))}
    </div>
  );
}
