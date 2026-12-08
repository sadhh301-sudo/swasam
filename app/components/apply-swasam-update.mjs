// Run from the project root:  node apply-swasam-update.mjs
// Applies the carousel + admin-removal edits to app/page.tsx and app/data.ts.
// Safe to re-run: it skips work that is already done and stops loudly if an
// anchor cannot be found (nothing is written in that case).

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const pagePath = path.join(root, "app", "page.tsx");
const dataPath = path.join(root, "app", "data.ts");
const adminDir = path.join(root, "app", "admin");

function fail(message) {
  console.error("\nERROR: " + message + "\nNo files were changed.");
  process.exit(1);
}

function read(file) {
  if (!fs.existsSync(file)) fail(`Cannot find ${file}. Run this from the project root.`);
  const raw = fs.readFileSync(file, "utf8");
  const crlf = raw.includes("\r\n");
  return { text: raw.replace(/\r\n/g, "\n"), crlf };
}

function write(file, text, crlf) {
  fs.writeFileSync(file, crlf ? text.replace(/\n/g, "\r\n") : text, "utf8");
}

function replaceOnce(text, regex, replacement, name) {
  const matches = text.match(new RegExp(regex.source, regex.flags.replace("g", "") + "g"));
  if (!matches || matches.length !== 1) {
    fail(`Anchor "${name}" matched ${matches ? matches.length : 0} times (expected 1). app/page.tsx differs from what I was given.`);
  }
  return text.replace(regex, replacement);
}

/* ---------------------------- app/page.tsx ---------------------------- */
const page = read(pagePath);
let p = page.text;

if (p.includes("SwasamMobileCarousel")) {
  console.log("page.tsx: carousel already applied, skipping.");
} else {
  // 1. Import the carousel (keep the existing import style)
  p = replaceOnce(
    p,
    /import \{ SwasamNavbar \} from "\.\/components\/SwasamNavbar";/,
    'import { SwasamMobileCarousel } from "./components/SwasamMobileCarousel";\nimport { SwasamNavbar } from "./components/SwasamNavbar";',
    "navbar import"
  );

  // 2. Features grid
  p = replaceOnce(
    p,
    /<div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">(\s*\{featureCards\.map)/,
    '<div className="mt-12">\n<SwasamMobileCarousel\n label="Platform features"\n desktopClassName="md:grid-cols-2 lg:grid-cols-3 lg:gap-8"\n>$1',
    "features grid open"
  );
  p = replaceOnce(
    p,
    /(\{featureCards\.map[\s\S]*?\n\s*\}\)\}\s*)<\/div>/,
    "$1</SwasamMobileCarousel>\n</div>",
    "features grid close"
  );

  // 3. Reports grid (includes the CTA card)
  p = replaceOnce(
    p,
    /<div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">(\s*\{structuredReports\.map)/,
    '<div className="mt-12">\n<SwasamMobileCarousel\n label="Structured reports"\n desktopClassName="md:grid-cols-2 lg:grid-cols-3 lg:gap-8"\n>$1',
    "reports grid open"
  );
  p = replaceOnce(
    p,
    /(<\/article>\s*)<\/div>(\s*<\/div>\s*<\/section>\s*\{\/\* 4\. OPERATIONAL FLOWS)/,
    "$1</SwasamMobileCarousel>\n</div>$2",
    "reports grid close"
  );

  // 4. Security pillars grid
  p = replaceOnce(
    p,
    /<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">(\s*\{safetyPillars\.map)/,
    '<div className="mt-10">\n<SwasamMobileCarousel\n label="Security and audit safeguards"\n desktopClassName="md:grid-cols-2"\n>$1',
    "security grid open"
  );
  p = replaceOnce(
    p,
    /(\{safetyPillars\.map[\s\S]*?\n\s*\)\)\}\s*)<\/div>/,
    "$1</SwasamMobileCarousel>\n</div>",
    "security grid close"
  );
}

// 5. Remove the footer Admin Console link and the now-unused Link import
if (/href="\/admin"/.test(p)) {
  p = replaceOnce(
    p,
    /\n?[ \t]*<li>\s*<Link\s+href="\/admin"[^>]*>\s*Admin Console\s*<\/Link>\s*<\/li>/,
    "",
    "footer admin link"
  );
}
if (!/<Link[\s>]/.test(p)) {
  p = p.replace(/import Link from "next\/link";\n/, "");
}
if (/\/admin/.test(p)) fail("page.tsx still references /admin after editing.");

/* ----------------------------- app/data.ts ---------------------------- */
const data = read(dataPath);
let d = data.text;
const adminStart = d.indexOf("export interface AdminSangaCircle");
if (adminStart === -1) {
  console.log("data.ts: admin types already removed, skipping.");
} else {
  d = d.slice(0, adminStart).replace(/\s+$/, "") + "\n";
}

/* ------------------------------- write -------------------------------- */
write(pagePath, p, page.crlf);
write(dataPath, d, data.crlf);
if (fs.existsSync(adminDir)) {
  fs.rmSync(adminDir, { recursive: true, force: true });
  console.log("Removed app/admin/");
}
console.log("Updated app/page.tsx and app/data.ts");
console.log("Next: delete .next (Remove-Item -Recurse -Force .next), then run the checks.");
