
import React, { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState(
    localStorage.getItem("rememberedUser") || ""
  );

  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  // Password strength
  const getPasswordStrength = () => {
    if (!password) return "";

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return "Weak";
    if (score <= 4) return "Medium";
    return "Strong";
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim()) {
      setError("Username is required!");
      return;
    }

    if (!password) {
      setError("Password is required!");
      return;
    }

    // Demo credentials
    if (username === "admin" && password === "Admin@123") {

      const token = btoa(
        JSON.stringify({
          username: username,
          exp: Date.now() + 3600000
        })
      );

      sessionStorage.setItem("token", token);

      if (remember) {
        localStorage.setItem("rememberedUser", username);
      } else {
        localStorage.removeItem("rememberedUser");
      }

      onLogin(username);

    } else {
      setError("Invalid username or password!");
    }
  };

  const strength = getPasswordStrength();

  return (
    <div className="login-container">

      <h2>Authentication System</h2>

      <form onSubmit={handleLogin}>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {password && (
          <p>
            Password Strength: <strong>{strength}</strong>
          </p>
        )}

        <label className="remember">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Remember Me
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>

      </form>

    </div>
  );
}

export default Login;
