import React, { useState } from "react";
import Navbar from "../components/Navbar";

export default function Admin() {
  const ADMIN = { username: "Geetha", password: "Geetha@123" };
  const [loggedIn, setLoggedIn] = useState(false);
  const [assignments, setAssignments] = useState([]);

  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const login = () => {
    if (user === ADMIN.username && pass === ADMIN.password) {
      setLoggedIn(true);
      setError("");
    } else {
      setError("Invalid credentials");
    }
  };

  const createAssignment = (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const desc = e.target.desc.value;

    fetch("http://localhost:5000/api/assignments", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title, desc }),
})
  .then((res) => res.json())
  .then((data) => setAssignments((prev) => [...prev, data]));
    e.target.reset();
  };

  return (
    <div
      style={{
        backgroundImage: "url('/BG3.jpg')",
        backgroundSize: "cover",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      {/* Center wrapper */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "90vh",
          textAlign: "center",
        }}
      >
        {/* Login Box */}
        {!loggedIn && (
          <div
            style={{
              width: "350px",
              padding: "30px",
              borderRadius: "15px",
              background: "rgba(255, 255, 255, 0.3)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          >
            <h2 style={{ marginBottom: "20px", fontWeight: "bold" }}>
              Admin Login
            </h2>

            <input
              placeholder="Enter username"
              onChange={(e) => setUser(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "12px",
                border: "none",
                borderRadius: "5px",
              }}
            />

            <input
              type="password"
              placeholder="Enter password"
              onChange={(e) => setPass(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "12px",
                border: "none",
                borderRadius: "5px",
              }}
            />

            <button
              onClick={login}
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "5px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Login
            </button>

            {error && (
              <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
            )}
          </div>
        )}

        {/* Admin Panel */}
        {loggedIn && (
          <div
            style={{
              width: "380px",
              padding: "25px",
              borderRadius: "15px",
              background: "rgba(255, 255, 255, 0.3)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          >
            <button
              onClick={() => setLoggedIn(false)}
              style={{
                padding: "8px 15px",
                background: "black",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                float: "right",
                marginBottom: "10px",
              }}
            >
              Logout
            </button>

            <h2 style={{ marginBottom: "20px" }}>Admin Panel</h2>

            <form onSubmit={createAssignment}>
              <label>Project Title</label>
              <input
                name="title"
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "12px",
                  borderRadius: "5px",
                  border: "none",
                }}
              />

              <label>Description</label>
              <textarea
                name="desc"
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "12px",
                  borderRadius: "5px",
                  border: "none",
                }}
              />

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "green",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Create Assignment
              </button>
            </form>

            <h3 style={{ marginTop: "20px", textAlign: "left" }}>
              All Assignments
            </h3>
            <ul style={{ textAlign: "left" }}>
              {assignments.map((a, i) => (
                <li key={i}>
                  <strong>{a.title}</strong>
                  <br />
                  {a.desc}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
