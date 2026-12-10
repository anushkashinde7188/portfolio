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
 * Resolves the résumé PDF path inside public/resume/ if available, or returns null.
 */
export function resolveResumePath(configuredPath: string): string | null {
  try {
    const publicDir = path.join(process.cwd(), "public");
    const fullPath = path.join(publicDir, configuredPath.replace(/^\//, ""));
    if (fs.existsSync(fullPath)) {
      return configuredPath;
    }

    const resumeDir = path.join(publicDir, "resume");
    if (fs.existsSync(resumeDir)) {
      const files = fs.readdirSync(resumeDir).sort();
      const firstPdf = files.find(
        (file) => path.extname(file).toLowerCase() === ".pdf"
      );
      if (firstPdf) {
        return `/resume/${firstPdf}`;
      }
    }
  } catch {
    return null;
  }
  return null;
}
