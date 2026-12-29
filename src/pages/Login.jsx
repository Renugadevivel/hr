import { Link, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (username && password) {
      navigate("/dashboard");
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleLogin}>
        <LogIn size={45} />

        <h2>Welcome Back!</h2>
        <p>Login to your HR account</p>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button className="main-btn">Login</button>

        <p>
          Don't have an account?
          <Link to="/register"> Sign Up</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;