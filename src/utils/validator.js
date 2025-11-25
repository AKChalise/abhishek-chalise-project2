// Returns true if a value is valid in that row
export function isRowValid(board, row, value) {
    return !board[row].some(cell => cell.value === value);
  }
  
  // Returns true if a value is valid in that column
  export function isColValid(board, col, value) {
    return !board.some(row => row[col].value === value);
  }
  
  // Returns true if value is valid inside the correct subgrid
  export function isSubgridValid(board, row, col, value) {
    const size = board.length;
  
    // For 9x9: box is 3x3
    // For 6x6: box is 2x3 (rows=2, cols=3)
    const boxRows = size === 9 ? 3 : 2;
    const boxCols = size === 9 ? 3 : 3;
  
    const startRow = row - (row % boxRows);
    const startCol = col - (col % boxCols);
  
    for (let r = 0; r < boxRows; r++) {
      for (let c = 0; c < boxCols; c++) {
        if (board[startRow + r][startCol + c].value === value) {
          return false;
        }
      }
    }
  
    return true;
  }
  
  // Returns true if placement is allowed
  export function isValidPlacement(board, row, col, value) {
    if (value === 0) return true;
    return (
      isRowValid(board, row, value) &&
      isColValid(board, col, value) &&
      isSubgridValid(board, row, col, value)
    );
  }
  