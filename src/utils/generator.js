//-----------------------------------------------------------
// Utility: shuffle array (for randomness)
//-----------------------------------------------------------
function shuffle(arr) {
    return arr
      .map(x => ({ x, r: Math.random() }))
      .sort((a, b) => a.r - b.r)
      .map(obj => obj.x);
  }
  
  //-----------------------------------------------------------
  // Check if a number can be placed
  //-----------------------------------------------------------
  function canPlace(board, row, col, num, size, boxHeight, boxWidth) {
    for (let i = 0; i < size; i++) {
      if (board[row][i] === num) return false;
      if (board[i][col] === num) return false;
    }
  
    const startRow = row - (row % boxHeight);
    const startCol = col - (col % boxWidth);
  
    for (let r = 0; r < boxHeight; r++) {
      for (let c = 0; c < boxWidth; c++) {
        if (board[startRow + r][startCol + c] === num) return false;
      }
    }
  
    return true;
  }
  
  //-----------------------------------------------------------
  // Backtracking sudoku solver
  //-----------------------------------------------------------
  function fillBoard(board, size, boxHeight, boxWidth) {
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        if (board[row][col] === 0) {
          const numbers = shuffle([...Array(size).keys()].map(i => i + 1));
  
          for (const num of numbers) {
            if (canPlace(board, row, col, num, size, boxHeight, boxWidth)) {
              board[row][col] = num;
              if (fillBoard(board, size, boxHeight, boxWidth)) return true;
            }
          }
  
          board[row][col] = 0;
          return false;
        }
      }
    }
    return true;
  }
  
  //-----------------------------------------------------------
  // Turn full valid board → puzzle by removing random cells
  //-----------------------------------------------------------
  function removeCells(board, count) {
    const size = board.length;
    let removed = 0;
  
    while (removed < count) {
      const r = Math.floor(Math.random() * size);
      const c = Math.floor(Math.random() * size);
  
      if (board[r][c] !== 0) {
        board[r][c] = 0;
        removed++;
      }
    }
  }
  
  //-----------------------------------------------------------
  // Convert numeric board to your object format
  //-----------------------------------------------------------
  function convertToCellObjects(board) {
    return board.map(row =>
      row.map(value => ({
        value,
        readOnly: value !== 0,
        invalid: false,
      }))
    );
  }
  
  //-----------------------------------------------------------
  // PUBLIC: generate 6×6 easy sudoku
  //-----------------------------------------------------------
  export function generateEasy() {
    const size = 6;
    const boxH = 2;
    const boxW = 3;
  
    let board = Array.from({ length: size }, () => Array(size).fill(0));
  
    fillBoard(board, size, boxH, boxW);
  
    // remove half of the cells (18 removed → 18 remain)
    removeCells(board, 18);
  
    return convertToCellObjects(board);
  }
  
  //-----------------------------------------------------------
  // PUBLIC: generate 9×9 normal sudoku
  //-----------------------------------------------------------
  export function generateNormal() {
    const size = 9;
    const boxH = 3;
    const boxW = 3;
  
    let board = Array.from({ length: size }, () => Array(size).fill(0));
  
    fillBoard(board, size, boxH, boxW);
  
    // Requirement: Normal mode must keep **28–30 filled cells**
    // 81 total cells → remove 51–53
    const keepCount = Math.floor(Math.random() * 3) + 28; // 28–30 kept
    const removeCount = 81 - keepCount; // 
  
    removeCells(board, removeCount);
  
    return convertToCellObjects(board);
  }
  