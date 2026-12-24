import { FaSearch } from "react-icons/fa";
import { Link, useNavigate } from "react-router";
import { GameGrid } from "../components/GameCard";
import GameShelf from "../components/GameShelf";
import Newsletter from "../components/Newsletter";
import { usePageMeta } from "../hooks/usePageMeta";
import { byRating, caseStyle, categories, games } from "../lib/games";

const popular = [...games].sort(byRating).slice(0, 8);

export default function Home() {
  usePageMeta();
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("q").trim();
    navigate(query ? `/explore?q=${encodeURIComponent(query)}` : "/explore");
  };

  return (
    <>
      <section className="on-wall bg-wall pt-8 pb-8 text-ink sm:pt-12">
        <div className="wrap">
          <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h1 className="display text-[clamp(1.9rem,9.6vw,2.6rem)] sm:text-[clamp(2.6rem,6.2vw,4.5rem)]">
                Pull a game off the shelf
              </h1>
              <p className="mt-4 max-w-xl text-lg">
                {games.length} mobile games worth knowing. Check the rating, size and what your
                phone needs before you download.
              </p>
            </div>
            <form role="search" onSubmit={handleSearch} className="flex gap-2 lg:pb-1">
              <label htmlFor="home-search" className="sr-only">
                Search games
              </label>
              <input
                id="home-search"
                name="q"
                type="search"
                placeholder="Racing, Minecraft, Supercell"
                className="min-h-11 min-w-0 flex-1 rounded-lg border-2 border-ink bg-white px-3 text-ink placeholder:text-[#4a626b]"
              />
              <button type="submit" className="btn btn-ink">
                <FaSearch aria-hidden="true" /> Search
              </button>
            </form>
          </div>
          <div className="mt-10">
            <GameShelf />
          </div>
        </div>
      </section>

      <section className="wrap mt-16" aria-labelledby="popular">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="popular" className="heading text-3xl">
            Highest rated
          </h2>
          <Link to="/explore" className="link font-semibold">
            See all {games.length} games
          </Link>
        </div>
        <GameGrid games={popular} />
      </section>

      <section className="wrap mt-16" aria-labelledby="types">
        <h2 id="types" className="heading mb-6 text-3xl">
          Browse by type
        </h2>
        <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3">
          {categories.map((category) => {
            const count = games.filter((game) => game.category === category).length;
            return (
              <li key={category}>
                <Link
                  to={`/explore?type=${encodeURIComponent(category)}`}
                  style={caseStyle(category)}
                  className="flex h-full min-h-24 flex-col justify-between gap-2 rounded-sm bg-(--case) p-4 text-(--case-text) hover:underline"
                >
                  <span className="heading text-base sm:text-2xl">{category}</span>
                  <span className="text-sm">{count === 1 ? "1 game" : `${count} games`}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <Newsletter />
    </>
  );
}
