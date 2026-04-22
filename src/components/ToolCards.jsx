import { TOOLS } from "../config/pages.js";

export function ToolsGrid({ navigate }) {
  return (
    <div className="section">
      <div className="section-header">
        <h2>Explore Professional Writing Tools</h2>
        <p>Choose a specialist AI tool designed for your writing needs.</p>
      </div>
      <div className="tools-grid">
        {TOOLS.map((tool) => (
          <div
            className="tool-card"
            key={tool.id}
            onClick={() => navigate(tool.id)}
          >
            <div className="tool-icon">{tool.icon}</div>
            <h3>{tool.title}</h3>
            <p>{tool.desc}</p>
            <span className="tool-card-link">Try Tool →</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RelatedTools({ current, navigate }) {
  return (
    <div className="section">
      <div className="section-header">
        <h2>Explore Related Tools</h2>
        <p>More AI writing tools designed for your professional needs.</p>
      </div>
      <div className="tools-grid">
        {TOOLS.filter((t) => t.id !== current).map((tool) => (
          <div
            className="tool-card"
            key={tool.id}
            onClick={() => navigate(tool.id)}
          >
            <div className="tool-icon">{tool.icon}</div>
            <h3>{tool.title}</h3>
            <p>{tool.desc}</p>
            <span className="tool-card-link">Try Tool →</span>
          </div>
        ))}
      </div>
    </div>
  );
}
