import React from "react";

export default function Footer() {
  return (
    <footer>
      © {new Date().getFullYear()} Roshni V Patil — <span className="muted">Built with React & FastAPI</span>
    </footer>
  );
}
