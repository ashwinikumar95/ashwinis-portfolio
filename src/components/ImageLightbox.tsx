"use client";

import Image, { type ImageProps } from "next/image";
import { X } from "@phosphor-icons/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useState,
  type ReactNode,
} from "react";

type LightboxItem = {
  src: string;
  alt: string;
};

type LightboxContextValue = {
  open: (item: LightboxItem) => void;
  close: () => void;
};

const LightboxContext = createContext<LightboxContextValue | null>(null);

function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) {
    throw new Error("useLightbox must be used within ImageLightboxProvider");
  }
  return ctx;
}

export function ImageLightboxProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<LightboxItem | null>(null);
  const titleId = useId();

  const open = useCallback((next: LightboxItem) => {
    setItem(next);
  }, []);

  const close = useCallback(() => {
    setItem(null);
  }, []);

  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, close]);

  return (
    <LightboxContext.Provider value={{ open, close }}>
      {children}
      {item ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={close}
        >
          <p id={titleId} className="sr-only">
            {item.alt || "Expanded image"}
          </p>
          <button
            type="button"
            onClick={close}
            aria-label="Close image"
            className="absolute right-4 top-4 z-[101] inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition duration-300 ease-out-soft hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:top-6"
          >
            <X size={22} weight="bold" />
          </button>
          <div
            className="relative h-[min(90vh,900px)] w-[min(92vw,1200px)]"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="rounded-lg object-contain shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
              sizes="92vw"
              priority
            />
          </div>
        </div>
      ) : null}
    </LightboxContext.Provider>
  );
}

type LightboxImageProps = Omit<ImageProps, "onClick"> & {
  /** Extra classes for the clickable wrapper when using fill */
  wrapperClassName?: string;
};

export function LightboxImage({
  src,
  alt,
  fill,
  className = "",
  wrapperClassName = "",
  ...rest
}: LightboxImageProps) {
  const { open } = useLightbox();
  const srcString = typeof src === "string" ? src : "";

  const openLightbox = () => {
    if (!srcString) return;
    open({ src: srcString, alt: alt || "Expanded image" });
  };

  if (fill) {
    return (
      <button
        type="button"
        onClick={openLightbox}
        aria-label={`View larger image: ${alt || "portfolio image"}`}
        className={`absolute inset-0 block cursor-zoom-in overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${wrapperClassName}`}
      >
        <Image src={src} alt={alt} fill className={className} {...rest} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openLightbox}
      aria-label={`View larger image: ${alt || "portfolio image"}`}
      className={`cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${wrapperClassName}`}
    >
      <Image src={src} alt={alt} className={className} {...rest} />
    </button>
  );
}
