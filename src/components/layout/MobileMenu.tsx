"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { navLinks, profileData } from "@/data/profile";

interface MobileMenuProps {
  isOpen: boolean;
  activeSection: string;
  onClose: () => void;
}

export function MobileMenu({ isOpen, activeSection, onClose }: MobileMenuProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF7F5]/95 px-6 py-6 backdrop-blur-xl md:hidden"
          style={{
            backgroundImage:
              "radial-gradient(60% 50% at 15% 12%, rgba(233,223,248,0.85), transparent 70%), radial-gradient(55% 45% at 88% 85%, rgba(222,240,247,0.8), transparent 70%)",
          }}
        >
          <div className="flex items-center justify-between">
            <Link
              href="/#home"
              onClick={onClose}
              className="font-playfair text-2xl font-medium tracking-tight text-[#292929]"
            >
              {profileData.wordmark}
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#302839]/20 bg-white/50 text-[#292929] transition hover:bg-white/80"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile primary navigation" className="my-auto flex flex-col gap-5">
            {navLinks.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <Link
                    href={`/${item.href}`}
                    onClick={onClose}
                    className={`font-playfair block text-3xl tracking-tight transition-colors ${
                      isActive
                        ? "italic text-[#806899]"
                        : "text-[#292929] hover:text-[#806899]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <div className="border-t border-[#302839]/10 pt-6">
            <Link
              href="/#contact"
              onClick={onClose}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#302839] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#292929]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
