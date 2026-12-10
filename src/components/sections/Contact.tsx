"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/decorative/SocialIcons";
import { profileData } from "@/data/profile";
import { curatedPhotos } from "@/data/photos";
import { useViewportEager } from "@/hooks/useViewportEager";
import { Reveal } from "@/components/animations/Reveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { useLightbox } from "@/components/ui/PhotoLightbox";
import { FourPointSparkle } from "@/components/decorative/Sparkle";
import { OrbitalAccentLine } from "@/components/decorative/OrbitalFrame";

interface ContactProps {
  resumeAvailable: boolean;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent"; message: string }
  | { status: "unconfigured"; message: string }
  | { status: "error"; message: string };

export function Contact({ resumeAvailable }: ContactProps) {
  const { openPhoto } = useLightbox();
  const sectionRef = useRef<HTMLElement>(null);
  const isEager = useViewportEager(sectionRef, ["#contact"]);
  const contactPortrait = curatedPhotos.heroPortrait;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [copied, setCopied] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleCopyEmail = async () => {
    if (!profileData.email) return;
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buildMailtoHref = () => {
    const to = profileData.email ?? "";
    const subject = encodeURIComponent(
      formData.subject || `Portfolio inquiry from ${formData.name || "a visitor"}`
    );
    const body = encodeURIComponent(
      `${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
    );
    return `mailto:${to}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitState({ status: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        setSubmitState({
          status: "sent",
          message:
            data.message ?? "Thank you! Your message has been sent directly.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
        return;
      }

      if (res.status === 503 && data.configured === false) {
        setSubmitState({
          status: "unconfigured",
          message:
            data.error ??
            "Direct server email delivery is not configured yet. Use your email client below to reach Anushka directly.",
        });
        return;
      }

      setSubmitState({
        status: "error",
        message:
          data.error ?? "Unable to send your message right now. Please try email.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error while sending. Please use the direct email link.",
      });
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          className="relative overflow-hidden rounded-[2.25rem] border border-white/75 p-7 backdrop-blur-md sm:p-10 lg:p-14"
          style={{
            background:
              "linear-gradient(135deg, rgba(233,223,248,0.58) 0%, rgba(250,247,245,0.68) 48%, rgba(243,221,230,0.62) 100%)",
          }}
        >
          {/* Decorative sparkles & flowing curved line */}
          <FourPointSparkle
            size={26}
            className="pointer-events-none absolute top-8 right-8 text-[#302839]/80"
          />
          <OrbitalAccentLine className="pointer-events-none absolute -bottom-2 left-6 h-20 w-72 text-[#806899]/35" />

          <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            {/* Left Side: Editorial Heading & Verified Contact Links */}
            <div className="flex flex-col justify-between">
              <div>
                <Reveal>
                  <div className="mb-4 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => openPhoto(contactPortrait)}
                      aria-label={`Preview ${contactPortrait.alt}`}
                      className="group relative h-20 w-16 shrink-0 overflow-hidden rounded-t-full rounded-b-2xl border border-[#302839]/25 bg-white/60 p-1 shadow-xs transition hover:-translate-y-0.5"
                    >
                      <span className="relative block h-full w-full overflow-hidden rounded-t-full rounded-b-xl">
                        <Image
                          src={contactPortrait.src}
                          alt={contactPortrait.alt}
                          fill
                          loading={isEager ? "eager" : "lazy"}
                          sizes="64px"
                          style={{ objectPosition: contactPortrait.objectPosition }}
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </span>
                    </button>
                    <p className="text-xs font-medium tracking-[0.22em] text-[#827986] uppercase">
                      06 / LET&apos;S CONNECT
                    </p>
                  </div>
                  <h2 className="font-playfair text-[clamp(2.35rem,4.2vw,4.1rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#292929]">
                    Let&apos;s create something{" "}
                    <span className="font-cormorant italic font-normal text-[#AA91CE]">
                      meaningful
                    </span>
                    .
                  </h2>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-[#625D67] sm:text-[1.06rem]">
                    Have an opportunity, an idea or something interesting to
                    discuss? I&apos;d love to hear from you.
                  </p>
                </Reveal>

                <Reveal delay={0.12}>
                  <div className="mt-8 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {profileData.available ? (
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-4 py-1.5 text-xs font-medium text-[#302839]">
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />
                          <span>{profileData.availabilityText}</span>
                        </div>
                      ) : null}

                      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/60 px-4 py-1.5 text-xs font-medium text-[#625D67]">
                        <MapPin className="h-3.5 w-3.5 text-[#806899]" aria-hidden="true" />
                        <span>{profileData.location}</span>
                      </div>
                    </div>

                    {/* Email block */}
                    {profileData.email ? (
                      <div className="flex flex-wrap items-center gap-2.5 pt-2">
                        <a
                          href={`mailto:${profileData.email}`}
                          className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/65 px-4 py-2.5 text-sm font-medium text-[#292929] transition hover:bg-white"
                        >
                          <Mail className="h-4 w-4 text-[#806899]" aria-hidden="true" />
                          <span>{profileData.email}</span>
                          {profileData.emailIsPlaceholder ? (
                            <span className="rounded-full bg-[#E9DFF8] px-2 py-0.5 text-[10px] text-[#625D67]">
                              Placeholder
                            </span>
                          ) : null}
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/65 text-[#302839] transition hover:bg-white"
                        >
                          {copied ? (
                            <Check className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    ) : null}

                    {/* Social & Resume links */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {profileData.social.linkedin.href ? (
                        <a
                          href={profileData.social.linkedin.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#302839]/20 bg-white/55 px-4 py-2 text-xs font-medium text-[#292929] transition hover:bg-white"
                        >
                          <LinkedInIcon className="h-3.5 w-3.5" />
                          <span>LinkedIn</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}

                      {profileData.social.github.href ? (
                        <a
                          href={profileData.social.github.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#302839]/20 bg-white/55 px-4 py-2 text-xs font-medium text-[#292929] transition hover:bg-white"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}

                      <a
                        href={profileData.resumePath}
                        download={
                          resumeAvailable ? "Anushka_Shinde_Resume.pdf" : undefined
                        }
                        onClick={(e) => {
                          if (!resumeAvailable) {
                            e.preventDefault();
                            setResumeNotice((prev) => !prev);
                          }
                        }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#302839]/25 bg-white/55 px-4 py-2 text-xs font-medium text-[#292929] transition hover:bg-white"
                      >
                        <span>Download Résumé</span>
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    {resumeNotice ? (
                      <p className="text-xs text-[#625D67]">
                        Place your PDF at{" "}
                        <code className="font-mono text-[#302839]">
                          public/resume/Anushka_Shinde_Resume.pdf
                        </code>{" "}
                        to enable downloads.
                      </p>
                    ) : null}

                    {profileData.emailIsPlaceholder ? (
                      <p className="text-xs text-[#827986]">
                        Update contact details in{" "}
                        <code className="font-mono text-[#302839]">
                          src/data/profile.ts
                        </code>
                        .
                      </p>
                    ) : null}
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Right Side: Contact Form */}
            <Reveal delay={0.14}>
              <form
                onSubmit={handleSubmit}
                className="glass-card space-y-4 p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[#302839]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/80 bg-white/70 px-4 py-2.5 text-sm text-[#292929] placeholder:text-[#827986]/75 focus:border-[#806899] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[#302839]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/80 bg-white/70 px-4 py-2.5 text-sm text-[#292929] placeholder:text-[#827986]/75 focus:border-[#806899] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-[#302839]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="Role, project idea, or collaboration"
                    className="w-full rounded-xl border border-white/80 bg-white/70 px-4 py-2.5 text-sm text-[#292929] placeholder:text-[#827986]/75 focus:border-[#806899] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[#302839]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Tell me a little about what you're building or looking for..."
                    className="w-full resize-none rounded-xl border border-white/80 bg-white/70 px-4 py-3 text-sm text-[#292929] placeholder:text-[#827986]/75 focus:border-[#806899] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-1">
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={submitState.status === "submitting"}
                      className="inline-flex items-center gap-2 rounded-full bg-[#302839] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_24px_rgba(48,40,57,0.16)] transition hover:bg-[#292929] disabled:opacity-60"
                    >
                      <span>
                        {submitState.status === "submitting"
                          ? "Sending..."
                          : "Send Message"}
                      </span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </MagneticButton>
                </div>

                {/* Honest status feedback — never fakes successful delivery */}
                {submitState.status === "sent" ? (
                  <p
                    role="status"
                    className="rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-xs text-emerald-900"
                  >
                    {submitState.message}
                  </p>
                ) : null}

                {submitState.status === "unconfigured" ? (
                  <div
                    role="status"
                    className="space-y-2 rounded-xl border border-[#806899]/25 bg-white/75 px-4 py-3 text-xs text-[#625D67]"
                  >
                    <p>{submitState.message}</p>
                    {profileData.email ? (
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 font-medium text-[#302839] underline underline-offset-2 hover:text-[#806899]"
                      >
                        <span>Open in Email Client</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                ) : null}

                {submitState.status === "error" ? (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-xs text-rose-900"
                  >
                    {submitState.message}
                  </p>
                ) : null}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
