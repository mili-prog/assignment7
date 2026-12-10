
import React from "react";

function Dashboard({ username, onLogout }) {

  return (
    <div className="dashboard">

      <h1>Welcome to Dashboard!</h1>

      <h2>Hello, {username}</h2>

      <p>You are successfully logged in.</p>

      <p>Authentication Successful!</p>

      <button onClick={onLogout}>
        Logout
      </button>

    </div>
  );
}

export default Dashboard;
