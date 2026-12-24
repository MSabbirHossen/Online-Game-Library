import { FaStar } from "react-icons/fa";
import { Link } from "react-router";
import { formatSize } from "../lib/games";
import GameCover from "./GameCover";
import SaveButton from "./SaveButton";

export default function GameCard({ game, heading: Heading = "h3" }) {
  return (
    <article className="relative">
      <GameCover
        game={game}
        sizes="(min-width: 1216px) 282px, (min-width: 1024px) 23vw, (min-width: 640px) 31vw, 46vw"
      />
      <div className="mt-3 flex items-start justify-between gap-1">
        <div className="min-w-0">
          <Heading className="leading-snug font-bold">
            <Link to={`/game/${game.id}`} className="after:absolute after:inset-0 hover:underline">
              {game.title}
            </Link>
          </Heading>
          <p className="text-sm text-muted">{game.category}</p>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm">
            <span className="flex items-center gap-1 font-semibold">
              <FaStar aria-hidden="true" />
              <span className="sr-only">Rated</span> {game.rating}
            </span>
            <span className="text-muted">{formatSize(game.sizeMB)}</span>
          </p>
        </div>
        <SaveButton game={game} compact />
      </div>
    </article>
  );
}

export function GameGrid({ games, heading }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {games.map((game) => (
        <li key={game.id}>
          <GameCard game={game} heading={heading} />
        </li>
      ))}
    </ul>
  );
}
