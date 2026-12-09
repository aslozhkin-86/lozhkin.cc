import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost" + pathname, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Alexander Lozhkin/);
  assert.match(html, /aria-label="Main navigation"/);
  assert.match(html, /I’m Alex,<br\/?>product design lead/);
  assert.doesNotMatch(html, /Hi! I am Alex/);
  assert.match(html, /Superpowers/);
  assert.match(html, /id="birmarket-2027"/);
  assert.match(html, /homepage\/birmarket\/vision-2027\/catalog\.png/);
  assert.match(html, /homepage\/birmarket\/vision-2027\/hero-v2\.mp4/);
  assert.match(html, /homepage\/birmarket\/vision-2027\/play\.svg/);
  assert.match(html, /aria-label="Play Birmarket 2027 concept video"/);
  assert.match(html, /homepage\/birmarket\/vision-2027\/listing-promo-v2\.mp4/);
  assert.match(html, /homepage\/birmarket\/checkout-demo-v2\.mp4/);
  assert.match(html, /homepage\/birmarket\/vision-2027\/cart-snippets\.png/);
  const portrait = html.match(/<img[^>]*alt="Alexander Lozhkin"/);
  assert.ok(portrait && portrait.index < html.indexOf('id="birmarket-2027"'));
  assert.ok(html.indexOf('id="yandex-market"') < html.indexOf('id="superpowers-title"'));
  assert.ok(html.indexOf('id="superpowers-title"') < html.indexOf('id="speaking-title"'));
  assert.ok(html.indexOf('id="speaking-title"') < html.indexOf('id="other-projects-title"'));
  assert.ok(html.indexOf('id="other-projects-title"') < html.indexOf('id="footer-title"'));
  // Company History left the homepage in the v4 redesign; it stays in the Playground for its icon dragging.
  assert.doesNotMatch(html, /id="company-history-title"/);
  assert.ok(html.indexOf('aria-label="Featured projects"') < html.indexOf('id="birmarket-audit-title"'));
  assert.ok(html.indexOf('id="birmarket-audit-title"') < html.indexOf('id="birmarket-2027"'));
  assert.ok(html.indexOf('id="birmarket-2027"') < html.indexOf('id="birmarket-feature-title"'));
  assert.ok(html.indexOf('id="birmarket-feature-title"') < html.indexOf('id="m10"'));
  // Hero row (Figma node 15:1656): twelve project cards; “Scroll” cards target a section on this page.
  const heroRow = html.match(/<ul[^>]*aria-label="Featured projects at a glance"[\s\S]*?<\/ul>/)?.[0];
  assert.ok(heroRow);
  assert.ok(heroRow.indexOf("previews/birmarket-vision") < heroRow.indexOf("previews/birmarket-brand"));
  assert.ok(heroRow.indexOf("previews/birmarket-brand") < heroRow.indexOf("previews/m10-guidelines"));
  for (const name of ["birmarket-vision", "birmarket-brand", "m10-guidelines", "m10-illustrations", "m10", "m10-brand", "m10-digital-card",
    "yandex-delivery", "dolfin", "dota", "bright-view", "yandex-maps"]) {
    assert.match(heroRow, new RegExp(`homepage/previews/${name}\\.jpg`));
  }
  // One card size for the hero row and Speaking (270 × 360, 240 × 320 below 1080 px): no size variants.
  assert.doesNotMatch(html, /data-size=/);
  for (const [, anchor] of heroRow.matchAll(/href="#([^"]+)"/g)) assert.match(html, new RegExp(`id="${anchor}"`));
  for (const link of [/dribbble\.com\/shots\/27360715-/, /dribbble\.com\/shots\/27361693-/, /www\.youtube\.com\/live\/O_4V_bdwSB8/]) {
    assert.match(heroRow, new RegExp(`href="https://${link.source}[^"]*"[^>]*target="_blank"`));
  }
  assert.match(heroRow, /<button[^>]*aria-pressed="false"[\s\S]*?Digital card that gives people nothing but fun[\s\S]*?Soon/);
  const yandex = html.match(/<article[^>]*id="yandex-market"[\s\S]*?<\/article>/)?.[0];
  assert.ok(yandex);
  assert.doesNotMatch(yandex, /App Store|Google Play/);
  assert.ok(html.indexOf('id="birmarket-2027"') < html.indexOf('id="m10"'));
  assert.ok(html.indexOf('id="m10"') < html.indexOf('id="yandex-market"'));
  assert.doesNotMatch(html, /Scope &amp; Scale/);
  assert.doesNotMatch(html, /Alexander-Lozhkin-CV\.pdf/);
  assert.match(html, /Featured projects/);
  assert.match(html, /Brand refresh for Birmarket/);
  assert.match(html, /Birmarket design audit/);
  assert.doesNotMatch(html, /from audit to action/);
  assert.match(html, /I led an audit of Birmarket’s purchase journey/);
  // The audit teaser shows the case page's artwork and opens the case as well as “Read the case”.
  assert.doesNotMatch(html, /audit-teaser/);
  assert.match(html, /<a[^>]*href="\/projects\/birmarket\/breaking-the-inertia"[^>]*>(?:(?!<\/a>)[\s\S])*projects\/birmarket\/inertia\/hero-artwork\.jpg/);
  assert.match(html, /aria-haspopup="dialog"[^>]*>old pink logo<\/button> got lost in ads/);
  assert.match(html, /consistent across every touchpoint<\/p>/);
  assert.match(html, /<dialog[^>]+id="birmarket-old-logo-gallery"/);
  for (const name of ["campaign", "wordmark", "advert", "app", "promotion"]) {
    assert.match(html, new RegExp(`homepage/birmarket/old-logo-${name}\\.jpg`));
  }
  // The brand grid: logo video, four campaign banners, the icon preview, the new main screen and the task text.
  assert.match(html, /homepage\/birmarket\/brand\/logo-update-first\.jpg/);
  assert.match(html, /Replay the logo update/);
  assert.match(html, /I brought the Refresh brand into the app/);
  for (const name of ["new-season", "winter-sale-phone", "black-friday", "new-jacket"]) {
    assert.match(html, new RegExp(`homepage/birmarket/brand/banners/${name}\\.jpg`));
  }
  assert.match(html, /homepage\/birmarket\/brand\/icon-preview\.png/);
  assert.match(html, /homepage\/birmarket\/brand\/new-main\.png/);
  for (const slot of ["brand-1", "brand-2", "brand-3", "brand-4", "brand-5"]) {
    assert.match(html, new RegExp(`data-slot="${slot}"`));
  }
  for (const name of ["medicine", "washing_machine", "laptop", "chair", "teddy_bear", "drill", "shirt", "drink", "makeup", "bicycle", "book", "tv"]) {
    assert.match(html, new RegExp(`homepage/birmarket/product-cloud/${name}\\.png`));
  }
  assert.doesNotMatch(html, /Strengthening the brand’s presence/);
  assert.match(html, /homepage\/yandex\/delivery-icon\.svg/);
  assert.ok(html.indexOf('data-slot="brand-5"') < html.indexOf("Consistent style and creation rules for 3D product imagery"));
  assert.doesNotMatch(html, /homepage\/birmarket\/brand-catalog\.png/);
  assert.match(html, /<section[^>]+id="birmarket"/);
  assert.doesNotMatch(html, /data-birmarket-access-trigger=/);
  assert.doesNotMatch(html, /Enter the password to open this project/);
  assert.match(html, /href="\/projects\/birmarket\/breaking-the-inertia"/);
  // “Read the case” plus the teaser image link, which is hidden from keyboard and screen readers.
  assert.equal((html.match(/href="\/projects\/birmarket\/breaking-the-inertia"/g) ?? []).length, 2);
  assert.equal((html.match(/href="\/projects\/birmarket\/breaking-the-inertia" tabindex="-1" aria-hidden="true"/gi) ?? []).length, 1);
  assert.doesNotMatch(html, /projects\/whiteboard\/yandex-market-teaser\.png/);
  assert.doesNotMatch(html, /Case in progress/);
  assert.match(html, /id="other-projects"/);
  assert.match(html, /id="speaking-title"/);
  assert.match(html, /homepage(\/|%2F)profile\.jpg/);
  assert.doesNotMatch(html, /id="approach"/);
  assert.ok(html.indexOf('id="birmarket"') < html.indexOf('id="m10"'));
  assert.ok(html.indexOf('id="birmarket-audit-title"') < html.indexOf('id="birmarket-feature-title"'));
  assert.ok(html.indexOf('id="birmarket-feature-title"') < html.indexOf('id="m10"'));
});

test("m10 lives only on the homepage", async () => {
  assert.equal((await render("/projects/m10")).status, 404);

  const home = await (await render()).text();
  const m10 = home.match(/<article[^>]*id="m10"[\s\S]*?<\/article>/)?.[0];
  assert.ok(m10);
  assert.doesNotMatch(home, /href="\/projects\/m10"/);
  assert.doesNotMatch(m10, /About the project/);
  assert.match(m10, /third-largest finance app/);
  // Figma 15:2361 captions: sentence case; the flow animations card has no caption.
  for (const title of ["Visual style and communication guidelines", "Transfer flow redesign", "Payment templates and reminders", "Digital card"]) {
    assert.ok(m10.includes(title), title);
  }
  assert.doesNotMatch(m10, /Animation in Key User Flows/);
  assert.match(m10, /aria-label="Show all campaign banners"[^>]*aria-pressed="false"|aria-pressed="false"[^>]*aria-label="Show all campaign banners"/);
  for (const asset of ["campaign/loan.svg", "campaign/climber.png", "campaign/click.png", "campaign/vat-refund.png", "app-of-the-day.svg", "mascot.svg", "transfers.png", "reminders.png", "digital-card.webp"]) {
    assert.ok(m10.includes(`homepage/m10/${asset}`), asset);
  }
});

test("server-renders the Birmarket role page without an image hero or case cards", async () => {
  const response = await render("/projects/birmarket");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<h1[^>]*>Birmarket, Head of design<\/h1>/);
  assert.match(html, /aria-label="Back to Birmarket on the homepage"/);
  assert.match(html, /Project results/);
  assert.doesNotMatch(html, /16% higher add-to-cart conversion/);
  assert.doesNotMatch(html, /30 to 87 items per minute/);
  assert.match(html, /share selected results/);
  assert.equal((html.match(/<dialog/g) ?? []).length, 0);
  assert.doesNotMatch(html, /projects\/birmarket\/hero-project\.jpg/);
  assert.doesNotMatch(html, /id="breaking-the-inertia"|id="vision"/);
  assert.doesNotMatch(html, /projects\/birmarket\/vision-2027\.png/);
  assert.doesNotMatch(html, /App of the Day/);
  assert.doesNotMatch(html, /Ratings checked/);
  assert.doesNotMatch(html, /Mentions/);
  assert.doesNotMatch(html, /Hey, let/);
});

test("the homepage footer lists the contact lines", async () => {
  const html = await (await render()).text();
  const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0];
  assert.ok(footer);
  assert.match(footer, /<h2[^>]*id="footer-title"[^>]*>Let’s talk<\/h2>/);
  assert.match(footer, /href="mailto:a\.s\.lozhkin@gmail\.com"[^>]*>E-mail<\/a>/);
  assert.match(footer, /href="https:\/\/www\.linkedin\.com\/in\/alexanderlozhkin\/"[^>]*>Linkedin<\/a>/);
  assert.match(footer, /href="https:\/\/t\.me\/Leshey"[^>]*>Telegram<\/a>/);
});

test("the contact page is a popup-style sheet with linked labels and copyable handles", async () => {
  const html = await (await render("/contact")).text();
  assert.match(html, /data-page-sheet/);
  assert.match(html, /Contacts/);
  assert.match(html, /href="\/"[^>]*>Close/);
  assert.match(html, /<h1[^>]*>Contact<\/h1>/);
  assert.match(html, /href="mailto:a\.s\.lozhkin@gmail\.com"[^>]*>E-mail<\/a>/);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/alexanderlozhkin\/"[^>]*>Linkedin<\/a>/);
  assert.match(html, /href="https:\/\/t\.me\/Leshey"[^>]*>Telegram<\/a>/);
  assert.match(html, /a\.s\.lozhkin@gmail\.com<\/span>/);
  assert.match(html, /alexanderlozhkin<\/span>/);
  assert.match(html, /leshey<\/span>/);
  assert.doesNotMatch(html, /aria-label="Portfolio pages"|Interested in working together/);
});

test("serves the extensionless Vite client needed for local interactions", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  const assetRequests = [];
  const response = await worker.fetch(
    new Request("http://localhost/@vite/client"),
    {
      ASSETS: {
        fetch: async (request) => {
          assetRequests.push(new URL(request.url).pathname);
          return new Response("export {};", {
            headers: { "content-type": "text/javascript" },
          });
        },
      },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /javascript/);
  assert.deepEqual(assetRequests, ["/@vite/client"]);
});


test("earlier projects are display cards without navigation or status icons", async () => {
  const home = await (await render()).text();
  const section = home.match(/<section[^>]*id="other-projects"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  assert.equal((section.match(/<article\b/g) ?? []).length, 6);
  assert.doesNotMatch(section, /<a\b/);
  assert.doesNotMatch(section, /projects\/shared\/(arrow-link|lock)\.svg/);
  for (const id of ["dolfin-portfolio", "dolfin-crm", "bright-view", "bright-view-data", "yandex-maps", "dota"]) {
    assert.ok(section.includes(`id="${id}"`));
  }
});


test("speaking is a looping row of event cards with one talk link", async () => {
  const home = await (await render()).text();
  const section = home.match(/<section[^>]*id="speaking"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  for (const photo of ["pasha-meetup", "monodiza", "baku-design-academy", "digitalheights", "geekbrains"]) {
    assert.ok(section.includes(`/homepage/speaking/${photo}.jpg`), photo);
  }
  // Five copies of five cards; only the middle copy is exposed to assistive tech.
  assert.equal((section.match(/<li\b/g) ?? []).length, 25);
  assert.equal((section.match(/<li aria-hidden="true"/g) ?? []).length, 20);
  const links = section.match(/<a\b[^>]*>/g) ?? [];
  assert.equal(links.length, 5);
  for (const link of links) {
    assert.match(link, /href="https:\/\/www\.youtube\.com\/live\/O_4V_bdwSB8/);
    assert.match(link, /target="_blank"/);
  }
});


test("the Birmarket article remains available from the homepage", async () => {
  const overview = await (await render("/projects/birmarket")).text();
  assert.doesNotMatch(overview, /How design sped up company transformation/);
  assert.doesNotMatch(overview, /projects\/birmarket\/vision-2027.png/);
  assert.doesNotMatch(overview, /href="\/projects\/birmarket\/breaking-the-inertia"/);
  assert.doesNotMatch(overview, /href="\/projects\/birmarket\/vision-2027"/);
  assert.doesNotMatch(overview, /Unlock case study|Enter the password/);
  assert.doesNotMatch(overview, /Warehouse operator workstation/);

  const article = await render("/projects/birmarket/breaking-the-inertia");
  assert.equal(article.status, 200);
  const html = await article.text();
  assert.match(html, /href="\/#birmarket-audit"/);
  assert.match(html, /<h1[^>]*>Birmarket design audit<\/h1>/);
  assert.match(html, /data-page-sheet/);
  assert.match(html, /I led an audit of Birmarket’s purchase journey/);
  assert.doesNotMatch(html, /Birmarket had strong traffic/);
  assert.doesNotMatch(html, /7 percentage points|500 responses|Image placeholder/);
  assert.match(html, /600 responses/);
  assert.match(html, /5 minutes to read/);
  assert.match(html, /Business goal/);
  assert.match(html, /Improve unit economics\./);
  assert.match(html, /The research pointed us toward two priorities: reducing returns/);
  assert.match(html, /two-week design sprint/);
  assert.match(html, /Four ideas came out ahead\./);
  assert.match(html, /Birmarket before the audit/);
  assert.match(html, /prioritize changes to the marketplace/);
  assert.doesNotMatch(html, /No updates for years|redesigned catalogue icons|shoppers still recognised|new colour/);
  assert.equal((html.match(/<li>/g) ?? []).length, 4);
  assert.match(html, /We turned the audit findings into an app concept/);
  assert.match(html, /For example, with the redesigned catalog icons, participants took about 20% less time to find a category/);
  assert.match(html, /What shipped/);
  assert.match(html, /What changed after launch/);
  assert.match(html, /7% fewer customer-initiated cancellations and uncollected orders combined/);
  assert.match(html, /\+3% in add-to-cart/);
  assert.match(html, /\+7% in add-to-cart and \+2% in purchase conversion/);
  assert.doesNotMatch(html, /\+10% in add-to-cart|results-lock\.svg/);
  assert.match(html, /aria-hidden="true"/);
  assert.doesNotMatch(html, /Results coming soon|View full-size image/);
  assert.equal((html.match(/<figure\b/g) ?? []).length, 9);
  assert.equal((html.match(/data-case-block="big-image"/g) ?? []).length, 5);
  assert.equal((html.match(/data-case-block="text-image"/g) ?? []).length, 4);
  assert.equal((html.match(/data-case-block="paragraph"/g) ?? []).length, 14);
  assert.equal((html.match(/data-case-block="feature"/g) ?? []).length, 1);
  const researchSteps = ["timing", "understand-the-problem", "find-opportunities", "test-the-ideas", "make-trade-offs", "plan-the-next-steps", "what-shipped", "measured-results"];
  const stepOffsets = researchSteps.map((id) => html.indexOf(`id="${id}"`));
  assert.ok(stepOffsets.every((offset, index) => offset > (stepOffsets[index - 1] ?? -1)));
  assert.match(html, /\/projects\/birmarket\/inertia\/hero-artwork\.jpg/);
  assert.match(html, /\/projects\/birmarket\/inertia\/impact-effort-matrix\.png/);
  assert.match(html, /\/projects\/birmarket\/inertia\/brand-transition\.png/);
  assert.doesNotMatch(html, /homepage-results/);
  assert.doesNotMatch(html, /\/projects\/birmarket\/inertia\/[^"\s]+\.webp/);
  assert.equal((await render("/projects/birmarket/vision-2027")).status, 404);
});


test("public pages expose self canonicals and a factual person identity", async () => {
  for (const pathname of [
    "/",
    "/about",
    "/speaking",
    "/contact",
    "/projects/birmarket",
    "/projects/birmarket/breaking-the-inertia",
  ]) {
    const html = await (await render(pathname)).text();
    const canonical = `https://lozhkin.cc${pathname === "/" ? "" : pathname}`;
    assert.match(html, new RegExp(`<link rel="canonical" href="${canonical}"\\s*/>`));
    const jsonLd = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
    assert.ok(jsonLd, `${pathname} should contain Person JSON-LD`);
    const person = JSON.parse(jsonLd);
    assert.equal(person["@type"], "Person");
    assert.equal(person.name, "Alexander Lozhkin");
    assert.equal(person.url, "https://lozhkin.cc/");
    assert.deepEqual(person.sameAs, ["https://www.linkedin.com/in/alexanderlozhkin/"]);
  }
});

test("the unlinked m10 prototype does not compete with public cases in search", async () => {
  const html = await (await render("/projects/m10/design-strategy")).text();
  assert.match(html, /<meta name="robots" content="noindex, nofollow"\s*\/>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/lozhkin.cc\/projects\/m10\/design-strategy"\s*\/>/);
});

test("discovery files list only released site pages", async () => {
  const { readFile } = await import("node:fs/promises");
  const robots = await readFile(new URL("../dist/client/robots.txt", import.meta.url), "utf8");
  const sitemap = await readFile(new URL("../dist/client/sitemap.xml", import.meta.url), "utf8");
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Sitemap: https:\/\/lozhkin.cc\/sitemap.xml$/m);
  for (const pathname of ["/", "/about", "/speaking", "/contact", "/projects/birmarket", "/projects/birmarket/breaking-the-inertia"]) {
    assert.ok(sitemap.includes(`<loc>https://lozhkin.cc${pathname}</loc>`));
  }
  assert.doesNotMatch(sitemap, /playground|projects\/m10|vision-2027|lozhkin\.cc\/work/);
});

test("the homepage bar links to Contact and LinkedIn; the info pages stay readable", async () => {
  const home = await (await render()).text();
  const nav = home.match(/<nav[^>]*aria-label="Main navigation"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(nav);
  assert.doesNotMatch(home, /<dialog[^>]+id="site-menu"/);
  assert.match(nav, /href="\/contact"[^>]*>Contact<\/a>/);
  assert.match(nav, /href="https:\/\/www\.linkedin\.com\/in\/alexanderlozhkin\/"[^>]*>LinkedIn<\/a>/);
  // No menu button: on mobile the bar keeps only Contact.
  assert.doesNotMatch(nav, /<button\b/);
  // The “For agents” page was removed on 2026-12-04.
  assert.doesNotMatch(home, /href="\/work"|For agents/);
  assert.equal((await render("/work")).status, 404);
  for (const pathname of ["/about", "/speaking"]) {
    const response = await render(pathname);
    assert.equal(response.status, 200, `${pathname} should render`);
    const html = await response.text();
    assert.match(html, /href="\/"[^>]*>← Home<\/a>/);
    assert.match(html, /aria-label="Portfolio pages"/);
    assert.equal((html.match(/aria-current="page"/g) ?? []).length, 1);
    assert.match(html, /<h1[^>]*>/);
    assert.doesNotMatch(html, /href="\/work"/);
  }
});

test("the dev-only Playground is absent from the production build", async () => {
  for (const pathname of ["/playground", "/playground/components", "/playground/preview"]) {
    const response = await render(pathname);
    assert.equal(response.status, 404, `${pathname} must not be served in production`);
  }
});
