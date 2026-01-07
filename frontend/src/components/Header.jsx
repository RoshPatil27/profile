import React from "react";

export default function Header() {
  const toggleTheme = () => {
    document.body.classList.toggle("light-theme");
  };

  return (
    <header>
      <div className="brand">
        <div className="avatar">RP</div>
        <div>
          <div style={{ fontWeight: 700 }}>Roshni V Patil</div>
          <div className="muted" style={{ fontSize: 13 }}>Software Engineer • React • Full-stack</div>
        </div>
      </div>
      <nav>
        <a className="btn" href="#about">About</a>
        <a className="btn" href="#projects">Projects</a>
        <a className="btn" href="#skills">Skills</a>
        <a className="btn" href="#resume">Resume</a>
        <button className="btn" onClick={toggleTheme}>Toggle Theme</button>
      </nav>
    </header>
  );
}

