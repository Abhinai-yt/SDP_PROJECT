import React from "react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="/">Home</a>
      <a href="/admin">Admin (Teacher)</a>
      <a href="/user">User (Student)</a>
      <a href="/more">More Information</a>
      <a href="/about">About Us</a>
    </nav>
  );
}
