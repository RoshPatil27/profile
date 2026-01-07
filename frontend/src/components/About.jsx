import React, { useEffect, useState } from "react";
import { fetchAbout } from "../api/portfolio";

export default function About() {
  const [about, setAbout] = useState({ bio: "", tech: [] });

  useEffect(() => {
    fetchAbout().then(setAbout);
  }, []);

  return (
    <section id="about" className="card">
      <h2>About</h2>
      <p className="muted">{about.bio}</p>
      <div className="skills-list" style={{ marginTop: 8 }}>
        {about.tech.map((tech, i) => (
          <span key={i} className="skill">{tech}</span>
        ))}
      </div>
    </section>
  );
}
