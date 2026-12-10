"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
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

  const openPhoto = useCallback((photo: CuratedPhoto) => {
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
    if (!activePhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") stepPhoto(-1);
      if (e.key === "ArrowRight") stepPhoto(1);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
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
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#302839]/75 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close image preview"
              className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/85 text-[#292929] shadow-sm transition hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepPhoto(-1);
              }}
              aria-label="Previous photograph"
              className="absolute left-3 z-20 hidden h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/80 text-[#292929] transition hover:bg-white sm:left-6 sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepPhoto(1);
              }}
              aria-label="Next photograph"
              className="absolute right-3 z-20 hidden h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/80 text-[#292929] transition hover:bg-white sm:right-6 sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-3xl flex-col items-center rounded-[2rem] border border-white/60 bg-[#FAF7F5]/95 p-3 shadow-2xl sm:p-4"
            >
              <div className="relative h-[68vh] w-full overflow-hidden rounded-[1.5rem] bg-[#EFEAE6] sm:h-[74vh]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 95vw, 768px"
                  className="object-contain"
                />
              </div>

              <div className="flex w-full items-center justify-between px-3 pt-3 pb-1 text-xs text-[#625D67]">
                <span>{activePhoto.alt}</span>
                <span className="font-cormorant text-sm italic text-[#806899]">
                  {activePhoto.label}
                </span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}
