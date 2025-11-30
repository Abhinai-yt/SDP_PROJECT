import React from "react";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div
      style={{
        backgroundImage: "url('/BG3.jpg')",
        backgroundSize: "cover",
        minHeight: "100vh",
      }}
    >
      <img
        src="/BG1.png"
        alt="banner"
        style={{ width: "100%", height: "260px", objectFit: "cover" }}
      />

      <Navbar />

      <div
        style={{
          backgroundColor: "#6e6e6e",
          color: "black",
          padding: "15px",
          textAlign: "center",
          fontSize: "32px",
          fontWeight: "bold",
          marginTop: "-4px",
        }}
      >
        PEER REVIEW & COLLABORATION PLATFORM
      </div>

      <center style={{ marginTop: "10px", fontWeight: "bold" }}>
        (PEER REVIEWS)
      </center>

      <hr style={{ width: "100%", height: "10px", backgroundColor: "grey" }} />

      <marquee style={{ marginTop: "20px" }}>
        <h2>ONLY FOR EDUCATION PURPOSE</h2>
      </marquee>
    </div>
  );
}
