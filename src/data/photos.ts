export interface CuratedPhoto {
  id: string;
  src: string;
  alt: string;
  objectPosition: string;
  label: string;
}

export const curatedPhotos = {
  heroPortrait: {
    id: "hero-portrait",
    src: "/images/profile/anushka_portrait.jpg",
    alt: "Anushka Shinde — AI Engineer & Full-Stack Developer",
    objectPosition: "50% 22%",
    label: "Anushka Shinde",
  },
  aboutGoldenHour: {
    id: "about-golden-hour",
    src: "/images/profile/WhatsApp Image 2026-12-10 at 11.41.43 PM.jpeg",
    alt: "Portrait of Anushka Shinde in natural warm sunlight",
    objectPosition: "46% 12%",
    label: "01",
  },
  aboutTraditional: {
    id: "about-traditional",
    src: "/images/profile/WhatsApp Image 2026-12-10 at 11.41.45 PM.jpeg",
    alt: "Portrait of Anushka Shinde in a green embroidered kurta",
    objectPosition: "50% 18%",
    label: "02",
  },
  journeyPortrait: {
    id: "journey-portrait",
    src: "/images/profile/WhatsApp Image 2026-12-10 at 11.55.49 PM.jpeg",
    alt: "Candid portrait of Anushka Shinde",
    objectPosition: "36% 14%",
    label: "03",
  },
} as const satisfies Record<string, CuratedPhoto>;

export const galleryLightboxList: CuratedPhoto[] = [
  curatedPhotos.heroPortrait,
  curatedPhotos.aboutGoldenHour,
  curatedPhotos.aboutTraditional,
  curatedPhotos.journeyPortrait,
];
