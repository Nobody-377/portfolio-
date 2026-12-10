import { useEffect, useRef, useState } from "react";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/**
 * Observe element visibility once it enters viewport and return [ref, isVisible].
 */
export function useInView(options = {}) {
  const { threshold = 0.14, rootMargin = "0px 0px -48px 0px", once = true } = options;
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [observed, setObserved] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setObserved(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setObserved(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once, reduced]);

  return [ref, reduced || observed];
}

/**
 * Drives CSS custom properties (--scroll-y, --scroll-pct) at 60fps via rAF
 * without triggering React re-renders on every scroll tick.
 */
export function useScrollCssVars() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      document.documentElement.style.setProperty("--scroll-y", "0");
      document.documentElement.style.setProperty("--scroll-pct", "0");
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = window.scrollY || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const pct = Math.min(1, Math.max(0, y / maxScroll));
      document.documentElement.style.setProperty("--scroll-y", String(y));
      document.documentElement.style.setProperty("--scroll-pct", pct.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reduced]);
}

/**
 * Returns pointer event handlers for 3D perspective tilt + radial glow using e.currentTarget.
 */
export function usePointerTilt(maxDeg = 7) {
  const reduced = useReducedMotion();

  const onMouseMove = (e) => {
    if (reduced) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxDeg * 2;
    const ry = (px - 0.5) * maxDeg * 2;
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  };

  const onMouseLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return { onMouseMove, onMouseLeave };
}
