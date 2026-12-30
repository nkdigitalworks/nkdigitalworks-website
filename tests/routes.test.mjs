// Phase 3J-AU: routes of the production build (`npm run build` first).
// Starts `next start` on free ports; no dependencies (node --test).
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:net";
import path from "node:path";
import { after, before, describe, test } from "node:test";

import { LEGAL_PUBLIC, ROOT, lumitaleCheckout, normalized } from "../scripts/lib/lumitale-package.mjs";

const NEXT_BIN = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
const built = existsSync(path.join(ROOT, ".next", "BUILD_ID"));
// Drafts live only in the (private) LumiTale repository; the local preview
// reads them from a checkout.
const checkout = lumitaleCheckout();

const freePort = () =>
  new Promise((resolve) => {
    const s = createServer().listen(0, () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });

async function startServer() {
  const port = await freePort();
  const child = spawn(process.execPath, [NEXT_BIN, "start", "-p", String(port)], {
    cwd: ROOT,
    stdio: "ignore",
  });
  const base = `http://localhost:${port}`;
  for (let i = 0; i < 100; i++) {
    try {
      await fetch(base, { redirect: "manual" });
      return { base, stop: () => child.kill() };
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  child.kill();
  throw new Error("next start did not come up");
}

const gate = (env = {}) =>
  spawnSync(process.execPath, [path.join(ROOT, "scripts", "lumitale-legal-gate.mjs")], {
    cwd: ROOT,
    env: { ...process.env, VERCEL: "", LUMITALE_LEGAL_PUBLISH: "", ...env },
    encoding: "utf8",
  });

const PAGES = ["/", "/about", "/apps", "/apps/noorlife", "/apps/lumitale", "/apps/fitzo", "/colorwonder/privacy", "/contact", "/privacy", "/terms"];

describe("production build (LumiTale legal pages withheld)", { skip: !built && "run npm run build first" }, () => {
  let server;
  const html = {};
  before(async () => {
    assert.equal(gate().status, 0);
    server = await startServer();
    for (const p of PAGES) {
      const r = await fetch(server.base + p);
      html[p] = { status: r.status, body: await r.text() };
    }
  });
  after(() => server?.stop());

  test("every company page responds with one h1 and its own title", () => {
    const titles = new Set();
    for (const p of PAGES) {
      assert.equal(html[p].status, 200, p);
      assert.equal(html[p].body.match(/<h1[\s>]/g)?.length, 1, `${p}: one h1`);
      titles.add(html[p].body.match(/<title>([^<]*)<\/title>/)?.[1]);
    }
    assert.equal(titles.size, PAGES.length, "titles are unique");
  });

  test("the homepage is the NK Digital Works company homepage (3J-AX)", () => {
    const home = html["/"].body;
    assert.ok(home.includes("<title>NK Digitalworks — Building Meaningful Digital Experiences</title>"));
    assert.match(home, /<h1[^>]*>[\s\S]*?Building Meaningful[\s\S]*?Digital Experiences[\s\S]*?for Everyone\.[\s\S]*?<\/h1>/);
    for (const href of ['href="/apps/noorlife"', 'href="/apps/lumitale"', 'href="/apps"', 'href="/about"', 'href="/contact"']) {
      assert.ok(home.includes(href), href);
    }
    // Legacy anchors still land somewhere: #top/#about/#contact exist here.
    for (const id of ['id="top"', 'id="about"', 'id="contact"']) assert.ok(home.includes(id), id);
    // NoorLife's own sections are no longer the homepage.
    for (const text of ["Not another app. A more thoughtful way forward.", "Built quietly. Revealed carefully.", 'id="signal"']) {
      assert.ok(!home.includes(text), `not on the homepage: ${text}`);
    }
    assert.ok(home.includes('href="https://nkdigitalworks.com"'), "canonical stays the apex");
    // Nothing invented: no testimonial, client, award or founding claims.
    for (const claim of ["testimonial", "trusted by", "award", "founded in", "clients"]) {
      assert.ok(!home.toLowerCase().includes(claim), claim);
    }
  });

  test("NoorLife has the correct product name and canonical route", async () => {
    const page = html["/apps/noorlife"].body;
    for (const text of ["NoorLife", "Muslim lifestyle", "offline guide", "locally", "In development"]) assert.ok(page.includes(text), text);
    const old = await fetch(server.base + "/apps/noor-ai", { redirect: "manual" });
    assert.equal(old.status, 308);
    assert.equal(old.headers.get("location"), "/apps/noorlife");
  });

  test("navigation: Home, About, Our Apps, Contact; footer reaches both apps and the policies", () => {
    const home = html["/"].body;
    for (const href of ['href="/about"', 'href="/apps"', 'href="/contact"', 'href="/apps/noorlife"', 'href="/apps/lumitale"', 'href="/privacy"', 'href="/terms"']) {
      assert.ok(home.includes(href), href);
    }
    assert.ok(html["/apps"].body.includes('aria-current="page"'), "active route is marked");
  });

  test("the portfolio contains the three active products and excludes paused ColorWonder", async () => {
    const portfolio = html["/apps"].body;
    for (const slug of ["fitzo", "lumitale", "noorlife"]) assert.ok(portfolio.includes('href="/apps/'+slug+'"'), slug);
    assert.equal((portfolio.match(/<article class="product-card /g) ?? []).length, 3);
    for (const p of ["/", "/apps", "/apps/fitzo", "/apps/lumitale", "/apps/noorlife"]) {
      const main = html[p].body.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
      assert.ok(!/colorwonder/i.test(main), p);
    }
    assert.equal((await fetch(server.base + "/apps/colorwonder")).status, 404);
    const legacy = await fetch(server.base + "/apps/nk-fitcenter", { redirect: "manual" });
    assert.equal(legacy.status, 308);
    assert.equal(legacy.headers.get("location"), "/apps/fitzo");
  });

  test("approved app galleries serve complete screenshots with demo disclosure", async () => {
    for (const [slug, count] of [["fitzo", 2], ["lumitale", 3], ["noorlife", 3]]) {
      const body = html["/apps/" + slug].body;
      assert.ok(body.includes('id="closer-look"'));
      assert.ok(body.includes("Demo data"));
      const images = [...body.matchAll(/href="(\/gallery\/[^"]+)"/g)].map(match => match[1]);
      assert.equal(images.length, count, slug);
      for (const image of images) {
        const response = await fetch(server.base + image);
        assert.equal(response.status, 200, image);
        assert.match(response.headers.get("content-type"), /^image\//);
      }
    }
    assert.ok(html["/apps/lumitale"].body.includes("lumitale-approved-storybook.png"));
  });

  test("the LumiTale page is truthful and never links to unpublished policies", () => {
    const page = html["/apps/lumitale"].body;
    assert.ok(page.includes("A story for every little world"));
    assert.ok(page.includes("not a public download release"));
    assert.ok(page.includes("will be published here before the app is released"));
    assert.ok(!page.includes('href="/lumitale/'), "no links to withheld legal pages");
    // All three LumiTale pages are named, clearly marked as awaiting approval.
    for (const label of ["Privacy Policy", "Terms of Service", "Delete your account"]) {
      assert.ok(page.includes(`>${label}</span> — awaiting owner and legal approval`), label);
    }
    assert.ok(!page.includes("Local draft preview"), "no draft notice in a withheld build");
    // Web deletion is not claimed while the page is unpublished.
    assert.ok(!page.includes("from the app or on the web"));
    assert.ok(page.includes("A web deletion page is being prepared and is not available yet."));
    for (const forbidden of ["play.google.com", "apps.apple.com", "Download on", "Get it on", "subscription"]) {
      assert.ok(!page.toLowerCase().includes(forbidden.toLowerCase()), forbidden);
    }
  });

  test("LumiTale legal routes return 404 while withheld (direct, slash, assets)", async () => {
    for (const p of ["/lumitale/privacy", "/lumitale/terms", "/lumitale/delete-account", "/lumitale/privacy/", "/lumitale/assets/config.js"]) {
      const r = await fetch(server.base + p);
      assert.equal(r.status, 404, p);
    }
  });

  test("ColorWonder privacy is published, app-specific and discoverable", async () => {
    const body = html["/colorwonder/privacy"].body;
    assert.ok(body.includes('href="https://nkdigitalworks.com/colorwonder/privacy"'));
    assert.ok(!body.includes('content="noindex, nofollow"'));
    assert.ok(body.includes("Effective 21 November 2026"));
    assert.ok(!body.includes("Local preview — not published"));
    for (const text of ["90 days", "GoDaddy Microsoft 365", "off by default", "colorwonder@nkdigitalworks.com"]) assert.ok(body.includes(text), text);
    assert.ok(body.includes('href="/apps"'));
    assert.ok(body.includes('href="/privacy"'));
    const xml = await (await fetch(server.base + "/sitemap.xml")).text();
    assert.ok(xml.includes("https://nkdigitalworks.com/colorwonder/privacy</loc>"), "published privacy policy is in the sitemap");
  });

  test("every internal link on every page resolves", async () => {
    const links = new Set();
    for (const p of PAGES) {
      for (const m of html[p].body.matchAll(/href="(\/[^"#?]*)/g)) {
        if (!m[1].startsWith("/_next/")) links.add(m[1]);
      }
    }
    for (const link of links) {
      const r = await fetch(server.base + link);
      assert.equal(r.status, 200, link);
    }
  });

  test("sitemap lists the company pages and no withheld policy", async () => {
    const xml = await (await fetch(`${server.base}/sitemap.xml`)).text();
    for (const p of ["/about", "/apps", "/apps/noorlife", "/apps/lumitale", "/contact"]) {
      assert.ok(xml.includes(`https://nkdigitalworks.com${p}</loc>`), p);
    }
    assert.ok(!xml.includes("/lumitale/"), "no LumiTale policy URLs");
  });

  test("the company website policies stay where they were, unchanged in meaning", () => {
    assert.ok(html["/privacy"].body.includes("Effective 30 July 2026"));
    assert.ok(html["/terms"].body.includes("These terms apply to your use of the NK Digital Works website."));
  });

  test("the company policies stay separate from LumiTale's policies", () => {
    for (const p of ["/privacy", "/terms"]) {
      const main = html[p].body.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
      assert.ok(main.length > 0, `${p}: main`);
      assert.ok(!/lumitale/i.test(main), `${p}: no LumiTale content in the company policy`);
      assert.ok(!html[p].body.includes('<link rel="canonical" href="https://nkdigitalworks.com/lumitale/'), p);
    }
  });

  test("no secret, privileged key or LumiTale draft text in the build output", () => {
    const secretPattern = /sb_secret_[A-Za-z0-9_-]{10,}|sk-ant-[A-Za-z0-9_-]{10,}|"role":"service_role"|-----BEGIN [A-Z ]*PRIVATE KEY-----/;
    const draftPattern = /LEGAL REVIEW REQUIRED|data-legal-review|data-legal-decision|data-draft-banner/;
    const scan = (dir) => {
      for (const name of readdirSync(dir)) {
        const full = path.join(dir, name);
        if (statSync(full).isDirectory()) scan(full);
        else if (/\.(js|html|json|css|txt|map)$/.test(name)) {
          const content = readFileSync(full, "utf8");
          assert.ok(!secretPattern.test(content), full);
          // Server JS legitimately contains the validator's DRAFT_MARKERS regex.
          // Check draft leakage in rendered output and publicly served files.
          const serverCode = full.includes(path.join(".next", "server")) && /\.(js|map)$/.test(name);
          if (!serverCode) assert.ok(!draftPattern.test(content), full);
        }
      }
    };
    for (const dir of [".next/static", ".next/server/app", "public", "vendor"]) scan(path.join(ROOT, dir));
  });

  test("no deployment hook in the repository (a push is the only release path)", () => {
    const pkg = JSON.parse(readFileSync(path.join(ROOT, "package.json"), "utf8"));
    for (const name of Object.keys(pkg.scripts)) assert.ok(!/deploy|vercel|release/i.test(name + pkg.scripts[name]), name);
    assert.ok(!existsSync(path.join(ROOT, ".vercel")), "no local Vercel project link");
  });
});

describe("local draft preview (never on Vercel)", {
  skip: (!built && "run npm run build first") || (!checkout && "no local LumiTale checkout"),
}, () => {
  let server;
  before(async () => {
    assert.equal(gate({ LUMITALE_LEGAL_DRAFTS: "local" }).status, 0);
    server = await startServer();
  });
  after(() => {
    server?.stop();
    // Restore the withheld state.
    gate();
    assert.ok(!existsSync(LEGAL_PUBLIC));
  });

  test("drafts are served byte-identical, with the LumiTale security headers", async () => {
    for (const route of ["privacy", "terms", "delete-account"]) {
      const r = await fetch(`${server.base}/lumitale/${route}`);
      assert.equal(r.status, 200, route);
      const csp = r.headers.get("content-security-policy") ?? "";
      assert.ok(csp.includes("connect-src https://jvvjjoplfyruyzsuxmkd.supabase.co"), route);
      assert.ok(csp.includes("script-src 'self'") && !csp.includes("unsafe"), route);
      assert.equal(r.headers.get("x-content-type-options"), "nosniff");
      const body = Buffer.from(await r.arrayBuffer());
      const source = path.join(checkout, "website", "lumitale", route, "index.html");
      assert.ok(body.equals(normalized(source)), `${route} identical to the LumiTale source`);
      assert.ok(body.toString().includes(`<link rel="canonical" href="https://nkdigitalworks.com/lumitale/${route}">`));
    }
  });

  test("a trailing slash redirects to the canonical URL; assets load", async () => {
    const r = await fetch(`${server.base}/lumitale/terms/`, { redirect: "manual" });
    assert.equal(r.status, 308);
    assert.equal(new URL(r.headers.get("location"), server.base).pathname, "/lumitale/terms");
    for (const asset of ["config.js", "delete-account.js", "lumitale.css", "fonts/Poppins-Regular.ttf"]) {
      assert.equal((await fetch(`${server.base}/lumitale/assets/${asset}`)).status, 200, asset);
    }
  });

  test("the drafts still say DRAFT and the deletion page stays unconfigured", async () => {
    const privacy = await (await fetch(`${server.base}/lumitale/privacy`)).text();
    assert.ok(privacy.includes("DRAFT — NOT PUBLISHED — LEGAL REVIEW REQUIRED."));
    const config = await (await fetch(`${server.base}/lumitale/assets/config.js`)).text();
    assert.ok(config.includes('publishableKey: "<PUBLISHABLE KEY'), "placeholder key: page fails closed");
  });

  test("served drafts are noindex, carry review markers, and the deletion form starts hidden", async () => {
    for (const route of ["privacy", "terms", "delete-account"]) {
      const html = await (await fetch(`${server.base}/lumitale/${route}`)).text();
      assert.ok(html.includes('<meta name="robots" content="noindex">'), route);
      assert.ok(html.includes('data-legal-review="required"') && html.includes('data-legal-decision="required"'), route);
    }
    const deletion = await (await fetch(`${server.base}/lumitale/delete-account`)).text();
    assert.match(deletion, /<form id="signin"[^>]*\bhidden\b/);
  });
});
