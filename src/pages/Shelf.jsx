import { Link } from "react-router";
import { GameGrid } from "../components/GameCard";
import { usePageMeta } from "../hooks/usePageMeta";
import { useShelf } from "../hooks/useShelf";
import { getGame } from "../lib/games";

export default function Shelf() {
  usePageMeta();
  const { ids } = useShelf();

  return (
    <div className="wrap pt-10">
      <h1 className="display text-4xl sm:text-5xl">My shelf</h1>
      {ids.length > 0 ? (
        <>
          <p className="mt-3 mb-8 text-muted">
            Saved in this browser. Clearing its site data empties your shelf.
          </p>
          <GameGrid games={ids.map(getGame)} heading="h2" />
        </>
      ) : (
        <>
          <p className="mt-3 max-w-prose text-muted">
            Nothing here yet. Use the bookmark beside any game to keep it for later. No account
            needed.
          </p>
          <Link to="/explore" className="btn btn-primary mt-6">
            Browse all games
          </Link>
        </>
      )}
    </div>
  );
}
