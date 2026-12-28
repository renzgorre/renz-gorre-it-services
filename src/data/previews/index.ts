import fs from "node:fs";
import path from "node:path";
import type { PreviewConfig, ResortConfig } from "./schema";

export * from "./schema";

const PREVIEWS_DIR = path.join(process.cwd(), "src", "data", "previews");

/**
 * Reads every `.json` file inside `src/data/previews/` automatically at build time.
 * Dropping a new `<slug>.json` file into `src/data/previews/` registers `/preview/<slug>` with zero code edits.
 */
export function getAllPreviews(): (PreviewConfig | ResortConfig)[] {
  if (!fs.existsSync(PREVIEWS_DIR)) return [];
  const files = fs
    .readdirSync(PREVIEWS_DIR)
    .filter((file) => file.endsWith(".json") && !file.startsWith("_"))
    .sort();

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(PREVIEWS_DIR, file), "utf8");
    const parsed = JSON.parse(raw) as PreviewConfig | ResortConfig;
    return parsed;
  });
}

export function getPreviewBySlug(slug: string): PreviewConfig | ResortConfig | undefined {
  return getAllPreviews().find((item) => item.slug === slug);
}
