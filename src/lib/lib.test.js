import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import pages from "../data/pages.json";
import { authErrorMessage } from "./auth-errors";
import { categories, findGames, games, similarGames } from "./games";
import { isHttpsUrl, isStrongPassword, safePath } from "./validation";

test("every game has a unique id, a known type and complete store data", () => {
  expect(new Set(games.map((game) => game.id)).size).toBe(games.length);
  for (const game of games) {
    expect(categories).toContain(game.category);
    expect(game.rating).toBeGreaterThan(0);
    expect(game.sizeMB).toBeGreaterThan(0);
    expect(game.playId && game.appStoreId).toBeTruthy();
  }
});

test("search and sorting", () => {
  expect(findGames({ query: "  MINE craft " }).map((game) => game.title)).toEqual(["Minecraft"]);
  const sizes = findGames({ sort: "size" }).map((game) => game.sizeMB);
  expect(sizes).toEqual([...sizes].sort((a, b) => a - b));
  expect(findGames({ sort: "bogus" })).toHaveLength(games.length);
});

test("similar games lead with the same type and skip the game itself", () => {
  const game = games.find((item) => item.category === "Racing");
  const similar = similarGames(game);
  expect(similar[0].category).toBe("Racing");
  expect(similar).not.toContain(game);
});

test("redirects stay on this site", () => {
  expect(safePath("/game/1?x=1")).toBe("/game/1?x=1");
  for (const bad of ["//evil.com", "/\\evil.com", "https://evil.com", "javascript:1", null]) {
    expect(safePath(bad)).toBe("/");
  }
});

test("photo links must be https", () => {
  expect(isHttpsUrl("https://example.com/a.png")).toBe(true);
  expect(isHttpsUrl("javascript:alert(1)")).toBe(false);
  expect(isHttpsUrl("http://example.com/a.png")).toBe(false);
});

test("password rules", () => {
  expect(isStrongPassword("Abcdefgh")).toBe(true);
  expect(isStrongPassword("abcdefgh")).toBe(false);
  expect(isStrongPassword("Abc")).toBe(false);
});

test("closing the Google window is not an error, and unknown codes are not leaked", () => {
  expect(authErrorMessage({ code: "auth/popup-closed-by-user" })).toBeNull();
  expect(authErrorMessage({ code: "auth/xyz", message: "raw" })).not.toContain("raw");
});

test("descriptions fit in search results and previews", () => {
  for (const page of Object.values(pages)) expect(page.description.length).toBeLessThan(170);
});

test("every game has all three cover files", () => {
  for (const { id } of games) {
    for (const kind of ["wide", "wide-small", "square"]) {
      expect(existsSync(`public/covers/${id}-${kind}.webp`), `${id}-${kind}`).toBe(true);
    }
  }
});
