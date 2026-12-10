"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { galleryLightboxList, type CuratedPhoto } from "@/data/photos";

interface LightboxContextValue {
  openPhoto: (photo: CuratedPhoto) => void;
}

const LightboxContext = createContext<LightboxContextValue>({
  openPhoto: () => {},
});

export function useLightbox() {
  return useContext(LightboxContext);
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [activePhoto, setActivePhoto] = useState<CuratedPhoto | null>(null);
  const prefersReduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const openPhoto = useCallback((photo: CuratedPhoto) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setActivePhoto(photo);
  }, []);

  const close = useCallback(() => {
    setActivePhoto(null);
  }, []);

  const stepPhoto = useCallback(
    (direction: -1 | 1) => {
      if (!activePhoto) return;
      const idx = galleryLightboxList.findIndex((p) => p.id === activePhoto.id);
      if (idx === -1) return;
      const nextIdx =
        (idx + direction + galleryLightboxList.length) %
        galleryLightboxList.length;
      setActivePhoto(galleryLightboxList[nextIdx]);
    },
    [activePhoto]
  );

  useEffect(() => {
    if (!activePhoto) {
      if (lastFocusedRef.current) {
        lastFocusedRef.current.focus();
        lastFocusedRef.current = null;
      }
      return;
    }

    const scrollY = window.scrollY;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyWidth = document.body.style.width;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") stepPhoto(-1);
      if (e.key === "ArrowRight") stepPhoto(1);
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKey);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.width = prevBodyWidth;
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, [activePhoto, close, stepPhoto]);

  return (
    <LightboxContext.Provider value={{ openPhoto }}>
      {children}

      <AnimatePresence>
        {activePhoto ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#302839]/80 p-3 sm:p-8"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={close}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/95 text-[#242129] shadow-sm transition hover:bg-white sm:top-5 sm:right-5"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepPhoto(-1);
              }}
              aria-label="Previous photograph"
              className="absolute left-3 z-20 hidden h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/90 text-[#242129] transition hover:bg-white sm:left-6 sm:flex"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepPhoto(1);
              }}
              aria-label="Next photograph"
              className="absolute right-3 z-20 hidden h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/90 text-[#242129] transition hover:bg-white sm:right-6 sm:flex"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88svh] w-full max-w-3xl flex-col items-center rounded-[1.5rem] border border-white/70 bg-[#FAF7F5] p-3 shadow-2xl sm:rounded-[2rem] sm:p-4"
            >
              <div className="relative h-[62svh] w-full overflow-hidden rounded-[1.1rem] bg-[#EFEAE6] sm:h-[72svh] sm:rounded-[1.5rem]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 94vw, 768px"
                  className="object-contain"
                />
              </div>

              <div className="flex w-full items-center justify-between gap-3 px-2 pt-3 pb-1 text-xs text-[#534D59]">
                <span className="line-clamp-1">{activePhoto.alt}</span>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepPhoto(-1)}
                    aria-label="Previous photograph"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#302839]/20 bg-white text-[#242129] sm:hidden"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="font-cormorant text-sm italic text-[#6B5285]">
                    {activePhoto.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepPhoto(1)}
                    aria-label="Next photograph"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#302839]/20 bg-white text-[#242129] sm:hidden"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}
