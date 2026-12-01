// Complete Internal & External Link Graph Audit Across All 30 Pages
const BASE_URL = process.env.AUDIT_BASE_URL || 'http://localhost:3000';

const ALL_ROUTES = [
  '/',
  '/about-us',
  '/our-services',
  '/service-areas',
  '/frequently-asked-questions',
  '/contact-us',
  '/privacy-policy',
  '/terms-and-conditions',
  '/chimney-sweep-little-elm-tx',
  '/chimney-cleaning-little-elm-tx',
  '/chimney-inspection-little-elm-tx',
  '/chimney-repair-little-elm-tx',
  '/fireplace-cleaning-little-elm-tx',
  '/chimney-cap-installation-little-elm-tx',
  '/chimney-crown-repair-little-elm-tx',
  '/chimney-leak-repair-little-elm-tx',
  '/chimney-flashing-repair-little-elm-tx',
  '/chimney-maintenance-little-elm-tx',
  '/wood-stove-cleaning-little-elm-tx',
  '/creosote-removal-little-elm-tx',
  '/chimney-sweep-frisco-tx',
  '/chimney-sweep-the-colony-tx',
  '/chimney-sweep-prosper-tx',
  '/chimney-sweep-aubrey-tx',
  '/chimney-sweep-oak-point-tx',
  '/chimney-sweep-cross-roads-tx',
  '/chimney-sweep-lakewood-village-tx',
  '/chimney-sweep-savannah-tx',
  '/chimney-sweep-denton-tx',
  '/chimney-sweep-corinth-tx',
];

const SERVICE_ROUTES = new Set(ALL_ROUTES.slice(8, 20));

function cleanText(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

async function runLinkAudit() {
  const errors = [];
  const incomingAll = new Map(ALL_ROUTES.map((r) => [r, 0]));
  const incomingMain = new Map(ALL_ROUTES.map((r) => [r, 0]));
  const uniqueInternalPaths = new Set();
  const uniqueExternalUrls = new Set();

  let totalMainInternal = 0;
  let totalMainExternal = 0;
  let totalPageInternal = 0;
  let totalPageExternal = 0;

  for (const route of ALL_ROUTES) {
    const res = await fetch(`${BASE_URL}${route}`, { redirect: 'manual' });
    if (res.status !== 200) {
      errors.push(`${route}: Expected HTTP 200, got ${res.status}`);
      continue;
    }
    const html = await res.text();
    const mainHtml = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';

    // Check BreadcrumbList JSON-LD on all inner pages (visual hero breadcrumbs intentionally omitted)
    if (route !== '/') {
      if (/aria-label=["']Breadcrumb["']/i.test(mainHtml)) {
        errors.push(`${route}: Unexpected hero Breadcrumb UI present`);
      }
      if (!html.includes('"@type":"BreadcrumbList"')) {
        errors.push(`${route}: Missing BreadcrumbList JSON-LD`);
      }
    }

    // Parse all <a> tags across full document and <main>
    const allAnchors = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)];
    const mainAnchors = [...mainHtml.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)];

    for (const [, attrs] of allAnchors) {
      const href = attrs.match(/\bhref=["']([^"']+)["']/i)?.[1] || '';
      if (href.startsWith('/')) {
        totalPageInternal++;
        const cleanPath = href.split('#')[0].split('?')[0] || '/';
        uniqueInternalPaths.add(cleanPath);
        if (incomingAll.has(cleanPath) && cleanPath !== route) {
          incomingAll.set(cleanPath, incomingAll.get(cleanPath) + 1);
        }
      } else if (href.startsWith('http://') || href.startsWith('https://')) {
        totalPageExternal++;
        uniqueExternalUrls.add(href);
        if (!/target=["']_blank["']/i.test(attrs) || !/rel=["'][^"']*noopener[^"']*["']/i.test(attrs)) {
          errors.push(`${route}: External link missing target="_blank" or rel="noopener noreferrer" -> ${href}`);
        }
        if (/rel=["'][^"']*nofollow[^"']*["']/i.test(attrs)) {
          errors.push(`${route}: Editorial external link has automatic nofollow -> ${href}`);
        }
      }
    }

    const mainIntTargets = new Set();
    for (const [, attrs, inner] of mainAnchors) {
      const href = attrs.match(/\bhref=["']([^"']+)["']/i)?.[1] || '';
      const anchorLabel = cleanText(inner).toLowerCase();

      if (anchorLabel === 'click here' || anchorLabel === 'read more' || anchorLabel === 'here') {
        errors.push(`${route}: Generic anchor text "${anchorLabel}" pointing to ${href}`);
      }

      if (href.startsWith('/')) {
        totalMainInternal++;
        const cleanPath = href.split('#')[0].split('?')[0] || '/';
        mainIntTargets.add(cleanPath);
        if (incomingMain.has(cleanPath) && cleanPath !== route) {
          incomingMain.set(cleanPath, incomingMain.get(cleanPath) + 1);
        }
      } else if (href.startsWith('http://') || href.startsWith('https://')) {
        totalMainExternal++;
      }
    }

    // Service page checks: outgoing links & /contact-us link
    if (SERVICE_ROUTES.has(route)) {
      if (!mainIntTargets.has('/contact-us')) {
        errors.push(`${route}: Service page missing contextual link to /contact-us`);
      }
      if (mainIntTargets.size < 6) {
        errors.push(`${route}: Service page has fewer than 6 unique outgoing internal targets (${mainIntTargets.size})`);
      }
    }
  }

  // Verify zero redirect chains or 404s on every discovered internal path
  for (const p of uniqueInternalPaths) {
    const r = await fetch(`${BASE_URL}${p}`, { redirect: 'manual' });
    if (r.status !== 200) {
      errors.push(`Internal link ${p} returned HTTP ${r.status} (redirect chain or broken route)!`);
    }
  }

  // Verify zero orphan pages & incoming links on service pages
  console.log('\n=== INCOMING LINK EQUITY PER ROUTE (<main>Contextual | Total Sitewide) ===');
  for (const route of ALL_ROUTES) {
    const mCount = incomingMain.get(route) || 0;
    const allCount = incomingAll.get(route) || 0;
    console.log(
      `${route.padEnd(40)} | <main> Incoming: ${String(mCount).padStart(3)} | Total Incoming: ${String(allCount).padStart(3)}`
    );
    if (allCount === 0) {
      errors.push(`Orphan page detected: ${route}`);
    }
    if (SERVICE_ROUTES.has(route) && mCount < 2) {
      errors.push(`Service page ${route} has fewer than 2 incoming <main> links (${mCount})`);
    }
  }

  // Live-verify every unique external URL returns HTTP 200
  console.log('\n=== VERIFYING ALL UNIQUE EXTERNAL AUTHORITY URLS ===');
  for (const extUrl of uniqueExternalUrls) {
    const r = await fetch(extUrl, {
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36',
      },
    });
    console.log(`[${r.status}] ${extUrl}`);
    if (r.status >= 400) {
      errors.push(`External URL failed (${r.status}): ${extUrl}`);
    }
  }

  console.log('\n=== LINK GRAPH SUMMARY ===');
  console.log(`Total <main> Contextual & Card Internal Links : ${totalMainInternal} (Baseline: 553, Net Added: +${totalMainInternal - 553})`);
  console.log(`Total <main> External Links                   : ${totalMainExternal} (Baseline: 49,  Net Added: +${totalMainExternal - 49})`);
  console.log(`Total Sitewide Internal Links (incl Nav/Foot) : ${totalPageInternal}`);
  console.log(`Total Sitewide External Links (incl Foot)     : ${totalPageExternal}`);
  console.log(`Unique Internal Destinations Verified (200)   : ${uniqueInternalPaths.size}`);
  console.log(`Unique External Authority URLs Verified (200) : ${uniqueExternalUrls.size}`);

  if (errors.length > 0) {
    console.error('\nLINK AUDIT ERRORS:');
    for (const e of errors) console.error(` - ${e}`);
    process.exit(1);
  } else {
    console.log('\n100% LINK AUDIT PASSED: ZERO BROKEN LINKS, ZERO REDIRECT CHAINS, ZERO ORPHANS!');
  }
}

runLinkAudit();
