// src/components/GameLayout.js
import Board from "./Board";
import GameControls from "./GameControls";
import Timer from "./Timer";
import Congrats from "./Congrats";
import "./GameLayout.css";

export default function GameLayout({ title }) {
  return (
    <div className="game-layout">
      <h2>{title}</h2>

      <Timer />

      <Board />

      <GameControls />

      <Congrats />
    </div>
  );
}
