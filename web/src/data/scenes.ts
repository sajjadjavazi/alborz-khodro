// Generated billboard-style scenes G1..G8 (docs/06-image-plan.md §B).
// Files are optional: drop webp into src/assets/scenes/<id>.webp (≤1600px) — missing ids fall back to <ImageSlot>.
import type { ImageMetadata } from 'astro';

const found = import.meta.glob<{ default: ImageMetadata }>('../assets/scenes/*.{webp,jpg,png}', { eager: true });

export const sceneIds = {
  G1: 'hero-mechanic',
  G2: 'road-simulator',
  G3: 'engine-desludge',
  G4: 'catalyst-cleaner',
  G5: 'radiator-cleaner',
  G6: 'diagnostics',
  G7: 'team',
  G8: 'reception',
} as const;
export type SceneKey = keyof typeof sceneIds;

export const scenes: Partial<Record<SceneKey, ImageMetadata>> = {};
for (const [key, name] of Object.entries(sceneIds)) {
  const hit = Object.entries(found).find(([p]) => p.split('/').pop()!.replace(/\.\w+$/, '') === name);
  if (hit) scenes[key as SceneKey] = hit[1].default;
}
