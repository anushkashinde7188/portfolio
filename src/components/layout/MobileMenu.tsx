"use client";

import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { navLinks, profileData } from "@/data/profile";

interface MobileMenuProps {
  isOpen: boolean;
  activeSection: string;
  isHomePage: boolean;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onSelectSection: (sectionId: string) => void;
  onClose: () => void;
}

const subscribeNoop = () => () => {};

export function MobileMenu({
  isOpen,
  activeSection,
  isHomePage,
  triggerRef,
  onSelectSection,
  onClose,
}: MobileMenuProps) {
  const prefersReduced = useReducedMotion();
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const savedScrollYRef = useRef(0);
  const wasOpenRef = useRef(false);

  // Robust body scroll locking (handles iOS Safari & restores scroll position cleanly)
  useEffect(() => {
    if (!isOpen) return;

    wasOpenRef.current = true;
    const scrollY = window.scrollY;
    savedScrollYRef.current = scrollY;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyLeft = document.body.style.left;
    const prevBodyRight = document.body.style.right;
    const prevBodyWidth = document.body.style.width;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);

      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.left = prevBodyLeft;
      document.body.style.right = prevBodyRight;
      document.body.style.width = prevBodyWidth;

      window.scrollTo({ top: savedScrollYRef.current, behavior: "instant" });
    };
  }, [isOpen, onClose]);

  // Restore focus to menu toggle button when closed
  useEffect(() => {
    if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isOpen, triggerRef]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          id="mobile-navigation-drawer"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-[#FAF7F5]/[0.985] md:hidden"
          style={{
            paddingTop: "max(0.5rem, env(safe-area-inset-top, 0px))",
            paddingBottom: "max(1.5rem, env(safe-area-inset-bottom, 0px))",
            paddingLeft: "max(1.25rem, env(safe-area-inset-left, 0px))",
            paddingRight: "max(1.25rem, env(safe-area-inset-right, 0px))",
            backgroundImage:
              "radial-gradient(65% 45% at 12% 10%, rgba(233,223,248,0.65), transparent 72%), radial-gradient(60% 45% at 88% 88%, rgba(222,240,247,0.6), transparent 72%)",
          }}
        >
          {/* Header row aligned with sticky navbar */}
          <div className="flex h-14 shrink-0 items-center justify-between">
            <Link
              href="/#home"
              onClick={(e) => {
                if (isHomePage) e.preventDefault();
                onSelectSection("home");
              }}
              className="inline-flex min-h-[44px] items-center font-playfair text-[1.4rem] font-medium tracking-[-0.02em] text-[#242129]"
            >
              <span>{profileData.wordmark.replace(".", "")}</span>
              <span className="text-[#725596]">.</span>
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#302839]/25 bg-white text-[#242129] shadow-xs transition hover:bg-[#E9DFF8]/40"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Compact navigation list */}
          <nav
            aria-label="Mobile primary navigation"
            className="mt-5 flex flex-col divide-y divide-[#302839]/10 border-t border-b border-[#302839]/10"
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={`/${item.href}`}
                  onClick={(e) => {
                    if (isHomePage) e.preventDefault();
                    onSelectSection(item.id);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-[52px] items-center justify-between py-2.5 font-playfair text-[1.6rem] leading-tight tracking-tight transition-colors ${
                    isActive
                      ? "font-semibold text-[#6B5285]"
                      : "text-[#242129] hover:text-[#6B5285]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium tracking-wide text-[#6B5285]">
                      <span className="h-2 w-2 rounded-full bg-[#6B5285]" />
                      Current
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA directly below nav links */}
          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/#contact"
              onClick={(e) => {
                if (isHomePage) e.preventDefault();
                onSelectSection("contact");
              }}
              className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${
                activeSection === "contact"
                  ? "bg-[#6B5285] text-white"
                  : "bg-[#302839] text-white hover:bg-[#242129]"
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <p className="text-center text-xs text-[#5F5768]">
              {profileData.designation}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
