import { caseStyle } from "../lib/games";

/** The publisher's wide key art, with a base in the colour of the game's type. */
export default function GameCover({ game, sizes, priority = false }) {
  const path = `/covers/${game.id}-wide`;
  return (
    <img
      src={`${path}.webp`}
      srcSet={`${path}-small.webp 480w, ${path}.webp 960w`}
      sizes={sizes}
      width="960"
      height="540"
      alt=""
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      style={caseStyle(game.category)}
      className="aspect-video w-full rounded-md border-b-6 border-(--case) bg-(--case) object-cover"
    />
  );
}
