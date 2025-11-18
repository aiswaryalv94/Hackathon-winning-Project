import { useState } from "react";
import back from "./assets/VR-background-edited.jpg";
import logo from "./assets/logo.png";

import { Link } from "react-router-dom";
function UserLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login attempt:", { email, password });
    alert("Login Submitted ✅");
  };

  return (
    <div
      className="login-container fluid d-flex justify-content-center align-items-center min-vh-100"
      style={{
        backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.8), rgba(147, 51, 234, 0.8)), url(${back})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="login-box container w-75 p-5 ">
        <div>
          <img src={logo} width="100px" />
        </div>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Sign In
          </button>
        </form>
        <p className="signup-text">
          Don’t have an account?
          <Link to="/register">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default UserLogin;
