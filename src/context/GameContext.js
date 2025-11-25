import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { isValidPlacement } from "../utils/validator";
import { solveBoard } from "../utils/solver";

const GameContext = createContext();
export function useGame() {
  return useContext(GameContext);
}

export function GameProvider({ children }) {
  const [board, setBoard] = useState([]);
  const [initialBoard, setInitialBoard] = useState([]);
  const [selectedCell, setSelectedCell] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const [timer, setTimer] = useState(0);

  // ---------------------------------------------------
  // SAVE TO STORAGE
  // ---------------------------------------------------
  const saveToStorage = useCallback(
    (newBoard, newTimer) => {
      if (newBoard.length === 0) return; // avoid empty writes
      localStorage.setItem(
        "sudoku-game",
        JSON.stringify({
          board: newBoard,
          initialBoard,
          timer: newTimer,
          isComplete,
        })
      );
    },
    [initialBoard, isComplete]
  );

  // ---------------------------------------------------
  // LOAD FROM STORAGE
  // ---------------------------------------------------
  useEffect(() => {
    const saved = localStorage.getItem("sudoku-game");
    if (!saved) return;

    try {
      const data = JSON.parse(saved);
      setBoard(data.board);
      setInitialBoard(data.initialBoard);
      setTimer(data.timer);
      setIsComplete(data.isComplete);
    } catch (e) {
      console.log("Failed to load saved sudoku.");
    }
  }, []);

  // ---------------------------------------------------
  // TIMER EFFECT
  // ---------------------------------------------------
  useEffect(() => {
    if (isComplete || board.length === 0) return;

    const interval = setInterval(() => {
      setTimer((t) => {
        const newTime = t + 1;
        saveToStorage(board, newTime);
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isComplete, board, saveToStorage]);

  // ---------------------------------------------------
  // SELECT CELL
  // ---------------------------------------------------
  const selectCell = useCallback(
    (row, col) => {
      if (!isComplete) setSelectedCell({ row, col });
    },
    [isComplete]
  );

  // ---------------------------------------------------
  // CHANGE CELL
  // ---------------------------------------------------
  const changeCell = useCallback(
    (row, col, value) => {
      if (isComplete) return;
      if (!/^[1-9]?$/.test(value)) return;

      setBoard((prev) => {
        const newBoard = prev.map((r) => r.map((c) => ({ ...c })));
        newBoard[row][col].value = value === "" ? 0 : Number(value);

        validateBoard(newBoard);
        checkIfComplete(newBoard);

        saveToStorage(newBoard, timer);
        return newBoard;
      });
    },
    [isComplete, timer, saveToStorage]
  );

  // ---------------------------------------------------
  // KEYBOARD EVENT
  // ---------------------------------------------------
  useEffect(() => {
    function handleKey(e) {
      if (!selectedCell || isComplete) return;

      const { row, col } = selectedCell;
      const cell = board[row]?.[col];
      if (!cell || cell.readOnly) return;

      if (/^[1-9]$/.test(e.key)) changeCell(row, col, e.key);
      if (e.key === "Backspace" || e.key === "Delete") changeCell(row, col, "");
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedCell, board, isComplete, changeCell]);

  // ---------------------------------------------------
  // RESET
  // ---------------------------------------------------
  const resetBoard = useCallback(() => {
    setBoard(initialBoard.map((r) => r.map((c) => ({ ...c }))));
    setSelectedCell(null);
    setIsComplete(false);
    setTimer(0);
    localStorage.removeItem("sudoku-game");
  }, [initialBoard]);

  // ---------------------------------------------------
  // LOAD NEW PUZZLE
  // ---------------------------------------------------
  const loadNewBoard = useCallback((newBoard) => {
    const copy = newBoard.map((r) => r.map((c) => ({ ...c })));
    setBoard(copy);
    setInitialBoard(copy);
    setSelectedCell(null);
    setIsComplete(false);
    setTimer(0);
    localStorage.removeItem("sudoku-game");
  }, []);

  // ---------------------------------------------------
  // VALIDATE BOARD
  // ---------------------------------------------------
  function validateBoard(newBoard) {
    const size = newBoard.length;

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const cell = newBoard[r][c];

        if (cell.readOnly || cell.value === 0) {
          cell.invalid = false;
        } else {
          cell.invalid = !isValidPlacement(newBoard, r, c, cell.value);
        }
      }
    }
  }

  // ---------------------------------------------------
  // CHECK COMPLETE
  // ---------------------------------------------------
  function checkIfComplete(newBoard) {
    for (let r of newBoard) {
      for (let cell of r) {
        if (cell.value === 0 || cell.invalid) return;
      }
    }
    setIsComplete(true);
    localStorage.removeItem("sudoku-game");
  }

  // ---------------------------------------------------
  // SOLVE PUZZLE
  // ---------------------------------------------------
  function solvePuzzle() {
    const copy = board.map((r) => r.map((c) => ({ ...c })));
    if (solveBoard(copy)) {
      setBoard(copy);
      setIsComplete(true);
      localStorage.removeItem("sudoku-game");
    }
  }

  // ---------------------------------------------------
  // HINT FEATURE
  // ---------------------------------------------------
  function giveHint() {
    const attempt = board.map((r) => r.map((c) => ({ ...c })));
    if (!solveBoard(attempt)) return;

    const size = board.length;

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const current = board[r][c];
        const solved = attempt[r][c];

        if (current.value !== solved.value) {
          changeCell(r, c, solved.value);
          return;
        }
      }
    }
  }

  return (
    <GameContext.Provider
      value={{
        board,
        selectedCell,
        selectCell,
        changeCell,
        resetBoard,
        loadNewBoard,
        isComplete,
        timer,
        solvePuzzle,
        giveHint,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}
