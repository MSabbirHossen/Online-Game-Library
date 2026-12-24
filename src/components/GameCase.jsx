import { caseStyle } from "../lib/games";

/** The boxed game that slides out of the shelf. Purely visual: name the link around it. */
export default function GameCase({ game }) {
  return (
    <div className="case" style={caseStyle(game.category)} aria-hidden="true">
      <img src={`/covers/${game.id}-square.webp`} alt="" width="480" height="480" draggable="false" />
      <div className="case-title">{game.title}</div>
    </div>
  );
}
