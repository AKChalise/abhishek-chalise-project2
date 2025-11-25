import "../styles/page.css";
import { useEffect } from "react";
import { useGame } from "../context/GameContext";
import { generateNormal } from "../utils/generator";
import GameLayout from "../components/GameLayout";

export default function GameNormal() {
  const { loadNewBoard } = useGame();

  useEffect(() => {
    loadNewBoard(generateNormal());
  }, [loadNewBoard]);

  return <GameLayout title="Normal Sudoku" />;
}
