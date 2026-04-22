# Fix My Sentence

Free AI-powered English writing tool for ESL learners, professionals, and business users.  
Built with **React + Vite** on the frontend and **Cloudflare Pages Functions** on the backend.

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite 5 |
| Styling | Vanilla CSS (dark luxury design system) |
| Backend | Cloudflare Pages Functions (`functions/api/fix.js`) |
| AI | Anthropic Claude (`claude-haiku-4-5-20251001`) |
| Hosting | Cloudflare Pages |

---

## Project Structure

```
fix-my-sentence/
├── index.html
├── package.json
├── vite.config.js
├── wrangler.toml
├── .dev.vars               ← local secrets (gitignored)
├── public/
│   └── favicon.svg
├── functions/
│   └── api/
│       └── fix.js          ← POST /api/fix  (Cloudflare Pages Function)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── config/
    │   ├── pages.js         ← PAGES, TOOLS, PAGE_CONFIG, TONES
    │   └── prompts.js       ← SYSTEM_PROMPTS per tool
    ├── content/
    │   └── blogPosts.js
    ├── components/
    │   ├── Navbar.jsx
    │   ├── ToolInterface.jsx
    │   ├── ToolCards.jsx
    │   └── Footer.jsx
    └── styles/
        └── app.css
```

---

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Add your Anthropic API key

```bash
cp .dev.vars .dev.vars.local
# then edit .dev.vars and set your real key:
#   ANTHROPIC_API_KEY=sk-ant-...
```

### 3a. Run frontend only (no API calls will work)

```bash
npm run dev
# → http://localhost:5173
```

### 3b. Run full-stack with Wrangler (API calls work)

```bash
npm run dev:full
# → Wrangler serves everything at http://localhost:8788
# → Vite is the build pipeline; Wrangler proxies it
```

> **Why two dev modes?**  
> `npm run dev` is faster for pure UI work. `npm run dev:full` spins up Wrangler Pages Dev so the `functions/api/fix.js` endpoint is live and your `.dev.vars` secrets are injected.

---

## API Reference

### `POST /api/fix`

**Request body:**
```json
{
  "text": "The sentence you want to improve.",
  "systemPrompt": "You are a premium AI English writing assistant..."
}
```

**Response:**
```json
{
  "corrected": "The corrected sentence.",
  "enhanced": "The enhanced, tone-matched rewrite.",
  "tip": "One short grammar or style tip."
}
```

The API key is read from the `ANTHROPIC_API_KEY` environment variable on the server — it is never sent to or exposed in the browser.

---

## Deployment (Cloudflare Pages)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USER/fix-my-sentence.git
git push -u origin main
```

### 2. Create a Cloudflare Pages project

1. Go to [Cloudflare Pages](https://pages.cloudflare.com/) → **Create a project** → **Connect to Git**
2. Select your repo
3. Set build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`

### 3. Add the API key secret

In your Cloudflare Pages project → **Settings** → **Environment variables** → **Add variable**:

| Variable name | Value | Environment |
|---|---|---|
| `ANTHROPIC_API_KEY` | `sk-ant-...` | Production + Preview |

### 4. Deploy

Cloudflare Pages will auto-deploy on every push to `main`. To deploy manually:

```bash
npm run deploy
```

---

## Tools Included

| Tool | Path | Description |
|---|---|---|
| Fix My Sentence | `/` | General sentence correction & enhancement |
| Business English | `/business-english` | Professional workplace communication |
| Email Writing | `/email-writing` | Polished professional emails |
| Grammar Checker | `/grammar-checker` | ESL grammar correction with explanations |
| Professional Writing | `/professional-writing` | Reports, proposals, formal documents |

---

## Customisation

- **Add a new tool:** Add an entry to `PAGES`, `TOOLS`, and `PAGE_CONFIG` in `src/config/pages.js`, and a matching prompt in `src/config/prompts.js`. The rest of the UI picks it up automatically.
- **Change the AI model:** Edit the `model` field in `functions/api/fix.js`.
- **Add a new blog post:** Append an object to the array in `src/content/blogPosts.js`.

---

## License

MIT — free to use, modify, and deploy.
