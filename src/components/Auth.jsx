// src/components/Auth.jsx
import React, { useState } from "react";
import { getUsers, saveUser } from "../utils/storage";

export default function Auth({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(true);

  const handleRegister = () => {
    const users = getUsers();
    if (users.some(u => u.username === username)) {
      alert("User already exists!");
      return;
    }
    saveUser({ username, password, isAdmin: false });
    alert("Registered successfully! Now login.");
    setIsRegister(false);
  };

  const handleLogin = () => {
    const users = getUsers();
    const foundUser = users.find(
      u => u.username === username && u.password === password
    );
    if (foundUser) {
      onLogin(foundUser);
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="p-6 bg-white shadow-md rounded max-w-sm mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">{isRegister ? "Register" : "Login"}</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-full border px-3 py-2 mb-3 rounded"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border px-3 py-2 mb-3 rounded"
      />

      {isRegister ? (
        <button
          onClick={handleRegister}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Register
        </button>
      ) : (
        <button
          onClick={handleLogin}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Login
        </button>
      )}

      <p
        className="mt-3 text-sm text-center text-blue-500 cursor-pointer"
        onClick={() => setIsRegister(!isRegister)}
      >
        {isRegister ? "Already have an account? Login" : "New user? Register"}
      </p>
    </div>
  );
}
