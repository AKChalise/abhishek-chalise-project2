import { useGame } from "../context/GameContext";
import { useLocation } from "react-router-dom";
import { generateEasy, generateNormal } from "../utils/generator";

export default function GameControls() {
  const { resetBoard, loadNewBoard, solvePuzzle, giveHint } = useGame();
  const location = useLocation();

  function handleNewGame() {
    if (location.pathname.includes("easy")) {
      loadNewBoard(generateEasy());
    } else {
      loadNewBoard(generateNormal());
    }
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <button onClick={handleNewGame} style={btn}>New Game</button>
      <button onClick={resetBoard} style={btn}>Reset</button>

      <button
        onClick={giveHint}
        style={{ ...btn, background: "#c7e7ff", fontWeight: "bold" }}
      >
        Hint
      </button>

      <button
        onClick={solvePuzzle}
        style={{ ...btn, background: "#ffd35a", fontWeight: "bold" }}
      >
        Solve Puzzle
      </button>
    </div>
  );
}

const btn = {
  padding: "10px 20px",
  margin: "10px",
  fontSize: "16px",
  cursor: "pointer",
};
