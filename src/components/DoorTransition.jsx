import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Going from page to page opens a door: a dark door covers the screen for a
// moment and swings away to show the new page. Skipped on the first page, on
// Government (calm on purpose) and, through CSS, for reduced motion.
const CALM = ["/government", "/", "/island"];

const DoorTransition = () => {
  const { pathname, hash } = useLocation();
  const kind = useNavigationType();
  const previous = useRef(pathname);
  const moved = previous.current !== pathname;

  useLayoutEffect(() => {
    // Start new pages at the top, or at the linked section. Back and forward
    // keep the browser's own scroll position.
    if (previous.current !== pathname && kind !== "POP") {
      const target = hash && document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    }
    // Set a moment later, so this render still knows that the page changed.
    const id = setTimeout(() => {
      previous.current = pathname;
    }, 0);
    return () => clearTimeout(id);
  }, [pathname, hash, kind]);

  if (!moved || CALM.includes(pathname)) return null;
  return (
    <div key={pathname} aria-hidden="true" className="door-transition">
      <div />
    </div>
  );
};

export default DoorTransition;
