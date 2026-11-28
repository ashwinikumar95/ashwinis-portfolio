"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const LINE_ONE = "Ship the chatbot or automation";
const LINE_TWO = "you need this week, not next quarter.";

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
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24" aria-label="Tagline">
      <p ref={ref} className="heading-2 max-w-[680px]">
        {words.map((word, index) => {
          const active = index < activeCount;
          const breakAfter = index + 1 === splitAt;
          return (
            <span key={`${word}-${index}`}>
              <span
                className={`ease-out-soft inline transition duration-500 ${
                  active ? "text-white" : "text-white/30"
                }`}
              >
                {word}
              </span>
              {breakAfter ? <br /> : " "}
            </span>
          );
        })}
      </p>
    </section>
  );
}
