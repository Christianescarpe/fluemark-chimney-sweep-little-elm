import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

// Lightweight helper to evaluate our local TS CMS data modules cleanly
function loadTsModule(relPath, cache = new Map()) {
  const fullPath = path.resolve(relPath.endsWith('.ts') ? relPath : `${relPath}.ts`);
  if (cache.has(fullPath)) return cache.get(fullPath);

  const source = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;

  const mod = { exports: {} };
  cache.set(fullPath, mod.exports);

  const customRequire = (spec) => {
    if (spec.startsWith('./') || spec.startsWith('../')) {
      return loadTsModule(path.resolve(path.dirname(fullPath), spec), cache);
    }
    if (spec.startsWith('@/')) {
      return loadTsModule(path.resolve('src', spec.slice(2)), cache);
    }
    throw new Error(`Unsupported external import in seed script: ${spec}`);
  };

  const fn = new Function('exports', 'require', 'module', 'process', transpiled);
  fn(mod.exports, customRequire, mod, process);
  cache.set(fullPath, mod.exports);
  return mod.exports;
}

const { defaultSiteSettings } = loadTsModule('src/cms/siteConfig.ts');
const { allServicesData } = loadTsModule('src/cms/servicesData.ts');
const { allLocationsData } = loadTsModule('src/cms/locationsData.ts');
const pagesMod = loadTsModule('src/cms/pagesData.ts');

const seedPayload = {
  generatedAt: new Date().toISOString(),
  siteSettings: defaultSiteSettings,
  services: allServicesData,
  locations: allLocationsData,
  pages: {
    home: pagesMod.homePageData,
    'about-us': pagesMod.aboutPageData,
    'our-services': pagesMod.servicesHubPageData,
    'service-areas': pagesMod.serviceAreasPageData,
    'frequently-asked-questions': pagesMod.faqHubPageData,
    'contact-us': pagesMod.contactPageData,
    'privacy-policy': pagesMod.privacyPageData,
    'terms-and-conditions': pagesMod.termsPageData,
  },
};

const outPath = path.resolve('wordpress-integration/fluemark-headless-cms/fluemark-cms-seed.json');
fs.writeFileSync(outPath, JSON.stringify(seedPayload, null, 2), 'utf8');
console.log(`Exported WordPress CMS starter seed -> ${outPath} (${Math.round(fs.statSync(outPath).size / 1024)} KB)`);
