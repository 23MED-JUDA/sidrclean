#!/usr/bin/env node
/* ==========================================================================
   SIDRCLEAN - build.js

   The header (announcement bar + navigation) and the footer (columns,
   back-to-top, floating WhatsApp button) are written once in partials/ and
   copied into every page between two marker comments:

       <!-- site-chrome:header:start --> ... <!-- site-chrome:header:end -->
       <!-- site-chrome:footer:start --> ... <!-- site-chrome:footer:end -->

   The pages themselves keep the assembled HTML, so the site still works as
   plain static files on Vercel with no server and no runtime JavaScript.
   Keep the marker strings out of the partials' own comments: build.js looks
   for the last end marker, so a stray copy inside a comment would be picked
   up as the end of the block.

   Usage:
     node build.js            rewrite every page from the partials
     node build.js --check    exit 1 if any page is out of date (run before push)

   What to edit where:
     navigation, announcement bar, footer  ->  partials/site-header.html, partials/site-footer.html
     page content                          ->  the page file itself, outside the markers
   ========================================================================== */

const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const CHECK_ONLY = process.argv.includes("--check");

const BLOCKS = [
  { name: "header", partial: path.join(ROOT, "partials", "site-header.html") },
  { name: "footer", partial: path.join(ROOT, "partials", "site-footer.html") },
];

const marker = (name, edge) => `<!-- site-chrome:${name}:${edge} -->`;

function main() {
  const pages = fs
    .readdirSync(ROOT)
    .filter((file) => file.endsWith(".html"))
    .sort();
  const partials = BLOCKS.map((block) => ({
    ...block,
    start: marker(block.name, "start"),
    end: marker(block.name, "end"),
    body: fs.readFileSync(block.partial, "utf8").replace(/\s+$/, ""),
  }));

  const problems = [];
  const stale = [];

  for (const page of pages) {
    const file = path.join(ROOT, page);
    const original = fs.readFileSync(file, "utf8");
    let html = original;

    for (const partial of partials) {
      const startAt = html.indexOf(partial.start);
      const endAt = html.lastIndexOf(partial.end);
      if (startAt === -1 || endAt === -1 || endAt < startAt) {
        problems.push(`${page}: ${partial.name} markers missing`);
        continue;
      }
      html =
        html.slice(0, startAt + partial.start.length) +
        "\n" +
        partial.body +
        "\n" +
        html.slice(endAt);
    }

    if (html !== original) {
      stale.push(page);
      if (!CHECK_ONLY) fs.writeFileSync(file, html);
    }
  }

  if (problems.length) {
    console.error("Build failed:\n  " + problems.join("\n  "));
    process.exit(1);
  }
  if (CHECK_ONLY) {
    if (stale.length) {
      console.error(
        "Out of date (run: node build.js):\n  " + stale.join("\n  "),
      );
      process.exit(1);
    }
    console.log(`OK - ${pages.length} pages already match partials/`);
    return;
  }
  console.log(
    stale.length
      ? `Updated ${stale.length} of ${pages.length} pages from partials/`
      : `No changes - ${pages.length} pages already match partials/`,
  );
}

main();
