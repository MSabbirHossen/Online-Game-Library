// Refreshes ratings, sizes and requirements in src/data/games.json from Apple's
// public lookup API. Run with: npm run data:refresh
import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../src/data/games.json", import.meta.url);
const data = JSON.parse(await readFile(file, "utf8"));
const ids = data.games.map((game) => game.appStoreId).join(",");
const response = await fetch(`https://itunes.apple.com/lookup?id=${ids}&country=us`);
if (!response.ok) throw new Error(`App Store lookup failed: ${response.status}`);

const { results } = await response.json();
const byId = new Map(results.map((app) => [app.trackId, app]));
const missing = [];

for (const game of data.games) {
  const app = byId.get(game.appStoreId);
  if (!app) {
    missing.push(game.title);
    continue;
  }
  game.rating = Number(app.averageUserRating.toFixed(1));
  game.ratingCount = app.userRatingCount;
  game.sizeMB = Math.round(Number(app.fileSizeBytes) / 1e6);
  game.minIOS = app.minimumOsVersion;
  game.ageRating = app.contentAdvisoryRating;
  game.free = app.price === 0;
  game.listedYear = Number(app.releaseDate.slice(0, 4));
}

data.checkedOn = new Date().toISOString().slice(0, 10);
await writeFile(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${data.games.length - missing.length} games.`);
if (missing.length) console.warn(`Not on the US App Store any more: ${missing.join(", ")}`);
