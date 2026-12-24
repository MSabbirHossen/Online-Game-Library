import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { byRating, caseStyle, formatCount, games } from "../lib/games";
import GameCase from "./GameCase";

const HEIGHTS = [92, 84, 96, 88, 80, 94, 86, 90];
const topRated = [...games].sort(byRating)[0];

/** Scrolls the shelf sideways, never the page, until the whole case is showing. */
function reveal(item, behavior) {
  const shelf = item.parentElement;
  const peek = 28;
  const start = item.offsetLeft - shelf.offsetLeft;
  const end = start + item.offsetWidth;
  if (start < shelf.scrollLeft) shelf.scrollTo({ left: start - peek, behavior });
  else if (end > shelf.scrollLeft + shelf.clientWidth) {
    shelf.scrollTo({ left: end - shelf.clientWidth + peek, behavior });
  }
}

/** Every game as a spine on a shelf. Pointing, tabbing or tapping pulls one out. */
export default function GameShelf() {
  const [openId, setOpenId] = useState(topRated.id);
  const openAtPress = useRef(null);
  const openedByMouse = useRef(false);
  const shelfRef = useRef(null);
  const open = games.find((game) => game.id === openId);

  useEffect(() => {
    const item = shelfRef.current.querySelector('[data-open="true"]');
    if (item.offsetWidth) reveal(item, "instant");
  }, []);

  return (
    <div>
      <ul ref={shelfRef} className="shelf" aria-label="All games">
        {games.map((game, index) => {
          const isOpen = game.id === openId;
          return (
            <li
              key={game.id}
              className="shelf-item"
              data-open={isOpen}
              style={{ ...caseStyle(game.category), "--h": `${HEIGHTS[index % HEIGHTS.length]}%` }}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                openedByMouse.current = true;
                setOpenId(game.id);
              }}
              onTransitionEnd={(event) => {
                // Moving the shelf under a mouse would open the next case along.
                if (isOpen && event.target === event.currentTarget && !openedByMouse.current) {
                  reveal(event.currentTarget, "smooth");
                }
              }}
            >
              <Link
                to={`/game/${game.id}`}
                aria-label={`${game.title}, ${game.category}`}
                onPointerDown={(event) => {
                  openedByMouse.current = event.pointerType === "mouse";
                  openAtPress.current = event.pointerType === "touch" ? openId : null;
                }}
                onFocus={() => setOpenId(game.id)}
                onKeyUp={() => (openedByMouse.current = false)}
                onClick={(event) => {
                  // On touch the first tap pulls the case out, the second opens it.
                  if (openAtPress.current && openAtPress.current !== game.id) {
                    event.preventDefault();
                    setOpenId(game.id);
                  }
                  openAtPress.current = null;
                }}
              >
                {isOpen ? (
                  <GameCase game={game} />
                ) : (
                  <span className="spine">
                    <span>{game.title}</span>
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="plank" />
      <p className="mt-3 min-h-14 text-ink sm:min-h-7">
        <strong>{open.title}</strong> by {open.developer}. Rated {open.rating} out of 5 from{" "}
        {formatCount(open.ratingCount)} App Store ratings.{" "}
        <Link to={`/game/${open.id}`} className="font-semibold underline underline-offset-4">
          See details
        </Link>
      </p>
    </div>
  );
}
