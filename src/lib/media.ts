import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { ImageAsset } from "@/content/types";
import type { Locale } from "@/i18n/config";

const EXTENSIONS = [".avif", ".webp", ".jpg", ".jpeg", ".png", ".svg"];
const PUBLIC_DIR = path.join(process.cwd(), "public");

/**
 * Cherche dans /public un fichier correspondant à l'emplacement donné
 * (chemin sans extension). Renvoie son URL, ou null si la photographie
 * n'a pas encore été déposée. Les URL absolues (Cloudinary, S3) sont
 * renvoyées telles quelles.
 */
export function findImage(slot: string): string | null {
  if (/^https?:\/\//.test(slot)) return slot;
  if (path.extname(slot) && fs.existsSync(path.join(PUBLIC_DIR, slot))) return slot;
  for (const ext of EXTENSIONS) {
    if (fs.existsSync(path.join(PUBLIC_DIR, slot + ext))) return slot + ext;
  }
  return null;
}

const PENDING: Record<Locale, string> = { fr: "photographie à venir", en: "photo coming soon" };

export function resolveImage(slot: string, label: string, alt?: string, locale: Locale = "fr"): ImageAsset {
  return { src: findImage(slot), label, alt: alt ?? label, expectedPath: `/public${slot}.jpg`, pending: PENDING[locale] };
}
