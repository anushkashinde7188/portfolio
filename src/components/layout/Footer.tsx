"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { GitHubIcon, LinkedInIcon } from "@/components/decorative/SocialIcons";
import { profileData } from "@/data/profile";
import { FourPointSparkle } from "@/components/decorative/Sparkle";

export function Footer() {
  const year = new Date().getFullYear();
  const prefersReduced = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <footer
      className="relative border-t border-white/75 bg-white/45 pt-8 md:backdrop-blur-sm"
      style={{
        paddingBottom: "max(2.25rem, calc(env(safe-area-inset-bottom, 0px) + 1.75rem))",
      }}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-8 lg:px-12">
        <div className="flex flex-col items-center gap-1.5 text-center sm:items-start sm:text-left">
          <Link
            href="/#home"
            className="font-playfair text-xl font-medium text-[#242129]"
          >
            {profileData.wordmark}
          </Link>
          <p className="inline-flex items-center gap-2 text-xs text-[#534D59]">
            <FourPointSparkle size={12} className="shrink-0 text-[#9678BE]" />
            <span>
              Designed with curiosity, creativity &amp; code by Anushka Shinde.
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {profileData.email ? (
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Email Anushka Shinde"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#302839]/20 bg-white/80 text-[#302839] transition hover:bg-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}

          {profileData.social.linkedin.href ? (
            <a
              href={profileData.social.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#302839]/20 bg-white/80 text-[#302839] transition hover:bg-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          ) : null}

          {profileData.social.github.href ? (
            <a
              href={profileData.social.github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#302839]/20 bg-white/80 text-[#302839] transition hover:bg-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          ) : null}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#302839]/25 bg-white/80 px-4 py-2 text-xs font-medium text-[#242129] transition hover:bg-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <span className="text-xs font-medium text-[#5F5768]">
            © {year} {profileData.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
