import { useGame } from "../context/GameContext";

export default function Congrats() {
  const { isComplete } = useGame();

  if (!isComplete) return null;

  return (
    <div style={{
      marginTop: "20px",
      padding: "15px",
      backgroundColor: "#d4ffd4",
      border: "2px solid green",
      fontSize: "20px"
    }}>
       Congratulations! You solved the puzzle! 
    </div>
  );
}
