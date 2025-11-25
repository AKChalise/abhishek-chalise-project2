import { useGame } from "../context/GameContext";

export default function Timer() {
  const { timer } = useGame();

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  return (
    <div style={{ marginBottom: "15px", fontSize: "20px" }}>
      <strong>Time:</strong> {minutes}:{seconds.toString().padStart(2, "0")}
    </div>
  );
}
