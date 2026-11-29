"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const LINE_ONE = "Enterprise software, AI systems,";
const LINE_TWO = "and automation you can ship with confidence.";

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
}

function useWordReveal(enabled: boolean) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();
  const [activeCount, setActiveCount] = useState(0);
  const words = `${LINE_ONE} ${LINE_TWO}`.split(" ");
  const shownCount = reduced || !enabled ? words.length : activeCount;

  useEffect(() => {
    if (reduced || !enabled) return;

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        let i = 0;
        const tick = () => {
          i += 1;
          setActiveCount(i);
          if (i < words.length) {
            window.setTimeout(tick, 70);
          }
        };
        tick();
        observer.disconnect();
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled, reduced, words.length]);

  return { ref, words, activeCount: shownCount };
}

export function TaglineReveal() {
  const { ref, words, activeCount } = useWordReveal(true);
  const splitAt = LINE_ONE.split(" ").length;

  return (
    <section className="band" aria-label="Tagline">
      <div className="band-inner py-12 sm:py-14">
        <p ref={ref} className="heading-3 max-w-[720px]">
          {words.map((word, index) => {
            const active = index < activeCount;
            const breakAfter = index + 1 === splitAt;
            return (
              <span key={`${word}-${index}`}>
                <span
                  className={`ease-out-soft inline-block transition duration-500 ${
                    active
                      ? "translate-y-0 text-white opacity-100"
                      : "translate-y-2 text-white/35"
                  }`}
                >
                  {word}
                </span>
                {breakAfter ? <br /> : " "}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
