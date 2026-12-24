import { useSearchParams } from "react-router";
import { GameGrid } from "../components/GameCard";
import { usePageMeta } from "../hooks/usePageMeta";
import { categories, findGames } from "../lib/games";

export default function Explore() {
  usePageMeta();
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const category = categories.includes(params.get("type")) ? params.get("type") : "";
  const sort = params.get("sort") ?? "rating";
  const results = findGames({ query, category, sort });

  // Filters live in the address so a search can be shared or reloaded.
  const update = (key, value) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );

  return (
    <div className="wrap pt-10">
      <h1 className="display text-4xl sm:text-5xl">All games</h1>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-[2fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <label htmlFor="search" className="font-semibold">
            Search
          </label>
          <input
            id="search"
            type="search"
            className="field mt-1"
            placeholder="Title, maker or type"
            value={query}
            onChange={(event) => update("q", event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="type" className="font-semibold">
            Type
          </label>
          <select
            id="type"
            className="field mt-1"
            value={category}
            onChange={(event) => update("type", event.target.value)}
          >
            <option value="">All types</option>
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sort" className="font-semibold">
            Sort by
          </label>
          <select
            id="sort"
            className="field mt-1"
            value={sort}
            onChange={(event) => update("sort", event.target.value)}
          >
            <option value="rating">Highest rated</option>
            <option value="title">Title, A to Z</option>
            <option value="size">Smallest download</option>
          </select>
        </div>
      </div>

      <p role="status" className="mt-6 mb-6 text-muted">
        {results.length === 1 ? "1 game" : `${results.length} games`}
      </p>

      {results.length > 0 ? (
        <GameGrid games={results} heading="h2" />
      ) : (
        <div className="py-10">
          <h2 className="heading text-2xl">No games match that</h2>
          <p className="mt-2 text-muted">Try a shorter search, or look through every type.</p>
          <button
            type="button"
            className="btn btn-primary mt-5"
            onClick={() => setParams({}, { replace: true })}
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
