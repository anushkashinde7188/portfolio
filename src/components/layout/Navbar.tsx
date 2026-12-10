"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { navLinks, profileData } from "@/data/profile";
import { MobileMenu } from "@/components/layout/MobileMenu";

const SPY_SECTIONS = [
  { id: "home", navId: "home" },
  { id: "about", navId: "about" },
  { id: "projects", navId: "projects" },
  { id: "ai-expertise", navId: "projects" },
  { id: "skills", navId: "skills" },
  { id: "journey", navId: "journey" },
  { id: "achievements", navId: "journey" },
  { id: "contact", navId: "contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const prefersReduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (mobileOpen) setMobileOpen(false);
  }

  const displayedActive = !isHomePage
    ? pathname.startsWith("/projects")
      ? "projects"
      : ""
    : activeSection;

  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const scrollLockRef = useRef<{ targetId: string; expiresAt: number } | null>(
    null
  );
  const hashSyncTimerRef = useRef<number | null>(null);

  const scrollToSection = useCallback(
    (sectionId: string, updateHistory: "push" | "replace" | "none" = "push") => {
      if (!isHomePage) return;

      const cleanId = sectionId || "home";
      scrollLockRef.current = {
        targetId: cleanId,
        expiresAt: Date.now() + 900,
      };
      setActiveSection(cleanId);

      if (updateHistory !== "none") {
        const nextUrl =
          cleanId === "home" ? window.location.pathname : `#${cleanId}`;
        if (window.location.hash !== (cleanId === "home" ? "" : `#${cleanId}`)) {
          if (updateHistory === "push") {
            window.history.pushState(null, "", nextUrl);
          } else {
            window.history.replaceState(null, "", nextUrl);
          }
        }
      }

      const behavior: ScrollBehavior = prefersReduced ? "auto" : "smooth";
      if (cleanId === "home") {
        window.scrollTo({ top: 0, behavior });
        return;
      }

      const target = document.getElementById(cleanId);
      if (target) {
        target.scrollIntoView({ behavior, block: "start" });
      }
    },
    [isHomePage, prefersReduced]
  );

  // Sync initial URL hash anchor when landing on "/"
  useEffect(() => {
    if (!isHomePage) return;

    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (!hash) return;

    const matched = SPY_SECTIONS.find((s) => s.id === hash);
    if (!matched) return;

    const raf = window.requestAnimationFrame(() => {
      setActiveSection(matched.navId);
      const target = document.getElementById(matched.id);
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [isHomePage]);

  // Reliable deterministic scroll spy & URL hash synchronization
  useEffect(() => {
    if (!isHomePage) {
      const onScrollSubpage = () => setScrolled(window.scrollY > 24);
      const raf = window.requestAnimationFrame(onScrollSubpage);
      window.addEventListener("scroll", onScrollSubpage, { passive: true });
      return () => {
        window.cancelAnimationFrame(raf);
        window.removeEventListener("scroll", onScrollSubpage);
      };
    }

    const updateFromScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const lock = scrollLockRef.current;
      if (lock && Date.now() < lock.expiresAt) {
        const targetEl =
          lock.targetId === "home"
            ? null
            : document.getElementById(lock.targetId);
        if (lock.targetId === "home" && y <= 24) {
          scrollLockRef.current = null;
        } else if (
          targetEl &&
          Math.abs(targetEl.getBoundingClientRect().top - 76) <= 28
        ) {
          scrollLockRef.current = null;
        } else {
          return;
        }
      } else if (lock) {
        scrollLockRef.current = null;
      }

      let currentNav = "home";

      if (y < 48) {
        currentNav = "home";
      } else if (
        window.innerHeight + y >=
        document.documentElement.scrollHeight - 48
      ) {
        currentNav = "contact";
      } else {
        const triggerOffset = Math.min(200, window.innerHeight * 0.28) + 64;
        for (const section of SPY_SECTIONS) {
          const el = document.getElementById(section.id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerOffset) {
            currentNav = section.navId;
          }
        }
      }

      setActiveSection(currentNav);

      if (hashSyncTimerRef.current !== null) {
        window.clearTimeout(hashSyncTimerRef.current);
      }
      hashSyncTimerRef.current = window.setTimeout(() => {
        if (scrollLockRef.current) return;
        const desiredHash = currentNav === "home" ? "" : `#${currentNav}`;
        if (window.location.hash !== desiredHash) {
          const nextUrl =
            currentNav === "home" ? window.location.pathname : desiredHash;
          window.history.replaceState(null, "", nextUrl);
        }
      }, 150);
    };

    const handleHashOrPop = () => {
      setMobileOpen(false);
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (!hash) {
        scrollToSection("home", "none");
        return;
      }
      const matched = SPY_SECTIONS.find((s) => s.id === hash);
      if (matched) {
        scrollToSection(matched.id, "none");
        setActiveSection(matched.navId);
      }
    };

    const raf = window.requestAnimationFrame(updateFromScroll);
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("hashchange", handleHashOrPop);
    window.addEventListener("popstate", handleHashOrPop);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("hashchange", handleHashOrPop);
      window.removeEventListener("popstate", handleHashOrPop);
      if (hashSyncTimerRef.current !== null) {
        window.clearTimeout(hashSyncTimerRef.current);
      }
    };
  }, [isHomePage, scrollToSection]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (!isHomePage) return;
    e.preventDefault();
    scrollToSection(sectionId, "push");
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top,0px)] transition-colors duration-300 ${
          scrolled
            ? "border-b border-white/70 bg-[#FAF7F5]/92 shadow-[0_4px_20px_rgba(48,40,57,0.04)] md:bg-[#FAF7F5]/80 md:backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Left Wordmark */}
          <Link
            href="/#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="group inline-flex min-h-[44px] items-center gap-0.5 font-playfair text-[1.4rem] font-medium tracking-[-0.02em] text-[#242129]"
          >
            <span>{profileData.wordmark.replace(".", "")}</span>
            <span className="text-[#725596] transition-transform duration-300 group-hover:scale-125">
              .
            </span>
          </Link>

          {/* Center Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {navLinks.map((item) => {
              const isActive = displayedActive === item.id;
              return (
                <Link
                  key={item.id}
                  href={`/${item.href}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative py-2 text-[0.92rem] transition-colors ${
                    isActive
                      ? "font-semibold text-[#242129]"
                      : "font-normal text-[#534D59] hover:text-[#242129]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0.5 h-[1.5px] origin-left rounded-full bg-[#6B5285] transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              aria-current={displayedActive === "contact" ? "page" : undefined}
              className={`group hidden min-h-[40px] items-center gap-1.5 rounded-full border px-4 py-1.5 text-[0.875rem] font-medium transition-all duration-300 md:inline-flex ${
                displayedActive === "contact"
                  ? "border-[#302839] bg-[#302839] text-white"
                  : "border-[#302839]/30 bg-white/55 text-[#242129] hover:border-[#302839]/60 hover:bg-white/85"
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#302839]/25 bg-white/75 text-[#242129] shadow-xs transition hover:bg-white md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        activeSection={displayedActive}
        isHomePage={isHomePage}
        triggerRef={menuTriggerRef}
        onSelectSection={(id) => {
          setMobileOpen(false);
          if (isHomePage) {
            window.requestAnimationFrame(() => {
              window.requestAnimationFrame(() => {
                scrollToSection(id, "push");
              });
            });
          }
        }}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
