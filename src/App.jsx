
import React, { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

function App() {

  const [user, setUser] = useState(() => {

    const token = sessionStorage.getItem("token");

    if (token) {
      try {
        const data = JSON.parse(atob(token));

        if (data.exp > Date.now()) {
          return data.username;
        }

        sessionStorage.removeItem("token");

      } catch {
        sessionStorage.removeItem("token");
      }
    }

    return null;
  });

  // Login function
  const handleLogin = (username) => {
    setUser(username);
  };

  // Logout function
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    setUser(null);
  };

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute isAuthenticated={!!user}>
              <Dashboard
                username={user}
                onLogout={handleLogout}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;
