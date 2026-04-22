import { useState } from "react";
import { PAGES, PAGE_CONFIG, TOOLS } from "./config/pages.js";
import { BLOG_POSTS } from "./content/blogPosts.js";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ToolInterface from "./components/ToolInterface.jsx";
import { ToolsGrid, RelatedTools } from "./components/ToolCards.jsx";

/* ---- Trust Strip ---- */
function TrustStrip() {
  return (
    <div className="trust-strip" style={{ paddingBottom: 84 }}>
      {["Free to Use", "Instant Results", "AI Powered", "No Signup Required"].map(
        (t) => (
          <div className="trust-item" key={t}>
            <span className="trust-check">✓</span> {t}
          </div>
        )
      )}
    </div>
  );
}

/* ---- Home Page ---- */
function HomePage({ navigate }) {
  return (
    <>
      <div className="hero">
        <div className="badge">✦ Free · AI-Powered · Instant Results</div>
        <div className="gold-line" />
        <h1>
          Fix My <em>Sentence</em>
          <br />
          Instantly with AI
        </h1>
        <p>
          Improve grammar, clarity, and natural English in seconds. Perfect for
          ESL learners, professionals, and workplace writing.
        </p>
      </div>
      <div style={{ padding: "0 24px 16px" }}>
        <ToolInterface page={PAGES.HOME} />
      </div>
      <TrustStrip />
      <div className="divider" />
      <ToolsGrid navigate={navigate} />
      <div className="why-section">
        <div className="why-content">
          <div className="gold-line" />
          <h2>Why Use Fix My Sentence?</h2>
          <p>
            Fix My Sentence helps users improve grammar, clarity, and natural
            English instantly. Whether writing business emails, checking grammar,
            or preparing professional documents, our AI-powered tools help ESL
            learners and professionals communicate confidently — completely free,
            no signup required.
          </p>
        </div>
      </div>
    </>
  );
}

/* ---- Sub Tool Page ---- */
function SubPage({ page, navigate }) {
  const config = PAGE_CONFIG[page];
  const tool = TOOLS.find((t) => t.id === page);

  return (
    <>
      <div style={{ maxWidth: 900, margin: "0 auto", paddingTop: 4 }}>
        <div style={{ padding: "0 24px" }}>
          <button className="back-btn" onClick={() => navigate(PAGES.HOME)}>
            <span className="arrow">←</span> Back to Home
          </button>
        </div>
        <div className="page-hero">
          <div className="badge">✦ AI Writing Tool</div>
          <div className="gold-line" />
          <h1>{config.heading}</h1>
          <p>{config.subheading}</p>
        </div>
        <div style={{ padding: "0 24px 56px" }}>
          <ToolInterface page={page} />
        </div>
      </div>
      <div className="trust-strip" style={{ paddingBottom: 60 }}>
        {["Free to Use", "Instant Results", "AI Powered", "No Signup Required"].map(
          (t) => (
            <div className="trust-item" key={t}>
              <span className="trust-check">✓</span> {t}
            </div>
          )
        )}
      </div>
      <div className="divider" />
      <RelatedTools current={page} navigate={navigate} />
      <div className="seo-section">
        <div
          style={{
            maxWidth: 700,
            margin: "0 auto",
            padding: "68px 24px",
            textAlign: "center",
          }}
        >
          <div className="gold-line" />
          <h2
            style={{
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: "1.65rem",
              marginBottom: 16,
              color: "var(--text)",
            }}
          >
            Why Use Our {tool?.title} AI Tool?
          </h2>
          <p
            style={{
              color: "var(--text2)",
              lineHeight: 1.88,
              fontSize: "0.96rem",
            }}
          >
            Our {tool?.title} tool is powered by advanced AI to help ESL
            learners and professionals write with confidence. Completely free, no
            signup required.
          </p>
        </div>
      </div>
    </>
  );
}

/* ---- About Page ---- */
function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="badge">✦ About Fix My Sentence</div>
        <div className="gold-line" />
        <h1>
          AI Writing Tools for
          <br />
          <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
            Every ESL Professional
          </em>
        </h1>
        <p>
          Fix My Sentence is a free AI-powered English writing platform designed
          for ESL learners, non-native English professionals, and anyone who
          uses English as a working language.
        </p>
      </div>

      <div className="about-section">
        <h2>🏢 Business English AI Tool</h2>
        <p>
          Our Business English tool is built specifically for the vocabulary,
          tone, and conventions of corporate communication. It improves sentence
          structure for meetings, reports, presentations, and any workplace
          writing where professional English matters.
        </p>
        <p>
          This tool is ideal for preparing meeting summaries, drafting workplace
          reports, writing performance reviews, improving LinkedIn content, and
          polishing any corporate communication where the quality of your English
          reflects directly on your professional credibility.
        </p>
      </div>

      <div className="about-section">
        <h2>✉️ Email Writing AI Tool</h2>
        <p>
          Writing professional English emails is one of the most common
          challenges faced by ESL learners and non-native speakers in the
          workplace. Our AI Email Writing tool handles the greeting, tone,
          structure, and closing — returning a grammatically correct,
          professionally structured, and appropriately toned email ready to
          send.
        </p>
      </div>

      <div className="about-section">
        <h2>✓ Grammar Checker for ESL Students</h2>
        <p>
          Our Grammar Checker explains the rule behind each correction — making
          it a genuinely educational experience. It catches incorrect verb
          tenses, missing articles, subject-verb disagreement, preposition
          errors, and more. Students preparing for IELTS, TOEFL, or Cambridge
          exams will find it particularly useful for practising and understanding
          recurring mistakes.
        </p>
      </div>

      <div className="about-section">
        <h2>📄 Professional Writing Assistant</h2>
        <p>
          The Professional Writing Assistant is designed for polishing
          longer-form business documents — reports, proposals, executive
          summaries, and formal internal communications. It restructures weak
          sentences, replaces passive constructions where appropriate, and
          elevates the overall register of the writing to match the expectations
          of a formal business document.
        </p>
      </div>

      <div className="about-section">
        <h2>🌍 Why Fix My Sentence Is Different</h2>
        <p>
          Fix My Sentence was built from the ground up for ESL learners,
          non-native English professionals, and anyone who uses English as a
          working language. Every tool is completely free with no subscription,
          no account creation, and no usage limits. The AI understands tone and
          context — not just grammar rules — so corrections feel natural and
          human rather than robotic. With four specialist tools covering sentence
          correction, business English, email writing, and professional document
          improvement, all accessible instantly and for free, Fix My Sentence
          offers practical writing support that would otherwise require expensive
          software or professional editing services.
        </p>
      </div>
    </div>
  );
}

/* ---- Blog Page ---- */
function BlogPage({ openPost }) {
  return (
    <div className="blog-page">
      <div className="blog-hero">
        <div className="badge">✦ ESL Writing Tips &amp; Guides</div>
        <div className="gold-line" />
        <h1>
          English Writing{" "}
          <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
            Blog
          </em>
        </h1>
        <p>
          Grammar guides, business English tips, and professional writing advice
          for ESL learners and non-native professionals.
        </p>
      </div>
      <div className="blog-grid">
        {BLOG_POSTS.map((post) => (
          <div
            className="blog-card"
            key={post.id}
            onClick={() => openPost(post.id)}
          >
            <div className="blog-card-meta">
              <span className="blog-category">{post.category}</span>
              <span className="blog-date">{post.date}</span>
            </div>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <span className="blog-read-link">Read Article →</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Blog Post Page ---- */
function BlogPostPage({ postId, navigate, openPost }) {
  const post = BLOG_POSTS.find((p) => p.id === postId);
  if (!post) return null;

  const others = BLOG_POSTS.filter((p) => p.id !== postId).slice(0, 3);

  return (
    <div className="blog-post-page">
      <button
        className="back-btn"
        onClick={() => navigate(PAGES.BLOG)}
        style={{ marginBottom: 0 }}
      >
        <span className="arrow">←</span> Back to Blog
      </button>
      <div className="blog-post-header">
        <div className="blog-card-meta" style={{ marginBottom: 12 }}>
          <span className="blog-category">{post.category}</span>
          <span className="blog-date">{post.date}</span>
        </div>
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>
      </div>

      <div
        className="blog-post-body"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="blog-post-cta">
        <p>
          Ready to put these tips into practice? Try our free AI writing tools.
        </p>
        <button className="cta-btn" onClick={() => navigate(PAGES.HOME)}>
          ✦ Fix My Sentence — Free
        </button>
      </div>

      {others.length > 0 && (
        <div style={{ marginTop: 56 }}>
          <div className="section-header" style={{ marginBottom: 32 }}>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                fontWeight: 700,
                color: "var(--text)",
              }}
            >
              More Articles
            </h2>
          </div>
          <div className="blog-grid">
            {others.map((p) => (
              <div
                className="blog-card"
                key={p.id}
                onClick={() => openPost(p.id)}
              >
                <div className="blog-card-meta">
                  <span className="blog-category">{p.category}</span>
                  <span className="blog-date">{p.date}</span>
                </div>
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
                <span className="blog-read-link">Read Article →</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---- App Root ---- */
export default function App() {
  const [page, setPage] = useState(PAGES.HOME);
  const [activePostId, setActivePostId] = useState(null);

  const navigate = (p) => {
    setPage(p);
    setActivePostId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openPost = (id) => {
    setActivePostId(id);
    setPage(PAGES.BLOG);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isToolPage = [
    PAGES.BUSINESS,
    PAGES.EMAIL,
    PAGES.GRAMMAR,
    PAGES.PROFESSIONAL,
  ].includes(page);

  return (
    <>
      <Navbar page={page} navigate={navigate} />

      {page === PAGES.HOME && <HomePage navigate={navigate} />}
      {page === PAGES.ABOUT && <AboutPage />}
      {page === PAGES.BLOG && !activePostId && (
        <BlogPage navigate={navigate} openPost={openPost} />
      )}
      {page === PAGES.BLOG && activePostId && (
        <BlogPostPage
          postId={activePostId}
          navigate={navigate}
          openPost={openPost}
        />
      )}
      {isToolPage && <SubPage page={page} navigate={navigate} />}

      <Footer navigate={navigate} />
    </>
  );
}
