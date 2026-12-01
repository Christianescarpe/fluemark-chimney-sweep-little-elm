import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const artifactDir = 'C:/Users/Christian/.gemini/antigravity/brain/1373fe45-307e-49af-a63c-73c227bfe01b';
const outDir = path.resolve('public/images');
fs.mkdirSync(outDir, { recursive: true });

const mapping = [
  { key: 'hero-home', file: 'hero_home_1796045121946.jpg', width: 1600, height: 900, quality: 80 },
  { key: 'technician-about', file: 'technician_about_1796045134316.jpg', width: 1280, height: 720, quality: 80 },
  { key: 'chimney-sweep', file: 'chimney_sweep_1796045154105.jpg', width: 1280, height: 720, quality: 80 },
  { key: 'chimney-cleaning', file: 'chimney_cleaning_1796045188113.jpg', width: 1280, height: 720, quality: 80 },
  { key: 'chimney-inspection', file: 'chimney_inspection_1796045228467.jpg', width: 1280, height: 720, quality: 80 },
  { key: 'chimney-repair', file: 'chimney_repair_1796045241116.jpg', width: 1280, height: 720, quality: 80 },
  { key: 'chimney-cap-installation', file: 'chimney_cap_installation_1796045123631.jpg', width: 1280, height: 720, quality: 80 },
  { key: 'chimney-crown-repair', file: 'chimney_crown_repair_1796045134448.jpg', width: 1280, height: 720, quality: 80 },
  { key: 'chimney-leak-repair', file: 'chimney_leak_repair_1796045144549.jpg', width: 1280, height: 720, quality: 80 },
  { key: 'chimney-flashing-repair', file: 'chimney_flashing_repair_1796045155930.jpg', width: 1280, height: 720, quality: 80 },
  { key: 'chimney-maintenance', file: 'chimney_maintenance_1796045167195.jpg', width: 1280, height: 720, quality: 80 },
  { key: 'wood-stove-cleaning', file: 'wood_stove_cleaning_1796045178606.jpg', width: 1280, height: 720, quality: 80 },
  { key: 'creosote-removal', file: 'creosote_removal_1796045190958.jpg', width: 1280, height: 720, quality: 80 },
];

for (const item of mapping) {
  const srcPath = path.join(artifactDir, item.file);
  const destPath = path.join(outDir, `${item.key}.webp`);
  await sharp(srcPath)
    .resize(item.width, item.height, { fit: 'cover', position: 'centre' })
    .webp({ quality: item.quality, effort: 5 })
    .toFile(destPath);
  const stat = fs.statSync(destPath);
  console.log(`Generated ${item.key}.webp (${Math.round(stat.size / 1024)} KB)`);
}

// Create dedicated close-up hearth framing for fireplace-cleaning from hero_home
const heroMeta = await sharp(path.join(artifactDir, 'hero_home_1796045121946.jpg')).metadata();
const cropW = Math.round((heroMeta.width || 1408) * 0.62);
const cropH = Math.round(cropW * (9 / 16));
const cropLeft = Math.round(((heroMeta.width || 1408) - cropW) * 0.45);
const cropTop = Math.min(
  (heroMeta.height || 768) - cropH,
  Math.round(((heroMeta.height || 768) - cropH) * 0.68)
);

const fpDest = path.join(outDir, 'fireplace-cleaning.webp');
await sharp(path.join(artifactDir, 'hero_home_1796045121946.jpg'))
  .extract({ left: Math.max(0, cropLeft), top: Math.max(0, cropTop), width: cropW, height: cropH })
  .resize(1280, 720, { fit: 'cover' })
  .modulate({ brightness: 1.03, saturation: 0.96 })
  .webp({ quality: 82, effort: 5 })
  .toFile(fpDest);

console.log(`Generated fireplace-cleaning.webp (${Math.round(fs.statSync(fpDest).size / 1024)} KB)`);

// Also create an Open Graph 1200x630 social share image
const ogDest = path.join(outDir, 'og-fluemark-little-elm.webp');
await sharp(path.join(artifactDir, 'hero_home_1796045121946.jpg'))
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .webp({ quality: 82, effort: 5 })
  .toFile(ogDest);
console.log(`Generated og-fluemark-little-elm.webp (${Math.round(fs.statSync(ogDest).size / 1024)} KB)`);
