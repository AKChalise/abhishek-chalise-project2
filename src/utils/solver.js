// src/utils/solver.js

// Check if a number can be placed
function canPlace(board, row, col, num) {
    const size = board.length;
    const boxRows = size === 9 ? 3 : 2;
    const boxCols = size === 9 ? 3 : 3;
  
    // Row
    for (let c = 0; c < size; c++) {
      if (board[row][c].value === num) return false;
    }
  
    // Column
    for (let r = 0; r < size; r++) {
      if (board[r][col].value === num) return false;
    }
  
    // Subgrid
    const startRow = row - (row % boxRows);
    const startCol = col - (col % boxCols);
  
    for (let r = 0; r < boxRows; r++) {
      for (let c = 0; c < boxCols; c++) {
        if (board[startRow + r][startCol + c].value === num) return false;
      }
    }
  
    return true;
  }
  
  // Backtracking solver
  export function solveBoard(board) {
    const size = board.length;
  
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        if (board[row][col].value === 0) {
  
          for (let num = 1; num <= size; num++) {
            if (canPlace(board, row, col, num)) {
              board[row][col].value = num;
  
              if (solveBoard(board)) return true;
            }
          }
  
          board[row][col].value = 0;
          return false;
        }
      }
    }
  
    return true; // solved
  }
  