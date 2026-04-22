import { useState, useRef, useEffect } from "react";
import { PAGES, TOOLS } from "../config/pages.js";

function ToolsDropdown({ navigate }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="nav-dropdown" ref={ref}>
      <button
        className="nav-link"
        onClick={() => setOpen((o) => !o)}
        style={{ display: "flex", alignItems: "center", gap: 5 }}
      >
        Tools
        <span style={{ fontSize: "0.65rem", opacity: 0.6 }}>
          {open ? "▲" : "▼"}
        </span>
      </button>
      {open && (
        <div className="nav-dropdown-menu">
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              className="nav-dropdown-item"
              onClick={() => {
                navigate(tool.id);
                setOpen(false);
              }}
            >
              <div className="di-icon">{tool.icon}</div>
              <div className="di-text">
                <span className="di-title">{tool.title}</span>
                <span className="di-sub">{tool.desc.slice(0, 46)}…</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar({ page, navigate }) {
  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => navigate(PAGES.HOME)}>
        Fix My<span className="logo-accent">&nbsp;Sentence</span>
      </div>
      <div className="nav-links">
        <button
          className={`nav-link${page === PAGES.HOME ? " active" : ""}`}
          onClick={() => navigate(PAGES.HOME)}
        >
          Home
        </button>
        <ToolsDropdown navigate={navigate} />
        <button
          className={`nav-link${page === PAGES.BLOG ? " active" : ""}`}
          onClick={() => navigate(PAGES.BLOG)}
        >
          Blog
        </button>
        <button
          className={`nav-link${page === PAGES.ABOUT ? " active" : ""}`}
          onClick={() => navigate(PAGES.ABOUT)}
        >
          About
        </button>
      </div>
      <button className="nav-free">Free</button>
    </nav>
  );
}
