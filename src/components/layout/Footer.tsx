"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/decorative/SocialIcons";
import { profileData } from "@/data/profile";
import { FourPointSparkle } from "@/components/decorative/Sparkle";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/60 bg-white/25 py-10 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8 lg:px-12">
        <div className="flex flex-col items-center gap-1.5 text-center sm:items-start sm:text-left">
          <Link
            href="/#home"
            className="font-playfair text-xl font-medium text-[#292929]"
          >
            {profileData.wordmark}
          </Link>
          <p className="inline-flex items-center gap-2 text-xs text-[#625D67]">
            <FourPointSparkle size={12} className="text-[#AA91CE]" />
            <span>
              Designed with curiosity, creativity &amp; code by Anushka Shinde.
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {profileData.email ? (
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Email Anushka Shinde"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#302839]/15 bg-white/55 text-[#302839] transition hover:bg-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          ) : null}

          {profileData.social.linkedin.href ? (
            <a
              href={profileData.social.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#302839]/15 bg-white/55 text-[#302839] transition hover:bg-white"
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
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#302839]/15 bg-white/55 text-[#302839] transition hover:bg-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          ) : null}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#302839]/20 bg-white/55 px-3.5 py-1.5 text-xs font-medium text-[#292929] transition hover:bg-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <span className="text-xs text-[#827986]">
            © {year} {profileData.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
