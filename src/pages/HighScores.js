import "../styles/page.css";
export default function HighScores() {
    const scores = [
      { user: "PlayerA", solved: 12 },
      { user: "PlayerB", solved: 8 },
      { user: "PlayerC", solved: 5 },
      { user: "Abhishek", solved: 20 }
    ];
  
    return (
      <div className="page" style={{ padding: "20px" }}>
        <h1>High Scores</h1>
  
        <table style={{ margin: "20px auto", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={thStyle}>Username</th>
              <th style={thStyle}>Sudokus Solved</th>
            </tr>
          </thead>
  
          <tbody>
            {scores.map((row, index) => (
              <tr key={index}>
                <td style={tdStyle}>{row.user}</td>
                <td style={tdStyle}>{row.solved}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  
  const thStyle = {
    padding: "10px",
    borderBottom: "2px solid #444"
  };
  
  const tdStyle = {
    padding: "10px",
    borderBottom: "1px solid #ccc",
    textAlign: "center"
  };
  