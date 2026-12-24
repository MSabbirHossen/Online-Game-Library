// Writes one HTML file per page so search engines and link previews see the right
// title, and unknown addresses get a real 404 instead of the home page.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const SITE = (process.env.SITE_URL ?? "https://online-game-library.web.app").replace(/\/$/, "");
const dist = new URL("../dist/", import.meta.url);
const readJson = async (path) =>
  JSON.parse(await readFile(new URL(`../src/data/${path}`, import.meta.url), "utf8"));

const template = await readFile(new URL("index.html", dist), "utf8");
const pages = Object.entries(await readJson("pages.json")).map(([path, page]) => ({ path, ...page }));
const { games } = await readJson("games.json");

for (const game of games) {
  pages.push({
    path: `/game/${game.id}`,
    title: `${game.title} | GameHub`,
    description: game.description,
  });
}

const escape = (text) =>
  text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function render({ path, title, description, noindex }) {
  const tags = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="GameHub" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${SITE}/social-preview.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (noindex) tags.push(`<meta name="robots" content="noindex" />`);
  else {
    tags.push(
      `<link rel="canonical" href="${SITE}${path}" />`,
      `<meta property="og:url" content="${SITE}${path}" />`,
    );
  }
  return template
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(
      /<meta name="description"[^>]*>/,
      () => `<meta name="description" content="${escape(description)}" />\n    ${tags.join("\n    ")}`,
    );
}

const save = async (name, html) => {
  const file = new URL(name, dist);
  await mkdir(dirname(file.pathname), { recursive: true });
  await writeFile(file, html);
};

for (const page of pages) {
  await save(page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`, render(page));
}

await save(
  "404.html",
  render({
    path: "/404",
    title: "Page not found | GameHub",
    description: "There is no page at this address.",
    noindex: true,
  }),
);

const urls = pages.filter((page) => !page.noindex).map((page) => `  <url><loc>${SITE}${page.path}</loc></url>`);
await save(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);
await save("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Wrote ${pages.length} pages, 404.html, sitemap.xml and robots.txt`);
