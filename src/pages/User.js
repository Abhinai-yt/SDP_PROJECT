import React, { useState } from "react";
import Navbar from "../components/Navbar";

export default function User() {
  // allowed users (student + admin)
  const USERS = [
    { username: "student", password: "Student@123", role: "student" },
    { username: "admin", password: "Admin@123", role: "admin" },
    { username: "Geetha", password: "Geetha@123", role: "admin" },
    { username: "Geeetha mam", password: "Geeetha mam", role: "admin" },
    { username: "admin", password: "Admin@123", role: "admin" },
  ];

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [reviews, setReviews] = useState([]);

  // login fields
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const loginUser = () => {
    setError("");
    const found = USERS.find((u) => u.username === user && u.password === pass);
    if (found) {
      setIsLoggedIn(true);
      setRole(found.role);
    } else {
      setError("Invalid Credentials");
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    setRole(null);
    setUser("");
    setPass("");
    setError("");
  };

  const submitWork = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const newSub = {
      id: submissions.length + 1,
      projectId: fd.get("projectId"),
      student: fd.get("studentName"),
      content: fd.get("content"),
      time: new Date().toLocaleString(),
    };
    fetch("http://localhost:5000/api/submissions", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(newSub),
})
  .then((res) => res.json())
  .then((data) => setSubmissions((prev) => [...prev, data]));
    e.target.reset();
  };

  const submitReview = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const newReview = {
      id: reviews.length + 1,
      submissionId: fd.get("submissionId"),
      reviewer: fd.get("reviewer"),
      feedback: fd.get("feedback"),
      rating: fd.get("rating"),
      time: new Date().toLocaleString(),
    };
    setReviews((r) => [...r, newReview]);
    e.target.reset();
  };

  return (
    <div className="page-root">
      <Navbar />

      <div className="center-wrapper">
        {!isLoggedIn ? (
          <div className="card login-card" role="presentation">
            <h2 className="card-title">User Login</h2>

            <input
              className="text-input"
              placeholder="Enter username"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
            <input
              className="text-input"
              type="password"
              placeholder="Enter password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />

            <button className="primary-btn" onClick={loginUser}>
              Login
            </button>

            {error && <div className="error">{error}</div>}
          </div>
        ) : (
          <div className="card panel-card">
            <div className="panel-header">
              <h2>{role === "admin" ? "Admin Panel" : "Student Panel"}</h2>
              <button className="logout-btn" onClick={logout}>
                Logout
              </button>
            </div>

            <div className="panel-section">
              <h3>Submit Work</h3>
              <form onSubmit={submitWork} className="form">
                <label>Project ID</label>
                <input name="projectId" required />

                <label>Your Name</label>
                <input name="studentName" required />

                <label>Submission</label>
                <textarea name="content" required />

                <button type="submit" className="secondary-btn">
                  Submit Work
                </button>
              </form>
            </div>

            <div className="panel-section">
              <h3>All Submissions</h3>
              {submissions.length === 0 ? (
                <p className="muted">No submissions yet.</p>
              ) : (
                <ul className="list">
                  {submissions.map((s) => (
                    <li key={s.id} className="list-item">
                      <div><strong>#{s.id}</strong> — {s.time}</div>
                      <div>Project: {s.projectId}</div>
                      <div>Student: {s.student}</div>
                      <div>Content: {s.content}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="panel-section">
              <h3>Give a Review</h3>
              <form onSubmit={submitReview} className="form">
                <label>Submission ID</label>
                <input name="submissionId" required />

                <label>Your Name</label>
                <input name="reviewer" required />

                <label>Feedback</label>
                <textarea name="feedback" required />

                <label>Rating (1-5)</label>
                <input type="number" name="rating" min="1" max="5" required />

                <button type="submit" className="secondary-btn">
                  Submit Review
                </button>
              </form>
            </div>

            <div className="panel-section">
              <h3>All Reviews</h3>
              {reviews.length === 0 ? (
                <p className="muted">No reviews yet.</p>
              ) : (
                <ul className="list">
                  {reviews.map((r) => (
                    <li key={r.id} className="list-item">
                      <div><strong>#{r.id}</strong> — {r.time}</div>
                      <div>Submission: {r.submissionId}</div>
                      <div>Reviewer: {r.reviewer}</div>
                      <div>Feedback: {r.feedback}</div>
                      <div>Rating: {r.rating}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .page-root {
          min-height: 100vh;
          background-image: url('/BG3.jpg');
          background-size: cover;
          background-position: center;
          display: flex;
          flex-direction: column;
        }

        .center-wrapper {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
        }

        .card {
          width: 700px;
          max-width: 96%;
          background: rgba(255,255,255,0.14);
          border-radius: 14px;
          padding: 28px;
          box-shadow: 0 18px 30px rgba(0,0,0,0.35),
                      inset 0 1px 0 rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.35);
          backdrop-filter: blur(6px);
          color: #111;
        }

        .login-card { 
          width: 420px;
          text-align: center;
          padding: 28px 32px;
        }

        .card-title {
          margin: 0 0 18px;
          background: white;
          padding: 10px 26px;
          border-radius: 6px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.25);
          font-weight: 800;
        }

        .text-input {
          width: 100%;
          padding: 12px 14px;
          margin: 12px 0;
          border-radius: 6px;
          border: none;
          outline: none;
          font-size: 14px;
        }

        .primary-btn {
          margin-top: 8px;
          width: 100%;
          padding: 12px 18px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          background: #e3100a;
          color: white;
          font-weight: 700;
        }

        .error {
          margin-top: 12px;
          color: #8b0000;
          font-weight: 600;
        }

        .panel-card {
          max-width: 960px;
          width: 92%;
        }

        .panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logout-btn {
          background: transparent;
          border: 1px solid rgba(0,0,0,0.12);
          padding: 8px 12px;
          border-radius: 8px;
          cursor: pointer;
        }

        .panel-section {
          margin-top: 18px;
          padding-top: 12px;
          border-top: 1px dashed rgba(0,0,0,0.06);
        }

        .form {
          display: grid;
          gap: 8px;
          margin-top: 8px;
        }

        .form input, .form textarea {
          padding: 10px;
          border-radius: 6px;
          border: 1px solid rgba(0,0,0,0.08);
        }

        .secondary-btn {
          margin-top: 6px;
          padding: 10px 14px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          background: rgba(0,0,0,0.08);
        }

        .list {
          margin-top: 10px;
          list-style: none;
          padding: 0;
        }

        .list-item {
          padding: 10px;
          background: rgba(255,255,255,0.06);
          border-radius: 8px;
          margin-bottom: 8px;
        }

        .muted {
          color: rgba(0,0,0,0.5);
        }
      `}</style>
    </div>
  );
}
