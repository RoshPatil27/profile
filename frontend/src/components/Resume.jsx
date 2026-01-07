import React, { useEffect, useState } from "react";
import { fetchResume } from "../api/portfolio";

export default function Resume() {
  const [resume, setResume] = useState({ experience: [], education: [], last_updated: "" });

  useEffect(() => {
    fetchResume().then(setResume);
  }, []);

  return (
    <section id="resume" className="card">
      <h2>Resume</h2>
      <div className="resume">
        <div>
          <strong>Roshni V Patil</strong> — Software Engineer with experience in full-stack web applications.
        </div>
        <div className="row">
          <div style={{ flex: 1 }}>
            <h4>Work Experience</h4>
            {resume.experience.map((e, i) => (
              <div key={i} className="muted">
                <strong>{e.role}</strong> — {e.company} <br />
                <em>{e.period}</em>
                <ul>
                  {e.details.map((d, j) => (
                    <li key={j}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ width: 220 }}>
            <h4>Education</h4>
            {resume.education.map((e, i) => (
              <div key={i} className="muted">
                {e.degree}, {e.institution} ({e.year})
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
          <div className="muted">Last updated: {resume.last_updated || "N/A"}</div>
        </div>
      </div>
    </section>
  );
}
