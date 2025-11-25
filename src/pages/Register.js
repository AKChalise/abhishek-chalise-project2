import "../styles/page.css";
export default function Register() {
    return (
      <div className="page" style={{ padding: "20px" }}>
        <h1>Register</h1>
  
        <form className="register-form" style={{ maxWidth: "300px", margin: "0 auto" }}>
          <label>Username</label>
          <input type="text" placeholder="Choose a username" style={inputStyle} />
  
          <label>Password</label>
          <input type="password" placeholder="Enter password" style={inputStyle} />
  
          <label>Verify Password</label>
          <input type="password" placeholder="Re-enter password" style={inputStyle} />
  
          <button type="button" style={btnStyle}>
            Register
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
    background: "#444",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer"
  };
  