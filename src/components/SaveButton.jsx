import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import { useToast } from "../context/toast";
import { useShelf } from "../hooks/useShelf";

export default function SaveButton({ game, compact = false }) {
  const { ids, toggle } = useShelf();
  const toast = useToast();
  const saved = ids.includes(game.id);
  const Icon = saved ? FaBookmark : FaRegBookmark;

  const handleClick = () => {
    const nowSaved = toggle(game.id);
    toast(nowSaved ? `${game.title} is on your shelf` : `${game.title} is off your shelf`);
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={saved}
        aria-label={`Save ${game.title} to my shelf`}
        className="relative z-10 -mt-2 -mr-2 grid size-11 shrink-0 place-items-center text-lg"
      >
        <Icon aria-hidden="true" />
      </button>
    );
  }

  return (
    <button type="button" onClick={handleClick} className="btn btn-outline">
      <Icon aria-hidden="true" /> {saved ? "Remove from my shelf" : "Save to my shelf"}
    </button>
  );
}
