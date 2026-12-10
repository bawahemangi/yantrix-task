import { useEffect, useRef, useState } from 'react';

function formatNumber(val, decimals) {
  return decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
}

/**
 * Reusable StrictMode-safe CountUp component.
 * Initial render always shows the final value `to`.
 * Animates from `from` -> `to` once when visible (with 1.5s fallback) and always lands on `to`.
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
  const [display, setDisplay] = useState(to);
  const elRef = useRef(null);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!active || completedRef.current) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      completedRef.current = true;
      setDisplay(to);
      onDone?.();
      return;
    }

    let cancelled = false;
    let started = false;
    let rafId = 0;
    let delayTimer = 0;
    let fallbackTimer = 0;
    let observer = null;

    const startAnimation = () => {
      if (started || cancelled || completedRef.current) return;
      started = true;
      window.clearTimeout(fallbackTimer);
      observer?.disconnect();

      const run = () => {
        if (cancelled) return;
        const start = performance.now();
        const tick = (now) => {
          if (cancelled) return;
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          const current = from + (to - from) * eased;

          if (progress >= 1) {
            completedRef.current = true;
            setDisplay(to);
            onDone?.();
            return;
          }
          setDisplay(current);
          rafId = requestAnimationFrame(tick);
        };
        setDisplay(from);
        rafId = requestAnimationFrame(tick);
      };

      if (delay > 0) {
        delayTimer = window.setTimeout(run, delay);
      } else {
        run();
      }
    };

    const el = elRef.current;
    if (typeof IntersectionObserver !== 'undefined' && el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        startAnimation();
      } else {
        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) startAnimation();
          },
          { threshold: 0.1 }
        );
        observer.observe(el);
        fallbackTimer = window.setTimeout(startAnimation, 1500);
      }
    } else {
      startAnimation();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(delayTimer);
      window.clearTimeout(fallbackTimer);
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [active, delay, duration, from, onDone, to]);

  const finalText = `${formatNumber(to, decimals)}${suffix}`;
  const visualText = formatNumber(display, decimals);

  return (
    <span ref={elRef} className="countup">
      <span className="sr-only">{finalText}</span>
      <span className="countup__vis" aria-hidden="true">
        {visualText}
        {suffix && <span className="countup__suf">{suffix}</span>}
      </span>
    </span>
  );
}
