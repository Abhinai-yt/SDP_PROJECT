import React from "react";
import Navbar from "../components/Navbar";

export default function About() {
  return (
    <div style={{ backgroundImage: "url('/BG3.jpg')", backgroundSize: "cover" }}>
      <Navbar />

     <center><h1>About Us</h1></center>

      <div style={{ width: "60%", margin: "auto", padding: 20, background: "#ffffffdd" }}>
        
        <fieldset>
          <legend>Member 1</legend>
          <p>Name: P. Abhinai Kumar</p>
          <p>ID: 2400030056</p>
          <p>Email: 2400030056@kluniversity.in</p>
          <img src="/abhi1.jpg" height={100} alt="member" />
        </fieldset>

        <fieldset>
          <legend>Member 2</legend>
          <p>Name: K. Satya Sai Ramkrishna Reddy</p>
          <p>ID: 2400033154</p>
          <p>Email: 2400033154@kluniversity.in</p>
          <img src="/ahish.jpg" height={100} alt="member" />
        </fieldset>

        <fieldset>
          <legend>Member 3</legend>
          <p>Name: S. Mohammed Afridi</p>
          <p>ID: 2400030099</p>
          <p>Email: 2400030099@kluniversity.in</p>
          <img src="/jas.jpg" height={100} alt="member" />
        </fieldset>
      </div>
    </div>
  );
}
