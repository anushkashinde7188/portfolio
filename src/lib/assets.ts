import fs from "node:fs";
import path from "node:path";

const IMAGE_EXTENSIONS = new Set([".avif", ".webp", ".jpg", ".jpeg", ".png"]);

const PORTRAIT_CANDIDATES = [
  "/images/profile/anushka_portrait.avif",
  "/images/profile/anushka_portrait.webp",
  "/images/profile/anushka_portrait.jpg",
  "/images/profile/anushka_portrait.jpeg",
  "/images/profile/anushka_portrait.png",
  "/images/profile/portrait.avif",
  "/images/profile/portrait.webp",
  "/images/profile/portrait.jpg",
  "/images/profile/portrait.jpeg",
  "/images/profile/portrait.png",
];

/**
 * Checks on the server whether a real portrait image exists inside public/images/profile/.
 * Returns the public URL path if found, or null so the UI renders an editorial placeholder
 * without generating a fake AI face or broken image link.
 */
export function resolvePortraitAsset(configuredPath?: string): string | null {
  try {
    const publicDir = path.join(process.cwd(), "public");
    const candidates = configuredPath
      ? [configuredPath, ...PORTRAIT_CANDIDATES]
      : PORTRAIT_CANDIDATES;

    for (const candidate of candidates) {
      const fullPath = path.join(publicDir, candidate.replace(/^\//, ""));
      if (fs.existsSync(fullPath)) {
        return candidate;
      }
    }

    const profileDir = path.join(publicDir, "images", "profile");
    if (fs.existsSync(profileDir)) {
      const files = fs.readdirSync(profileDir).sort();
      const firstImage = files.find((file) =>
        IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase())
      );
      if (firstImage) {
        return `/images/profile/${firstImage}`;
      }
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Checks whether the résumé PDF has been added to public/resume/Anushka_Shinde_Resume.pdf.
 */
export function resolveResumeAsset(configuredPath: string): boolean {
  try {
    const publicDir = path.join(process.cwd(), "public");
    const fullPath = path.join(publicDir, configuredPath.replace(/^\//, ""));
    return fs.existsSync(fullPath);
  } catch {
    return false;
  }
}
