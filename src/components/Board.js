import "./Board.css";
import Cell from "./Cell";
import { useGame } from "../context/GameContext";

export default function Board() {
  const { board, changeCell, selectCell, selectedCell } = useGame();

  const size = board.length;

  return (
    <div
      className="board"
      style={{ gridTemplateColumns: `repeat(${size}, 40px)` }}
    >
      {board.map((row, rIndex) =>
        row.map((cell, cIndex) => {
          const isSelected =
            selectedCell?.row === rIndex && selectedCell?.col === cIndex;

          return (
            <Cell
              key={`${rIndex}-${cIndex}`}
              row={rIndex}
              col={cIndex}
              value={cell.value}
              readOnly={cell.readOnly}
              isInvalid={cell.invalid}
              isSelected={isSelected}
              onClick={() => selectCell(rIndex, cIndex)}
              onChange={(e) => changeCell(rIndex, cIndex, e.target.value)}
            />
          );
        })
      )}
    </div>
  );
}
