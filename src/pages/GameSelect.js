import "../styles/page.css";
import { Link } from "react-router-dom";
import "./GameSelect.css";

export default function GameSelect() {
  return (
    <div className="select-page">
      <h1>Select a Game Mode</h1>

      <div className="game-card">
        <h3>Easy Mode</h3>
        <p>6×6 Sudoku — great for beginners!</p>
        <Link className="button" to="/games/easy">Play Easy Sudoku</Link>
      </div>

      <div className="game-card">
        <h3>Normal Mode</h3>
        <p>9×9 Sudoku — classic full puzzle.</p>
        <Link className="button" to="/games/normal">Play Normal Sudoku</Link>
      </div>
    </div>
  );
}
