import { useEffect, useRef, useState } from 'react';

function formatNumber(val, decimals) {
  return decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
}

/**
 * Reusable CountUp component using requestAnimationFrame + easeOutExpo.
 * Renders final value for screen readers/crawlers and animates visually once.
 */
export default function CountUp({
  from = 0,
  to,
  duration = 1550,
  suffix = '',
  decimals = 0,
  active = true,
  delay = 0,
  onDone,
}) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const noObserver = typeof IntersectionObserver === 'undefined';

  const [display, setDisplay] = useState(() =>
    reduced || noObserver ? to : from
  );
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;

    if (reduced || noObserver) {
      setDisplay(to);
      if (onDone) onDone();
      return;
    }

    let rafId = 0;
    let timerId = 0;

    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = from + (to - from) * eased;

        if (progress >= 1) {
          setDisplay(to);
          if (onDone) onDone();
          return;
        }
        setDisplay(current);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    if (delay > 0) {
      timerId = window.setTimeout(run, delay);
    } else {
      run();
    }

    return () => {
      window.clearTimeout(timerId);
      cancelAnimationFrame(rafId);
    };
  }, [active, delay, duration, from, noObserver, onDone, reduced, to]);

  const finalText = `${formatNumber(to, decimals)}${suffix}`;
  const visualText = formatNumber(display, decimals);

  return (
    <span className="countup">
      <span className="sr-only">{finalText}</span>
      <span className="countup__vis" aria-hidden="true">
        {visualText}
        {suffix && <span className="countup__suf">{suffix}</span>}
      </span>
    </span>
  );
}
