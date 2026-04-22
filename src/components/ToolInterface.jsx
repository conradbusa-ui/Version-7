import { useState, useRef } from "react";
import { PAGE_CONFIG, TONES } from "../config/pages.js";
import { SYSTEM_PROMPTS } from "../config/prompts.js";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className={`copy-btn${copied ? " copied" : ""}`}
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      {copied ? "✓ Copied" : "Copy"}
    </button>
  );
}

function TipAccordion({ tip }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="tip-accordion">
      <button className="tip-header" onClick={() => setOpen((o) => !o)}>
        <span>💡 Grammar &amp; Style Tip</span>
        <span style={{ fontSize: "0.72rem" }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && <div className="tip-content">{tip}</div>}
    </div>
  );
}

export default function ToolInterface({ page }) {
  const config = PAGE_CONFIG[page];
  const [tone, setTone] = useState("Natural");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const resultsRef = useRef(null);

  const handleSubmit = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    setError("");

    try {
      const res = await fetch("/api/fix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: input,
          systemPrompt: SYSTEM_PROMPTS[page](tone),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error ${res.status}`);
      }

      const data = await res.json();
      setResult(data);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tool-container">
      {/* Tone Selector */}
      <div className="tone-label">Select Tone</div>
      <div className="tone-toggles">
        {TONES.map((t) => (
          <button
            key={t}
            className={`tone-btn${tone === t ? " active" : ""}`}
            onClick={() => setTone(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Textarea */}
      <textarea
        value={input}
        onChange={(e) => {
          const value = e.target.value;
          if (value.length <= 2000) {
            setInput(value);
          }
        }}
        placeholder={config.placeholder}
        maxLength={2000}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
        }}
      />
       <p style={{ color: "gray", fontSize: "12px", marginTop: "10px" }}>
       {input.length} / 2000 characters per fix
       </p>

        
                
   
      {/* Submit */}
      <button
        className="submit-btn"
        onClick={handleSubmit}
        disabled={loading || !input.trim()}
        style={{ marginTop: 18 }}
      >
        {loading ? (
          <>
            <span className="spinner" /> Analysing…
          </>
        ) : (
          config.button
        )}
      </button>

      {/* Error */}
      {error && <div className="error-msg">⚠ {error}</div>}

      {/* Results signal */}
      {result && (
        <div className="results-signal">
          <div className="results-signal-label">Your Results</div>
          <div className="bounce-arrow">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="results" ref={resultsRef}>
          {/* Corrected */}
          <div className="result-card corrected-card">
            <div className="result-card-header">
              <div className="result-card-label">
                <div className="result-label-icon corrected-icon">✓</div>
                Corrected
              </div>
              <CopyButton text={result.corrected} />
            </div>
            <div className="result-text">{result.corrected}</div>
          </div>

          {/* Enhanced */}
          <div className="result-card">
            <div className="result-card-header">
              <div className="result-card-label enhanced">
                <div className="result-label-icon enhanced-icon">✦</div>
                Enhanced ({tone})
              </div>
              <CopyButton text={result.enhanced} />
            </div>
            <div className="result-text">{result.enhanced}</div>
          </div>

          {/* Tip */}
          {result.tip && <TipAccordion tip={result.tip} />}
        </div>
      )}
    </div>
  );
}
