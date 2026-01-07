import React, { useEffect, useState } from "react";
import { fetchProjects } from "../api/portfolio";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects().then(setProjects);
  }, []);

  return (
    <section id="projects">
      <h2>Selected Projects</h2>
      <div className="proj-grid">
        {projects.map((p, i) => (
          <article key={i} className="card project">
            <h3>{p.title}</h3>
            <div className="meta">{p.tech}</div>
            <p className="muted">{p.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
