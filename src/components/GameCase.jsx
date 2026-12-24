import { caseStyle } from "../lib/games";
import GameArt from "./GameArt";

/** The front cover of a game. Purely visual: put the real title next to it. */
export default function GameCase({ game, className = "" }) {
  return (
    <div className={`case ${className}`} style={caseStyle(game.category)} aria-hidden="true">
      <div className="case-art">
        <GameArt id={game.id} />
      </div>
      <div className="case-title">{game.title}</div>
    </div>
  );
}
