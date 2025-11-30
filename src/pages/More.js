import React from "react";
import Navbar from "../components/Navbar";

export default function More() {
  return (
    <div className="more-root">
      <Navbar />

      <header className="page-header">
        <h1>Peer Reviews</h1>
      </header>

      <main>
        <section className="info-section">
          <h2 className="section-title"><u>MORE INFORMATION</u></h2>

          <h3 className="subheading">🌐 Empowering Student Learning Through Peer Review & Collaboration</h3>

          <p className="lead">
            In today’s education landscape, collaboration and feedback are no longer optional—they’re essential.
            The FEDF-PS26 initiative introduces a dynamic web-based platform designed to foster peer engagement,
            constructive review, and collaborative learning among students.
            <br /><br />
            By integrating technology into the feedback loop, this platform aims to transform how students interact,
            evaluate, and grow together.
          </p>

          <h3 className="subheading">🎯 Project Objective</h3>
          <p>
            The core goal is to build a Peer Review and Collaboration Platform that enables students to:<br />
            - Work together on academic or creative projects.<br />
            - Review each other's submissions.<br />
            - Provide meaningful, structured feedback.<br />
            - Learn through reflection and peer insights.<br />
            This approach cultivates critical thinking, empathy, and communication skills.
          </p>

          <h3 className="subheading">👥 Roles & Responsibilities</h3>

          <div className="table-wrap">
            <table className="roles-table" cellPadding="0" cellSpacing="0" role="table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Responsibilities</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Admin (Teacher)</strong></td>
                  <td>Create assignments, assign peer reviews, monitor progress, and provide oversight.</td>
                </tr>
                <tr>
                  <td><strong>User (Student)</strong></td>
                  <td>Submit work, review peers' submissions, give feedback, and collaborate on tasks.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="subheading">🛠️ Key Features</h3>
          <p>
            - Assignment Creation: Admins can define project titles, descriptions, and review quotas.<br />
            - Submission Portal: Students submit their work with project IDs and personal identifiers.<br />
            - Review System: Students evaluate peer submissions using feedback forms and rating scales.<br />
            - Live Dashboard: Displays all assignments, submissions, and reviews in real-time.<br />
            - User-Friendly Interface: Clean navigation with role-based access and responsive design.
          </p>

          <h3 className="subheading">💡 Educational Impact</h3>
          <p>
            This platform encourages:<br />
            - Active Learning: Students engage deeply by reviewing and being reviewed.<br />
            - Collaborative Growth: Peer feedback fosters mutual improvement.<br />
            - Transparency: Teachers can track participation and review quality.<br />
            - Scalability: Suitable for classrooms, workshops, or online learning environments.
          </p>

          <h3 className="subheading">🔍 Future Enhancements</h3>
          <p>
            - AI-assisted feedback suggestions.<br />
            - Integration with learning management systems (LMS).<br />
            - Analytics for review quality and engagement.<br />
            - Secure login and role-based permissions.
          </p>

          <h3 className="subheading">Conclusion</h3>
          <p>
            The FEDF-PS26 Peer Review Platform is more than a tool—it’s a mindset shift.
            By placing students at the center of the feedback process, it empowers them to take ownership of their learning journey.
          </p>

          <h2 className="section-title"><u>How to Use the Portal</u></h2>

          <div className="video-wrap" role="region" aria-label="How to use portal video">
            <video width="1000" height="500" controls>
              <source src="/Register video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </section>
      </main>

      <style>{`
        /* Root & background */
        .more-root {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background-image: url("/BG3.jpg");
          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
        }

        /* Header */
        .page-header {
          padding: 18px 20px 8px;
          text-align: center;
        }
        .page-header h1 {
          margin: 8px 0;
          font-size: 36px;
          font-weight: 800;
          color: #111;
        }

        main {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          padding: 10px 20px 60px;
        }

        /* Info Section (glass/white card) */
        .info-section {
          width: calc(100% - 60px);
          max-width: 1100px;
          background-color: rgba(255,255,255,0.92);
          border-radius: 12px;
          padding: 28px 36px;
          margin-top: 10px;
          box-shadow: 0 8px 22px rgba(0,0,0,0.12);
          border: 1px solid rgba(0,0,0,0.05);
        }

        .section-title {
          text-align: center;
          color: #0d0d0d;
          margin: 8px 0 18px;
          font-size: 22px;
        }

        .subheading {
          text-align: center;
          margin: 10px 0 8px;
          font-size: 18px;
          color: #1a1a1a;
        }

        .lead {
          max-width: 1000px;
          margin: 0 auto 18px;
          line-height: 1.6;
          color: #111;
        }

        .info-section p {
          line-height: 1.6;
          color: #111;
          margin: 10px 0 18px;
        }

        /* Table styling */
        .table-wrap {
          width: 100%;
          overflow-x: auto;
          margin: 6px 0 18px;
        }

        .roles-table {
          width: 80%;
          margin: 0 auto;
          border-collapse: collapse;
          background: #ffffffcc;
          box-shadow: 0 6px 18px rgba(0,0,0,0.06);
        }

        .roles-table th, .roles-table td {
          border: 1px solid #ddd;
          padding: 15px;
          text-align: left;
          vertical-align: middle;
        }

        .roles-table th {
          background-color: #3498db;
          color: #fff;
          font-weight: 700;
          font-size: 16px;
        }

        .roles-table tbody tr:nth-child(even) {
          background-color: #f9f9f9;
        }

        .roles-table tbody tr:hover {
          background-color: #f1f1f1;
        }

        /* Video container */
        .video-wrap {
          display: flex;
          justify-content: center;
          margin-top: 12px;
        }

        video {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          border: 3px solid rgba(0,0,0,0.06);
        }

        /* Responsive adjustments */
        @media (max-width: 1100px) {
          .roles-table { width: 92%; }
        }

        @media (max-width: 900px) {
          .info-section {
            padding: 20px;
            margin: 10px;
          }
          .page-header h1 { font-size: 28px; }
        }

        @media (max-width: 520px) {
          .info-section { padding: 14px; }
          .section-title { font-size: 18px; }
        }
      `}</style>
    </div>
  );
}
