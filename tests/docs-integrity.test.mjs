import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(root, "docs");

const expectedPages = [
  "index.md",
  "guide/getting-started.md",
  "guide/platforms.md",
  "guide/display-and-engine.md",
  "guide/mobile-and-duo.md",
  "network/connections.md",
  "network/self-hosted-relay.md",
  "network/community-relays.md",
  "developer/cli.md",
  "developer/mcp.md",
  "developer/sdk-and-plugins.md",
  "security/security-and-privacy.md",
  "security/open-source.md",
  "security/faq.md",
];

test("bilingual documentation maintains 1:1 ZH and EN page parity", () => {
  for (const rel of expectedPages) {
    const zhPath = path.join(docsDir, rel);
    const enPath = path.join(docsDir, "en", rel);
    assert.ok(fs.existsSync(zhPath), `Missing ZH page: ${rel}`);
    assert.ok(fs.existsSync(enPath), `Missing EN page: en/${rel}`);
    assert.ok(fs.readFileSync(zhPath, "utf8").trim().length > 100, `Empty ZH page: ${rel}`);
    assert.ok(fs.readFileSync(enPath, "utf8").trim().length > 100, `Empty EN page: en/${rel}`);
  }
});

test("every internal link in VitePress config resolves to a markdown page", () => {
  const cfg = fs.readFileSync(path.join(docsDir, ".vitepress/config.mts"), "utf8");
  const links = [...cfg.matchAll(/link:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(links.length >= 30, `Expected at least 30 config links, got ${links.length}`);
  for (const link of links) {
    if (/^https?:\/\//.test(link)) continue;
    const clean = link.replace(/^\/+|\/+$/g, "");
    const candidate = clean === "" ? path.join(docsDir, "index.md") : path.join(docsDir, `${clean}.md`);
    const indexCandidate = path.join(docsDir, clean, "index.md");
    assert.ok(
      fs.existsSync(candidate) || fs.existsSync(indexCandidate),
      `Broken internal link in config.mts: ${link}`,
    );
  }
});

test("GitHub Pages workflow is configured with actions/deploy-pages and DOCS_BASE", () => {
  const wf = fs.readFileSync(path.join(root, ".github/workflows/deploy-docs.yml"), "utf8");
  assert.match(wf, /actions\/configure-pages@v5/);
  assert.match(wf, /actions\/upload-pages-artifact@v3/);
  assert.match(wf, /actions\/deploy-pages@v4/);
  assert.match(wf, /DOCS_BASE:\s*\$\{\{\s*steps\.pages\.outputs\.base_path\s*\}\}/);
  assert.match(wf, /docs\/\.vitepress\/dist/);
});

test("documentation contains zero forbidden terms or legacy branding", () => {
  // Keep the prohibited strings out of the public source while testing their exact spellings.
  const forbidden = /\u0076\u006f\u0072\u0069\u006c\u0069\u006e\u006b|\u95ed\u6e90|\u5206\u4eab\u8fdc\u7a0b|\u8de8\u8d26\u53f7\u8fdc\u7a0b\u534f\u52a9/i;
  const walk = (dir) => {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === ".vitepress" || entry.name === "node_modules") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walk(full));
      else if (entry.name.endsWith(".md")) out.push(full);
    }
    return out;
  };
  for (const file of walk(docsDir)) {
    const content = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(content, forbidden, `Forbidden term found in ${path.relative(root, file)}`);
  }
});
