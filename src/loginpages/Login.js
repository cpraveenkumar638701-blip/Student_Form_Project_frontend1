
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL =
    "https://student-form-project-backend1.onrender.com/students";

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const endpoint =
        mode === "login" ? "/login" : "/register";

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password: password
        })
      });

      // Safely read server response
      const contentType = response.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(
          "Invalid server response. Check your backend API URL."
        );
      }

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Something went wrong");
        return;
      }

      if (mode === "login") {
        alert("Login successfully!");

        localStorage.setItem(
          "userEmail",
          data.student.email
        );

        navigate("/Studentform");

      } else {
        alert("Register successfully!");

        setEmail("");
        setPassword("");
        setMode("login");

        setMessage("Registration successful. Please login.");
      }

    } catch (error) {
      console.error("Login error:", error);

      setMessage(
        error.message || "Server connection failed. Check backend."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <h2>
        {mode === "login" ? "Login" : "Register"}
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading
            ? "Please wait..."
            : mode === "login"
            ? "Login"
            : "Register"}
        </button>

      </form>

      {message && (
        <p className="error-message">
          {message}
        </p>
      )}

      <p>
        {mode === "login"
          ? "Don't have an account?"
          : "Already have an account?"}

        <button
          type="button"
          onClick={() => {
            setMode(
              mode === "login" ? "register" : "login"
            );
            setMessage("");
          }}
        >
          {mode === "login" ? "Register" : "Login"}
        </button>
      </p>

    </div>
  );
}

export default Login;

