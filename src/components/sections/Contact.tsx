"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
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
  resumePath: string | null;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent"; message: string }
  | { status: "unconfigured"; message: string }
  | { status: "error"; message: string };

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  botField: string;
}

type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (subject.length < 2) {
    errors.subject = "Please add a brief subject.";
  } else if (subject.length > 160) {
    errors.subject = "Subject must be 160 characters or fewer.";
  }

  if (message.length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  } else if (message.length > 4000) {
    errors.message = "Message must be 4000 characters or fewer.";
  }

  return errors;
}

export function Contact({ resumePath }: ContactProps) {
  const { openPhoto } = useLightbox();
  const sectionRef = useRef<HTMLElement>(null);
  const isSubmittingRef = useRef(false);
  const isEager = useViewportEager(sectionRef, ["#contact"]);
  const contactPortrait = curatedPhotos.heroPortrait;

  const [formData, setFormData] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
    botField: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [copied, setCopied] = useState(false);

  const isSubmitting = submitState.status === "submitting";

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field !== "botField" && fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitState.status === "error" || submitState.status === "sent") {
      setSubmitState({ status: "idle" });
    }
  };

  const handleCopyEmail = async () => {
    if (!profileData.email) return;
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buildMailtoHref = () => {
    const to = profileData.email ?? "";
    const subject = encodeURIComponent(
      formData.subject.trim() ||
        `Portfolio inquiry from ${formData.name.trim() || "a visitor"}`
    );
    const body = encodeURIComponent(
      `${formData.message.trim()}\n\nFrom: ${formData.name.trim()} (${formData.email.trim()})`
    );
    return `mailto:${to}?subject=${subject}&body=${body}`;
  };

  const tryNetlifyForms = async (): Promise<boolean> => {
    try {
      const encoded = new URLSearchParams({
        "form-name": "contact",
        "bot-field": formData.botField,
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      }).toString();

      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded,
      });

      const isNetlifyEdge =
        res.headers.get("x-nf-request-id") !== null ||
        (res.headers.get("server")?.toLowerCase().includes("netlify") ?? false);

      return res.ok && isNetlifyEdge;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitState({
        status: "error",
        message: "Please review the highlighted fields before sending.",
      });
      return;
    }

    isSubmittingRef.current = true;
    setFieldErrors({});
    setSubmitState({ status: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          botField: formData.botField,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        configured?: boolean;
        netlifyFormsAvailable?: boolean;
        message?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        setSubmitState({
          status: "sent",
          message:
            data.message ?? "Thank you — your message was delivered successfully.",
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          botField: "",
        });
        return;
      }

      if (res.status === 503 && data.configured === false) {
        if (data.netlifyFormsAvailable) {
          const netlifyOk = await tryNetlifyForms();
          if (netlifyOk) {
            setSubmitState({
              status: "sent",
              message: "Thank you — your message was received successfully.",
            });
            setFormData({
              name: "",
              email: "",
              subject: "",
              message: "",
              botField: "",
            });
            return;
          }
        }

        setSubmitState({
          status: "unconfigured",
          message:
            data.error ??
            "Direct form delivery is currently unavailable. Please send your message directly using the email link below.",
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
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative scroll-mt-20 py-12 sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div
          className="relative overflow-hidden rounded-3xl border border-white/80 p-5 sm:rounded-[2.25rem] sm:p-9 lg:p-14 md:backdrop-blur-md"
          style={{
            background:
              "linear-gradient(135deg, rgba(233,223,248,0.68) 0%, rgba(250,247,245,0.78) 48%, rgba(243,221,230,0.7) 100%)",
          }}
        >
          {/* Decorative sparkles & flowing curved line */}
          <FourPointSparkle
            size={24}
            className="pointer-events-none absolute top-6 right-6 text-[#302839]/80 sm:top-8 sm:right-8"
          />
          <OrbitalAccentLine className="pointer-events-none absolute -bottom-2 left-6 h-20 w-72 text-[#6B5285]/35" />

          <div className="relative z-10 grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            {/* Left Side: Editorial Heading & Verified Contact Links */}
            <div className="flex flex-col justify-between">
              <div>
                <Reveal>
                  <div className="mb-4 flex items-center gap-3.5 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => openPhoto(contactPortrait)}
                      aria-label={`Preview ${contactPortrait.alt}`}
                      className="group relative h-20 w-16 shrink-0 overflow-hidden rounded-t-full rounded-b-2xl border border-[#302839]/25 bg-white/75 p-1 shadow-xs transition hover:-translate-y-0.5"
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
                    <p className="text-xs font-medium tracking-[0.2em] text-[#5F5768] uppercase">
                      06 / LET&apos;S CONNECT
                    </p>
                  </div>
                  <h2 className="font-playfair text-[clamp(2rem,4.2vw,4rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#242129]">
                    Let&apos;s create something{" "}
                    <span className="font-cormorant italic font-semibold text-[#725596]">
                      meaningful
                    </span>
                    .
                  </h2>
                  <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-[#534D59] sm:mt-5 sm:text-[1.06rem]">
                    Have an opportunity, an idea or something interesting to
                    discuss? I&apos;d love to hear from you.
                  </p>
                </Reveal>

                <Reveal delay={0.08}>
                  <div className="mt-6 space-y-3.5 sm:mt-8 sm:space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {profileData.available ? (
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/75 px-3.5 py-1.5 text-xs font-medium text-[#242129]">
                          <span className="h-2 w-2 rounded-full bg-emerald-600" />
                          <span>{profileData.availabilityText}</span>
                        </div>
                      ) : null}

                      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/75 px-3.5 py-1.5 text-xs font-medium text-[#534D59]">
                        <MapPin className="h-3.5 w-3.5 text-[#6B5285]" aria-hidden="true" />
                        <span>{profileData.location}</span>
                      </div>
                    </div>

                    {/* Email block */}
                    {profileData.email ? (
                      <div className="flex items-center gap-2 pt-1">
                        <a
                          href={`mailto:${profileData.email}`}
                          className="inline-flex min-h-[44px] min-w-0 items-center gap-2 rounded-full border border-white/85 bg-white/80 px-3.5 py-2 text-[13px] font-medium text-[#242129] transition hover:bg-white sm:px-4 sm:text-sm"
                        >
                          <Mail className="h-4 w-4 shrink-0 text-[#6B5285]" aria-hidden="true" />
                          <span className="truncate">{profileData.email}</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label={copied ? "Email address copied" : "Copy email address"}
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/85 bg-white/80 text-[#302839] transition hover:bg-white"
                        >
                          {copied ? (
                            <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                          ) : (
                            <Copy className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    ) : null}

                    {/* Social & Resume links (only shown when verified/available) */}
                    {(profileData.social.linkedin.href ||
                      profileData.social.github.href ||
                      resumePath) ? (
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {profileData.social.linkedin.href ? (
                          <a
                            href={profileData.social.linkedin.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#302839]/25 bg-white/75 px-4 py-2 text-xs font-medium text-[#242129] transition hover:bg-white"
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
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#302839]/25 bg-white/75 px-4 py-2 text-xs font-medium text-[#242129] transition hover:bg-white"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}

                        {resumePath ? (
                          <a
                            href={resumePath}
                            download="Anushka_Shinde_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#302839]/25 bg-white/75 px-4 py-2 text-xs font-medium text-[#242129] transition hover:bg-white"
                          >
                            <span>Download Résumé</span>
                            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Right Side: Contact Form */}
            <Reveal delay={0.1}>
              <form
                name="contact"
                onSubmit={handleSubmit}
                noValidate
                aria-busy={isSubmitting}
                className="glass-card space-y-4 p-4 sm:p-7"
              >
                {/* Honeypot field for spam protection */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-bot-field">Leave empty</label>
                  <input
                    id="contact-bot-field"
                    name="bot-field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.botField}
                    onChange={(e) => handleFieldChange("botField", e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-[#302839]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                      value={formData.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      placeholder="Your name"
                      className="min-h-[44px] w-full rounded-xl border border-white/90 bg-white/85 px-4 py-2.5 text-sm text-[#242129] placeholder:text-[#5F5768]/80 focus:border-[#6B5285] focus:bg-white focus:outline-none disabled:opacity-65"
                    />
                    {fieldErrors.name ? (
                      <p id="contact-name-error" className="mt-1 text-xs text-rose-800">
                        {fieldErrors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold text-[#302839]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                      value={formData.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      placeholder="you@example.com"
                      className="min-h-[44px] w-full rounded-xl border border-white/90 bg-white/85 px-4 py-2.5 text-sm text-[#242129] placeholder:text-[#5F5768]/80 focus:border-[#6B5285] focus:bg-white focus:outline-none disabled:opacity-65"
                    />
                    {fieldErrors.email ? (
                      <p id="contact-email-error" className="mt-1 text-xs text-rose-800">
                        {fieldErrors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold text-[#302839]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={2}
                    maxLength={160}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
                    value={formData.subject}
                    onChange={(e) => handleFieldChange("subject", e.target.value)}
                    placeholder="Role, project idea, or collaboration"
                    className="min-h-[44px] w-full rounded-xl border border-white/90 bg-white/85 px-4 py-2.5 text-sm text-[#242129] placeholder:text-[#5F5768]/80 focus:border-[#6B5285] focus:bg-white focus:outline-none disabled:opacity-65"
                  />
                  {fieldErrors.subject ? (
                    <p id="contact-subject-error" className="mt-1 text-xs text-rose-800">
                      {fieldErrors.subject}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-[#302839]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    maxLength={4000}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                    value={formData.message}
                    onChange={(e) => handleFieldChange("message", e.target.value)}
                    placeholder="Tell me a little about what you're building or looking for..."
                    className="w-full resize-y rounded-xl border border-white/90 bg-white/85 px-4 py-3 text-sm text-[#242129] placeholder:text-[#5F5768]/80 focus:border-[#6B5285] focus:bg-white focus:outline-none disabled:opacity-65"
                  />
                  {fieldErrors.message ? (
                    <p id="contact-message-error" className="mt-1 text-xs text-rose-800">
                      {fieldErrors.message}
                    </p>
                  ) : null}
                </div>

                <div className="pt-1">
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#302839] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_24px_rgba(48,40,57,0.16)] transition hover:bg-[#242129] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                      {isSubmitting ? (
                        <Loader2
                          className="h-4 w-4 animate-spin motion-reduce:animate-none"
                          aria-hidden="true"
                        />
                      ) : (
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </MagneticButton>
                </div>

                {/* Honest status feedback — never fakes successful delivery */}
                {submitState.status === "sent" ? (
                  <p
                    role="status"
                    aria-live="polite"
                    className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-950"
                  >
                    {submitState.message}
                  </p>
                ) : null}

                {submitState.status === "unconfigured" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="space-y-2 rounded-xl border border-[#6B5285]/30 bg-white/90 px-4 py-3 text-xs text-[#534D59]"
                  >
                    <p>{submitState.message}</p>
                    {profileData.email ? (
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[#302839] underline underline-offset-2 hover:text-[#6B5285]"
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
                    className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-950"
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
