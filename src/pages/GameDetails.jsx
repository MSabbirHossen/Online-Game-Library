import { FaApple, FaGooglePlay } from "react-icons/fa";
import { Link, useParams } from "react-router";
import { GameGrid } from "../components/GameCard";
import GameCover from "../components/GameCover";
import SaveButton from "../components/SaveButton";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  appStoreUrl,
  checkedOn,
  formatCount,
  formatSize,
  getGame,
  playStoreUrl,
  similarGames,
} from "../lib/games";
import NotFound from "./NotFound";

export default function GameDetails() {
  const game = getGame(useParams().id);
  return game ? <Details game={game} /> : <NotFound />;
}

function Details({ game }) {
  usePageMeta({ title: `${game.title} | GameHub`, description: game.description });

  const facts = [
    ["Rating", `${game.rating} out of 5, from ${formatCount(game.ratingCount)} ratings`],
    ["Price", game.free ? "Free, may offer in-app purchases" : "Paid"],
    ["Download size", `${formatSize(game.sizeMB)} on iPhone`],
    ["iPhone needs", `iOS ${game.minIOS} or later`],
    ["Age rating", game.ageRating],
    ["On the App Store since", game.listedYear],
  ];
  const storeLink = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <div className="wrap pt-8">
      <Link to="/explore" className="link inline-flex min-h-11 items-center">
        All games
      </Link>

      <article className="mt-3 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <GameCover game={game} sizes="(min-width: 1024px) 564px, 94vw" priority />
          <p className="mt-2 text-sm text-muted">Official artwork, owned by its publisher.</p>
        </div>
        <div>
          <h1 className="display text-4xl sm:text-5xl">{game.title}</h1>
          <p className="mt-3 text-muted">
            <Link className="link" to={`/explore?type=${encodeURIComponent(game.category)}`}>
              {game.category}
            </Link>{" "}
            game by {game.developer}
          </p>
          <p className="mt-5 max-w-prose text-lg">{game.description}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a className="btn btn-primary" href={appStoreUrl(game)} {...storeLink}>
              <FaApple aria-hidden="true" /> Get it on the App Store
            </a>
            <a className="btn btn-primary" href={playStoreUrl(game)} {...storeLink}>
              <FaGooglePlay aria-hidden="true" /> Get it on Google Play
            </a>
            <SaveButton game={game} />
          </div>
          {game.website && (
            <p className="mt-4">
              <a className="link" href={game.website} {...storeLink}>
                Official website
              </a>
            </p>
          )}

          <dl className="mt-9 border-t border-line">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="grid gap-x-4 border-b border-line py-3 sm:grid-cols-[12rem_1fr]"
              >
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-muted">
            From the US App Store, checked on {checkedOn}. Google Play lists its own rating, size
            and Android version.
          </p>
        </div>
      </article>

      <section className="mt-16" aria-labelledby="similar">
        <h2 id="similar" className="heading mb-6 text-2xl">
          You might also like
        </h2>
        <GameGrid games={similarGames(game)} />
      </section>
    </div>
  );
}
