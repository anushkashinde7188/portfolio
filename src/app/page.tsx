import { profileData } from "@/data/profile";
import { resolvePortraitAsset, resolveResumeAsset } from "@/lib/assets";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LightboxProvider } from "@/components/ui/PhotoLightbox";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { AIExpertise } from "@/components/sections/AIExpertise";
import { Skills } from "@/components/sections/Skills";
import { Journey } from "@/components/sections/Journey";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  const portraitSrc = resolvePortraitAsset(profileData.portraitPath);
  const resumeAvailable = resolveResumeAsset(profileData.resumePath);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.name,
    jobTitle: profileData.designation,
    description: profileData.heroBio,
    email: profileData.email ? `mailto:${profileData.email}` : undefined,
    homeLocation: {
      "@type": "Place",
      name: profileData.location,
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "K. K. Wagh Institute of Engineering Education and Research, Nashik",
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Generative AI",
      "Multi-Agent Systems",
      "Retrieval-Augmented Generation",
      "Full-Stack Development",
      "LangChain",
      "LangGraph",
      "Python",
      "Next.js",
      "FastAPI",
      "Node.js",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <LightboxProvider>
        <main id="main-content" className="flex-1">
          <Hero portraitSrc={portraitSrc} resumeAvailable={resumeAvailable} />
          <About />
          <Projects />
          <AIExpertise />
          <Skills />
          <Journey />
          <Achievements />
          <Contact resumeAvailable={resumeAvailable} />
        </main>
      </LightboxProvider>
      <Footer />
    </>
  );
}
