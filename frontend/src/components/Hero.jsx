import React from "react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="card">
        <h1>Hi — I'm <span style={{color: "var(--accent)"}}>Roshni V Patil</span></h1>
        <p className="lead">Software Engineer passionate about building scalable full-stack applications, intuitive UIs, and integrating AI & cloud features to enhance efficiency.</p>
        <div className="cta-row">
          <a className="btn" href="#projects">View projects</a>
          <a className="btn" href="mailto:roshpatil2002@gmail.com">Contact</a>
          <a className="btn" href="#resume">Resume (Print)</a>
        </div>
      </div>
      <aside className="card shadow-sm">
        <h3>Contact</h3>
        <p className="muted">Email: <a href="mailto:roshpatil2002@gmail.com">roshpatil2002@gmail.com</a></p>
        <p className="muted">Phone: <a href="tel:+917204326595">+91 7204326595</a></p>
      </aside>
    </section>
  );
}
