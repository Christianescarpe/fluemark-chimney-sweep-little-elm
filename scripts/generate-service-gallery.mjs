import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const brainDir = 'C:/Users/Christian/.gemini/antigravity/brain/1373fe45-307e-49af-a63c-73c227bfe01b';
const candDir = path.join(brainDir, 'scratch/candidates');
const publicImgDir = path.resolve('public/images');
const galleryDir = path.resolve('public/images/services');

fs.rmSync(galleryDir, { recursive: true, force: true });
fs.mkdirSync(galleryDir, { recursive: true });

async function cropAndSave(srcPath, [lPct, tPct, wPct, hPct], destFile, targetW = 1200, targetH = 720, quality = 82) {
  const meta = await sharp(srcPath).metadata();
  const W = meta.width || 1280;
  const H = meta.height || 720;
  const left = Math.max(0, Math.round(W * lPct));
  const top = Math.max(0, Math.round(H * tPct));
  const width = Math.min(W - left, Math.round(W * wPct));
  const height = Math.min(H - top, Math.round(H * hPct));

  await sharp(srcPath)
    .extract({ left, top, width, height })
    .resize(targetW, targetH, { fit: 'cover' })
    .webp({ quality, effort: 5 })
    .toFile(destFile);

  const kb = Math.round(fs.statSync(destFile).size / 1024);
  console.log(`Generated ${path.relative(publicImgDir, destFile)} (${kb} KB)`);
}

// Upgrade fireplace-cleaning.webp hero (crop out left red wall painting, frame stacked-stone hearth cleanly)
await cropAndSave(
  path.join(candDir, 'cand-mod-fp1.jpg'),
  [0.13, 0.08, 0.85, 0.88],
  path.join(publicImgDir, 'fireplace-cleaning.webp'),
  1280,
  720
);

// 1. Chimney Sweep (Hero: chimney-sweep.webp)
await cropAndSave(
  path.join(brainDir, 'technician_about_1796045134316.jpg'),
  [0.36, 0.22, 0.64, 0.76],
  path.join(galleryDir, 'sweep-hepa-setup.webp')
);
await cropAndSave(
  path.join(brainDir, 'chimney_cleaning_1796045188113.jpg'),
  [0.06, 0.2, 0.68, 0.78],
  path.join(galleryDir, 'sweep-rods-brushes.webp')
);

// 2. Chimney Cleaning (Hero: chimney-cleaning.webp)
await cropAndSave(
  path.join(brainDir, 'creosote_removal_1796045190958.jpg'),
  [0.12, 0.05, 0.76, 0.88],
  path.join(galleryDir, 'cleaning-rotary-flue.webp')
);
await cropAndSave(
  path.join(brainDir, 'hero_home_1796045121946.jpg'),
  [0.18, 0.08, 0.82, 0.88],
  path.join(galleryDir, 'cleaning-spotless-livingroom.webp')
);

// 3. Chimney Inspection (Hero: chimney-inspection.webp)
await cropAndSave(
  path.join(candDir, 'wiki-chimney-brick.jpg'),
  [0.05, 0.05, 0.9, 0.85],
  path.join(galleryDir, 'inspection-exterior-stack.webp')
);
await cropAndSave(
  path.join(brainDir, 'chimney_crown_repair_1796045134448.jpg'),
  [0.04, 0.08, 0.92, 0.88],
  path.join(galleryDir, 'inspection-crown-flashing.webp')
);

// 4. Chimney Repair (Hero: chimney-repair.webp)
await cropAndSave(
  path.join(brainDir, 'chimney_flashing_repair_1796045155930.jpg'),
  [0.32, 0.04, 0.68, 0.84],
  path.join(galleryDir, 'repair-mortar-joints.webp')
);
await cropAndSave(
  path.join(brainDir, 'chimney_crown_repair_1796045134448.jpg'),
  [0.08, 0.14, 0.86, 0.84],
  path.join(galleryDir, 'repair-crown-flashing-system.webp')
);

// 5. Fireplace Cleaning (Hero: fireplace-cleaning.webp)
await cropAndSave(
  path.join(brainDir, 'technician_about_1796045134316.jpg'),
  [0.18, 0.12, 0.76, 0.84],
  path.join(galleryDir, 'fireplace-hearth-vacuum.webp')
);
await cropAndSave(
  path.join(brainDir, 'chimney_cleaning_1796045188113.jpg'),
  [0.2, 0.04, 0.72, 0.86],
  path.join(galleryDir, 'fireplace-clean-firebox.webp')
);

// 6. Chimney Cap Installation (Hero: chimney-cap-installation.webp)
await cropAndSave(
  path.join(brainDir, 'chimney_maintenance_1796045167195.jpg'),
  [0.12, 0.08, 0.56, 0.72],
  path.join(galleryDir, 'cap-tall-exterior-stack.webp')
);
await cropAndSave(
  path.join(candDir, 'cand-roof-chimney.jpg'),
  [0.08, 0.02, 0.66, 0.68],
  path.join(galleryDir, 'cap-hooded-roof-stack.webp')
);

// 7. Chimney Crown Repair (Hero: chimney-crown-repair.webp)
await cropAndSave(
  path.join(brainDir, 'chimney_repair_1796045241116.jpg'),
  [0.26, 0.02, 0.74, 0.88],
  path.join(galleryDir, 'crown-brick-tuckpoint.webp')
);
await cropAndSave(
  path.join(brainDir, 'chimney_cap_installation_1796045123631.jpg'),
  [0.12, 0.14, 0.76, 0.82],
  path.join(galleryDir, 'crown-capped-protection.webp')
);

// 8. Chimney Leak Repair (Hero: chimney-leak-repair.webp)
await cropAndSave(
  path.join(brainDir, 'chimney_flashing_repair_1796045155930.jpg'),
  [0.04, 0.04, 0.92, 0.9],
  path.join(galleryDir, 'leak-flashing-transition.webp')
);
await cropAndSave(
  path.join(brainDir, 'chimney_crown_repair_1796045134448.jpg'),
  [0.06, 0.08, 0.88, 0.84],
  path.join(galleryDir, 'leak-crown-drainage.webp')
);

// 9. Chimney Flashing Repair (Hero: chimney-flashing-repair.webp)
await cropAndSave(
  path.join(candDir, 'cand-roof-chimney.jpg'),
  [0.02, 0.04, 0.94, 0.88],
  path.join(galleryDir, 'flashing-roof-slope.webp')
);
await cropAndSave(
  path.join(brainDir, 'chimney_leak_repair_1796045144549.jpg'),
  [0.14, 0.16, 0.72, 0.82],
  path.join(galleryDir, 'flashing-rooftop-masonry.webp')
);

// 10. Chimney Maintenance (Hero: chimney-maintenance.webp)
await cropAndSave(
  path.join(candDir, 'cand-seasoned-wood.jpg'),
  [0.04, 0.06, 0.92, 0.88],
  path.join(galleryDir, 'maintenance-seasoned-oak.webp')
);
await cropAndSave(
  path.join(brainDir, 'chimney_inspection_1796045228467.jpg'),
  [0.18, 0.08, 0.8, 0.88],
  path.join(galleryDir, 'maintenance-interior-check.webp')
);

// 11. Wood Stove Cleaning (Hero: wood-stove-cleaning.webp)
await cropAndSave(
  path.join(brainDir, 'chimney_inspection_1796045228467.jpg'),
  [0.36, 0.06, 0.64, 0.92],
  path.join(galleryDir, 'stove-insert-camera-check.webp')
);
await cropAndSave(
  path.join(candDir, 'cand-seasoned-wood.jpg'),
  [0.18, 0.18, 0.68, 0.68],
  path.join(galleryDir, 'stove-seasoned-fuel.webp')
);

// 12. Creosote Removal (Hero: creosote-removal.webp)
await cropAndSave(
  path.join(brainDir, 'chimney_sweep_1796045154105.jpg'),
  [0.04, 0.08, 0.68, 0.86],
  path.join(galleryDir, 'creosote-contained-sweeping.webp')
);
await cropAndSave(
  path.join(candDir, 'cand-fp-fire1.jpg'),
  [0.14, 0.16, 0.74, 0.78],
  path.join(galleryDir, 'creosote-active-combustion.webp')
);
