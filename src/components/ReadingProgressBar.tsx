import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export function ReadingProgressBar() {
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const [isScrollable, setIsScrollable] = useState(false);

  useEffect(() => {
    const checkScrollable = () => {
      const scrollable =
        document.documentElement.scrollHeight > window.innerHeight + 64;
      setIsScrollable(scrollable);
    };

    checkScrollable();
    const observer = new ResizeObserver(checkScrollable);
    observer.observe(document.documentElement);
    window.addEventListener('resize', checkScrollable, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', checkScrollable);
    };
  }, [pathname]);

  if (!isScrollable) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none bg-transparent"
    >
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#52C8F5] shadow-[0_0_8px_rgba(82,200,245,0.4)]"
        style={{
          scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress,
        }}
      />
    </div>
  );
}
