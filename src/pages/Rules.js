import "../styles/page.css";
export default function Rules() {
    return (
      <div className="page" style={{ padding: "20px" }}>
        <h1>Sudoku Rules</h1>
  
        <p>
          Sudoku is a logic-based puzzle where the goal is to fill the grid so
          that each row, column, and subgrid contains all numbers exactly once.
        </p>
  
        <h2>Game Rules</h2>
        <ul>
          <li>Each row must contain each number exactly once.</li>
          <li>Each column must contain each number exactly once.</li>
          <li>
            Each subgrid (2×3 for 6×6, 3×3 for 9×9) must contain each number once.
          </li>
          <li>Starting cells cannot be edited.</li>
          <li>Incorrect values will highlight red.</li>
        </ul>
  
        <h2>Credits</h2>
        <p>
          Made by <strong>Abhishek Chalise</strong>
          <br />
          GitHub: <a href="https://github.com/">github.com/placeholder</a>
          <br />
          Email:chalise.a@northeastern.edu
        </p>
      </div>
    );
  }
  