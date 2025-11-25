import "../styles/page.css";
export default function Login() {
    return (
      <div className="page" style={{ padding: "20px" }}>
        <h1>Login</h1>
  
        <form className="login-form" style={{ maxWidth: "300px", margin: "0 auto" }}>
          <label>Username</label>
          <input type="text" placeholder="Enter username" style={inputStyle} />
  
          <label>Password</label>
          <input type="password" placeholder="Enter password" style={inputStyle} />
  
          <button type="button" style={btnStyle}>
            Login
          </button>
        </form>
      </div>
    );
  }
  
  const inputStyle = {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #aaa"
  };
  
  const btnStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "#222",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer"
  };
  