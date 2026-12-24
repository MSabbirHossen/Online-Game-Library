import data from "../data/games.json";

export const games = data.games;
export const checkedOn = new Date(`${data.checkedOn}T12:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

// Each type of game has its own case colour, used everywhere that type appears.
export const CATEGORY_COLORS = {
  "Battle royale": { background: "#c4361f", text: "#ffffff" },
  Shooter: { background: "#4c5a2c", text: "#ffffff" },
  Strategy: { background: "#2457c5", text: "#ffffff" },
  "Role-playing": { background: "#6b3fa0", text: "#ffffff" },
  Party: { background: "#f49abf", text: "#10242b" },
  Sandbox: { background: "#267346", text: "#ffffff" },
  Action: { background: "#ee7f30", text: "#10242b" },
  Racing: { background: "#0d7078", text: "#ffffff" },
  Sports: { background: "#a5dccb", text: "#10242b" },
};

export const categories = Object.keys(CATEGORY_COLORS);

export const caseStyle = (category) => ({
  "--case": CATEGORY_COLORS[category].background,
  "--case-text": CATEGORY_COLORS[category].text,
});

export const getGame = (id) => games.find((game) => game.id === id);

export const byRating = (a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount;

const SORTS = {
  rating: byRating,
  title: (a, b) => a.title.localeCompare(b.title),
  size: (a, b) => a.sizeMB - b.sizeMB,
};

export function findGames({ query = "", category = "", sort = "rating" } = {}) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return games
    .filter((game) => !category || game.category === category)
    .filter((game) => {
      const text = `${game.title} ${game.developer} ${game.category} ${game.description}`.toLowerCase();
      return words.every((word) => text.includes(word));
    })
    .sort(SORTS[sort] ?? SORTS.rating);
}

export const similarGames = (game, limit = 4) =>
  games
    .filter((other) => other.id !== game.id)
    .sort(
      (a, b) =>
        (b.category === game.category) - (a.category === game.category) || byRating(a, b),
    )
    .slice(0, limit);

export const formatSize = (mb) => (mb >= 1000 ? `${(mb / 1000).toFixed(1)} GB` : `${mb} MB`);

export const formatCount = (count) =>
  new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(count);

export const appStoreUrl = (game) => `https://apps.apple.com/app/id${game.appStoreId}`;
export const playStoreUrl = (game) =>
  `https://play.google.com/store/apps/details?id=${game.playId}`;
