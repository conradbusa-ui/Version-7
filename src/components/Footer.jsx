import { PAGES } from "../config/pages.js";

export default function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>
            Fix My <span>Sentence</span>
          </h3>
          <p>
            A free AI-powered English writing platform for ESL learners,
            professionals, and business users. No signup required. Instant
            results.
          </p>
        </div>
        <div className="footer-col">
          <h4>Writing Tools</h4>
          <ul>
            {[
              ["Fix My Sentence", PAGES.HOME],
              ["Business English", PAGES.BUSINESS],
              ["Email Writing AI", PAGES.EMAIL],
              ["Grammar Checker", PAGES.GRAMMAR],
              ["Professional Writing", PAGES.PROFESSIONAL],
            ].map(([label, p]) => (
              <li key={p} onClick={() => navigate(p)}>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Info</h4>
          <ul>
            <li onClick={() => navigate(PAGES.BLOG)}>Blog</li>
            <li onClick={() => navigate(PAGES.ABOUT)}>About</li>
            <li>Grammar Tips</li>
            <li>Email Writing Guide</li>
            <li>Business English Guide</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 Fix My Sentence · Free AI Writing Tools</span>
        <span>
          Powered by{" "}
          <a
            href="https://anthropic.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Anthropic Claude AI
          </a>
        </span>
      </div>
    </footer>
  );
}
