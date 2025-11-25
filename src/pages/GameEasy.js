import "../styles/page.css";
import { useEffect } from "react";
import { useGame } from "../context/GameContext";
import { generateEasy } from "../utils/generator";
import GameLayout from "../components/GameLayout";

export default function GameEasy() {
  const { loadNewBoard } = useGame();

  useEffect(() => {
    loadNewBoard(generateEasy());
  }, [loadNewBoard]);

  return <GameLayout title="Easy Sudoku" />;
}
