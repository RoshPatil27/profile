import React from "react";

export default function Skills() {
  return (
    <section id="skills" className="card">
      <h2>Skills & Tools</h2>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <h4>Frontend</h4>
          <ul className="muted">
            <li>React, Redux, Next.js, TypeScript</li>
            <li>Accessibility & performance</li>
            <li>Testing (Jest, React Testing Library)</li>
          </ul>
        </div>
        <div style={{ flex: 1, minWidth: 220 }}>
          <h4>Backend & DevOps</h4>
          <ul className="muted">
            <li>Node.js, Express, GraphQL</li>
            <li>Databases: MongoDB, Couchbase</li>
            <li>Docker, CI/CD pipelines</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
