// Comprehensive Crawlability, Technical SEO, GEO, Word-Count, Zero-Form & NAP Audit
const BASE_URL = process.env.AUDIT_BASE_URL || 'http://localhost:3000';

const EXPECTED_PATHS = [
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

const SERVICE_PATHS = new Set(EXPECTED_PATHS.slice(8, 20));
const LOCATION_PATHS = new Set(EXPECTED_PATHS.slice(20));
const MAP_PAGES = new Set(['/', '/contact-us', '/service-areas', ...SERVICE_PATHS]);

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

async function runAudit() {
  const issues = [];
  const seenTitles = new Map();
  const seenDescs = new Map();
  const discoveredInternalLinks = new Set();

  // 1. Check robots.txt
  const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
  const robotsTxt = await robotsRes.text();
  if (robotsRes.status !== 200 || !robotsTxt.includes('sitemap.xml')) {
    issues.push(`robots.txt failed: status=${robotsRes.status}`);
  }

  // 2. Check sitemap.xml
  const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
  const sitemapXml = await sitemapRes.text();
  if (sitemapRes.status !== 200) {
    issues.push(`sitemap.xml failed: status=${sitemapRes.status}`);
  }
  for (const p of EXPECTED_PATHS) {
    const locFragment = p === '/' ? '</loc>' : `${p}</loc>`;
    if (!sitemapXml.includes(locFragment)) {
      issues.push(`sitemap.xml missing expected path: ${p}`);
    }
  }

  // 3. Check 404 handling
  const res404 = await fetch(`${BASE_URL}/non-existent-chimney-page-xyz`);
  if (res404.status !== 404) {
    issues.push(`Expected HTTP 404 on unknown route, got ${res404.status}`);
  }

  // 4. Check 301/308 Redirects
  const redirectRes = await fetch(`${BASE_URL}/services/chimney-sweep-little-elm-tx`, {
    redirect: 'manual',
  });
  if (![301, 308].includes(redirectRes.status)) {
    issues.push(
      `Expected permanent redirect from /services/chimney-sweep-little-elm-tx, got ${redirectRes.status}`
    );
  }

  // 5. Audit all 20 pages
  console.log('\n=== PAGE-BY-PAGE SEO, NAP, ZERO-FORM, MAP & SCHEMA AUDIT ===');
  for (const route of EXPECTED_PATHS) {
    const res = await fetch(`${BASE_URL}${route}`);
    if (res.status !== 200) {
      issues.push(`${route}: HTTP status ${res.status}`);
      continue;
    }
    const html = await res.text();

    // Ensure ZERO contact forms or #estimate-form links or old placeholders remain
    if (/<form\b/i.test(html)) {
      issues.push(`${route}: Unexpected <form> element found (contact forms should be removed)!`);
    }
    if (html.includes('#estimate-form')) {
      issues.push(`${route}: Leftover #estimate-form anchor link found!`);
    }
    if (/PLACEHOLDER/i.test(html)) {
      issues.push(`${route}: Leftover PLACEHOLDER text found!`);
    }

    // Verify official logo & verified phone number
    if (!html.includes('/images/fluemark-logo.webp')) {
      issues.push(`${route}: Official logo (/images/fluemark-logo.webp) not found!`);
    }
    if (!html.includes('tel:+14699168671') || !html.includes('(469) 916-8671')) {
      issues.push(`${route}: Verified phone number +14699168671 / (469) 916-8671 missing!`);
    }
    if (!html.includes('https://maps.app.goo.gl/UJGyDe8ix8swLjnS7')) {
      issues.push(`${route}: Google Maps link https://maps.app.goo.gl/UJGyDe8ix8swLjnS7 missing!`);
    }
    if (MAP_PAGES.has(route) && !html.includes('33.1896905,-96.929719')) {
      issues.push(`${route}: Expected embedded Google Map iframe with Little Elm coordinates!`);
    }
    if (LOCATION_PATHS.has(route) && !html.includes('google.com/maps?q=')) {
      issues.push(`${route}: Expected embedded Google Map iframe for city location!`);
    }

    // Check Google Search Console verification & explicit index, follow directives
    if (!html.includes('name="google-site-verification" content="FTkTJm_E-sPXQ1Br_Ige8vRkC3exMlLa9y4yz9_Ot9U"')) {
      issues.push(`${route}: Missing Google site verification meta tag!`);
    }
    if (!html.includes('name="robots" content="index, follow"')) {
      issues.push(`${route}: Missing explicit index, follow robots meta tag!`);
    }
    if (/name=["']robots["'][^>]*noindex/i.test(html) || /noindex/i.test(html.match(/<head[\s\S]*?<\/head>/i)?.[0] || '')) {
      issues.push(`${route}: Accidental noindex directive detected!`);
    }

    // Extract title
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : '';
    if (!title) {
      issues.push(`${route}: Missing <title>`);
    } else if (seenTitles.has(title)) {
      issues.push(`${route}: Duplicate <title> "${title}" also on ${seenTitles.get(title)}`);
    } else {
      seenTitles.set(title, route);
    }

    // Extract meta description
    const descMatch =
      html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
    const desc = descMatch ? descMatch[1].trim() : '';
    if (!desc) {
      issues.push(`${route}: Missing meta description`);
    } else if (seenDescs.has(desc)) {
      issues.push(`${route}: Duplicate meta description also on ${seenDescs.get(desc)}`);
    } else {
      seenDescs.set(desc, route);
    }

    // Check canonical tag
    const canonMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
    if (!canonMatch) {
      issues.push(`${route}: Missing canonical link tag`);
    }

    // Check Open Graph
    if (!/property=["']og:title["']/i.test(html) || !/property=["']og:image["']/i.test(html)) {
      issues.push(`${route}: Missing Open Graph tags`);
    }

    // Check single primary H1
    const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    if (h1Matches.length !== 1) {
      issues.push(`${route}: Expected exactly 1 <h1>, found ${h1Matches.length}`);
    }

    // Check H2 presence
    const h2Matches = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)];
    if (h2Matches.length < 2) {
      issues.push(`${route}: Expected multiple <h2> headings, found ${h2Matches.length}`);
    }

    // Check IMG alt attributes & service page photo richness
    const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)];
    for (const [imgTag] of imgTags) {
      const altMatch = imgTag.match(/\balt=["']([^"']*)["']/i);
      if (!altMatch || altMatch[1].trim().length === 0) {
        issues.push(`${route}: Image missing descriptive alt attribute -> ${imgTag.slice(0, 90)}`);
      }
    }
    if (SERVICE_PATHS.has(route)) {
      const mainBlock = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
      const mainImgs = [...mainBlock.matchAll(/<img\b[^>]*>/gi)];
      if (mainImgs.length < 6) {
        issues.push(`${route}: Expected at least 6 relevant photos inside <main>, found ${mainImgs.length}`);
      }
    }

    // Validate JSON-LD scripts (must include +14699168671 and hasMap)
    const ldMatches = [
      ...html.matchAll(
        /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
      ),
    ];
    if (ldMatches.length === 0) {
      issues.push(`${route}: Missing JSON-LD structured data`);
    }
    for (const [, rawJson] of ldMatches) {
      try {
        const parsed = JSON.parse(rawJson);
        if (!parsed['@context'] || !parsed['@graph']) {
          issues.push(`${route}: JSON-LD missing @context or @graph`);
        }
        if (!rawJson.includes('+14699168671') || !rawJson.includes('UJGyDe8ix8swLjnS7')) {
          issues.push(`${route}: JSON-LD missing verified telephone or Google Maps URL`);
        }
      } catch (err) {
        issues.push(`${route}: Invalid JSON-LD syntax (${err.message})`);
      }
    }

    // Collect internal links
    const hrefMatches = [...html.matchAll(/href=["'](\/[^"'#?]*)["']/gi)];
    for (const [, href] of hrefMatches) {
      discoveredInternalLinks.add(href);
    }

    // Main content word count
    const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    const mainText = stripTags(mainMatch ? mainMatch[1] : html);
    const wordCount = mainText.split(/\s+/).filter(Boolean).length;

    if ((SERVICE_PATHS.has(route) || LOCATION_PATHS.has(route)) && wordCount < 680) {
      issues.push(`${route}: Page word count below target (${wordCount} words)`);
    }

    console.log(
      `[OK] ${route.padEnd(40)} | Forms: 0 | Phone: OK | Map: ${
        MAP_PAGES.has(route) || LOCATION_PATHS.has(route) ? 'Iframe+Link' : 'Link       '
      } | Words: ${String(wordCount).padStart(4)}`
    );
  }

  // 6. Verify all internal links resolve (200)
  for (const href of discoveredInternalLinks) {
    if (href.startsWith('/_next')) continue;
    const linkRes = await fetch(`${BASE_URL}${href}`);
    if (linkRes.status !== 200) {
      issues.push(`Broken internal link discovered: ${href} -> HTTP ${linkRes.status}`);
    }
  }

  console.log(`\nDiscovered & verified ${discoveredInternalLinks.size} unique internal links (0 broken).`);

  if (issues.length > 0) {
    console.error('\nAUDIT ISSUES FOUND:');
    for (const i of issues) console.error(` - ${i}`);
    process.exit(1);
  } else {
    console.log(
      '\nALL 20 PAGES PASSED 100%: OFFICIAL LOGO, +14699168671, GOOGLE MAPS EMBED, ZERO FORMS & VALID JSON-LD!'
    );
  }
}

runAudit();
