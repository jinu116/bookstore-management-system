import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api.js";
import bookImage from "../book.jpg";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please fill all fields!");
      return;
    }

    try {
      const res = await api.loginUser(username, password);
      console.log(res);

      if (res.status === 200) {
        localStorage.setItem("token", "dummy-token");
        navigate("/dashboard", { replace: true });
      }


    } catch (err) {
      // Backend should return 400/4xx with message
      if (err.response?.data) {
        setError(err.response.data); // show backend message
      } else {
        setError("Login failed. Please try again.");
      }
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={{ color: "#0b3d91" }}>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button type="submit" style={styles.loginBtn}>
          Login
        </button>
        <p style={{ textAlign: "center", marginTop: "15px" }}>
        Don't have an account?{" "}
        <span
          style={{ color: "#0d47a1", cursor: "pointer", fontWeight: "bold" }}
          onClick={() => navigate("/signup")}
        >
          Sign Up
        </span>
      </p>
      </form>
    

    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', sans-serif",
    position: "relative",
    background: `url(${bookImage}) center/cover no-repeat`,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.3)", // subtle dark overlay
    zIndex: 0,
  },
  form: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    padding: "30px",
    background: "rgba(255,255,255,0.95)",
    borderRadius: "12px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.15)",
    width: "300px",
  },
  input: {
    padding: "12px",
    borderRadius: "25px",
    border: "1px solid #ccc",
    outline: "none",
    transition: "0.2s",
  },
  loginBtn: {
    padding: "12px",
    borderRadius: "25px",
    border: "none",
    background: "linear-gradient(135deg, #a3d5ff, #7ec0ee)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },
  error: {
    color: "red",
    fontSize: "14px",
    textAlign: "center",
  },
};

// Optional: add focus style via inline approach
styles.input[":focus"] = {
  border: "1px solid #0b3d91",
  boxShadow: "0 0 5px rgba(11,61,145,0.5)",
};
