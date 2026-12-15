import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(join(root, "index.html"), "utf8");
const script = readFileSync(join(root, "script.js"), "utf8");
const readme = readFileSync(join(root, "README.md"), "utf8");
const manifest = readFileSync(join(root, "site.webmanifest"), "utf8");
const gitignore = readFileSync(join(root, ".gitignore"), "utf8");
const latestSummary = JSON.parse(readFileSync(join(root, "qa-lab", "results", "latest.json"), "utf8"));
const obsoleteStandaloneLabSlug = ["qa", "test", "lab"].join("-");
const obsoletePortfolioLabel = ["Quality", "Engineering", "Portfolio"].join(" ");
const overclaimedPrimaryTools = [
  ["Type", "Script"],
  ["Jen", "kins"],
  ["All", "ure"],
].map((parts) => parts.join(""));

function attributeValue(tag, attribute) {
  const pattern = new RegExp(`\\s${attribute}\\s*=\\s*["']([^"']+)["']`, "i");
  return tag.match(pattern)?.[1];
}

function localPathReference(value) {
  const path = value.split(/[?#]/)[0];

  if (!path) {
    return null;
  }

  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith("//")) {
    return null;
  }

  return path;
}

function localTagReferences(source, tagName, attribute) {
  const tagPattern = new RegExp(`<${tagName}\\b[^>]*>`, "gi");

  return [...source.matchAll(tagPattern)]
    .map((match) => attributeValue(match[0], attribute))
    .map((value) => value && localPathReference(value))
    .filter(Boolean);
}

function hasTagAttribute(source, tagName, attribute, expectedValue) {
  const tagPattern = new RegExp(`<${tagName}\\b[^>]*>`, "gi");

  return [...source.matchAll(tagPattern)]
    .some((match) => attributeValue(match[0], attribute) === expectedValue);
}

function hasRel(tag, expectedRel) {
  return attributeValue(tag, "rel")
    ?.split(/\s+/)
    .some((rel) => rel.toLowerCase() === expectedRel);
}

function localStylesheetReferences(source) {
  const linkPattern = /<link\b[^>]*>/gi;

  return [...source.matchAll(linkPattern)]
    .map((match) => match[0])
    .filter((tag) => hasRel(tag, "stylesheet"))
    .map((tag) => attributeValue(tag, "href"))
    .map((value) => value && localPathReference(value))
    .filter(Boolean);
}

test("portfolio exposes the approved QA sections", () => {
  for (const id of ["home", "about", "automation", "ecosystem", "projects", "experience", "contact"]) {
    assert.ok(hasTagAttribute(html, "section", "id", id), `missing section #${id}`);
  }
});

test("portfolio no longer leads with junior front-end positioning", () => {
  const forbidden = [
    /desenvolvedor Frontend em início de carreira/i,
    /front-end beginner/i,
    /landing pages e sites de vendas/i,
    /web designer/i
  ];

  for (const pattern of forbidden) {
    assert.ok(!pattern.test(html), `old positioning still present in index.html: ${pattern}`);
    assert.ok(!pattern.test(script), `old positioning still present in script.js: ${pattern}`);
  }
});

test("portfolio highlights one Playwright example inside the home", () => {
  assert.ok(html.includes('id="automation-evidence"'));
  assert.ok(html.includes('href="#automation-evidence"'));
  assert.ok(html.includes('tests/e2e/portfolio-language-example.spec.js'));
  assert.ok(existsSync(join(root, "tests", "e2e", "portfolio-language-example.spec.js")));
  assert.ok(!html.includes('id="evidence-stat-total"'));
  assert.ok(!script.includes('fetch("./qa-lab/results/latest.json"'));
  assert.ok(!html.includes(obsoleteStandaloneLabSlug));
  assert.ok(!script.includes(obsoleteStandaloneLabSlug));
});

test("portfolio timeline matches the Portuguese and English CVs", () => {
  for (const period of ["Jan/2025 — Dez/2026", "Dez/2018 — Jan/2025", "Ago/2017 — Nov/2018", "Jun/2016 — Jul/2017", "Set/2014 — Mai/2016"]) {
    assert.ok(html.includes(period), `missing PT period in HTML: ${period}`);
    assert.ok(script.includes(`period: "${period}"`), `missing PT period in JS: ${period}`);
  }

  assert.ok(script.includes('period: "Jan/2025 — Dec/2026"'));
  assert.ok(script.includes('period: "Dec/2018 — Jan/2025"'));
  assert.match(html, /class="exp-company">Autônomo</);
  // The public timeline uses only independent QA labels in both languages.
  assert.match(script, /company: "Autônomo",\s*period: "Jan\/2025 — Dez\/2026"/);
  assert.match(script, /company: "Independent Consultant",\s*period: "Jan\/2025 — Dec\/2026"/);
});

test("portfolio primary stack avoids tools outside the current safe positioning", () => {
  for (const tool of overclaimedPrimaryTools) {
    assert.ok(!html.includes(tool), `index.html still exposes ${tool} in the primary stack`);
    assert.ok(!script.includes(tool), `script.js still exposes ${tool} in the primary stack`);
  }
});

test("public metadata matches the current QA Analyst positioning", () => {
  const forbidden = [
    new RegExp(obsoletePortfolioLabel, "i"),
    /Quality Ops/i,
    /Operational Intelligence/i,
    /Automation Engineering/i,
    new RegExp(obsoleteStandaloneLabSlug, "i"),
    /100\+/,
    /90\+/,
  ];

  for (const pattern of forbidden) {
    assert.ok(!readme.match(pattern), `README still contains outdated positioning: ${pattern}`);
    assert.ok(!manifest.match(pattern), `site.webmanifest still contains outdated positioning: ${pattern}`);
  }

  assert.ok(readme.includes("Analista de QA"), "README does not state the current QA positioning");
  assert.ok(readme.includes("Desenvolvido com apoio de IA"), "README does not state how AI was used");
  assert.ok(manifest.includes("QA Analyst Portfolio"), "site.webmanifest does not state the current portfolio positioning");
  assert.ok(manifest.includes("API Testing"), "site.webmanifest does not mention API Testing");
});

test("local-only workspace artifacts are ignored", () => {
  for (const expected of [".vscode/", "imgs/", ".claude/", ".superpowers/", ".env", "node_modules/", "output/pdf-render-check/"]) {
    assert.ok(gitignore.includes(expected), `.gitignore is missing ${expected}`);
  }
});

test("QA evidence summary carries bilingual coverage lines", () => {
  assert.ok(Array.isArray(latestSummary.coverage["pt-BR"]), "latest.json is missing pt-BR coverage");
  assert.ok(Array.isArray(latestSummary.coverage["en-US"]), "latest.json is missing en-US coverage");
});

test("published CV assets are referenced by the site script", () => {
  for (const expectedPath of [
    "src/cv/DEV_Rapha_CV_PT.pdf",
    "src/cv/DEV_Rapha_CV_EN.pdf",
    "src/cv/DEV_Rapha_CV_PT.html",
    "src/cv/DEV_Rapha_CV_EN.html"
  ]) {
    assert.ok(script.includes(expectedPath), `missing CV reference: ${expectedPath}`);
  }
});

test("all local image and stylesheet references in index.html exist", () => {
  const refs = [
    ...localTagReferences(html, "img", "src"),
    ...localStylesheetReferences(html)
  ];

  for (const ref of refs) {
    const localPath = normalize(join(root, decodeURIComponent(ref)));
    assert.ok(existsSync(localPath), `missing local asset: ${ref}`);
  }
});

test("published CV PDF files exist and are valid PDFs", () => {
  for (const file of [
    "src/cv/DEV_Rapha_CV_PT.pdf",
    "src/cv/DEV_Rapha_CV_EN.pdf"
  ]) {
    const pdfPath = join(root, file);
    assert.ok(existsSync(pdfPath), `missing ${file}`);

    const bytes = readFileSync(pdfPath);
    assert.equal(
      bytes.subarray(0, 5).toString("latin1"),
      "%PDF-",
      `${file} is not a valid PDF`
    );
    assert.ok(bytes.length > 10 * 1024, `${file} looks too small to be a real CV`);
  }
});
