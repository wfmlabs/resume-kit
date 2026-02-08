# Living Resume API Toolkit

**Turn your career history into a queryable API.**

The resume is a PDF invented in the 1950s. The future is an API — structured, queryable, machine-readable data that AI agents, recruiters, and automated matching systems can consume.

This toolkit lets you deploy your professional profile as a live REST API on Cloudflare Workers (free tier). No backend to manage, no database to maintain, no hosting costs.

> *"72% of resumes are screened out before a human ever sees them. The system optimizes for volume processed rather than quality matched."* — [The Front Door is Broken](https://www.linkedin.com/newsletters/contact-center-compass-7288583905652207616/)

## What You Get

A live API at `https://living-resume-your-name.workers.dev` with these endpoints:

| Endpoint | Returns |
|----------|---------|
| `GET /` | API directory — lists all available endpoints |
| `GET /about` | Your identity, thesis, and professional positioning |
| `GET /narrative` | Your career story and philosophy |
| `GET /thesis` | Your core professional thesis and its implications |
| `GET /accomplishments` | Quantified achievements with dollar values |
| `GET /track-record` | Headline stats (the back of your baseball card) |
| `GET /experience` | Role history with specific contributions |
| `GET /seeking` | What you're looking for — roles, org types, industries |
| `GET /cultural-fit` | Where you thrive and where you don't (honest self-selection) |
| `GET /skills` | Structured capability taxonomy |

Every endpoint returns structured JSON that any program can consume:

```json
{
  "meta": {
    "api_version": "1.0.0",
    "last_updated": "2026-02-08",
    "source": "Living Resume API",
    "endpoint": "/about"
  },
  "data": {
    "name": "Your Name",
    "title": "Your Title",
    "core_thesis": "What you believe about your industry..."
  }
}
```

## Quickstart (5 Steps)

### 1. Fork this repo

Click the **Fork** button on GitHub, then clone your fork:

```bash
git clone https://github.com/YOUR-USERNAME/living-resume-api.git
cd living-resume-api
```

### 2. Fill in your profile

Open `TEMPLATE.md` and fill in each section with your professional data. Take your time — this is the most important step. See [Template Guide](docs/TEMPLATE-GUIDE.md) for tips.

### 3. Configure

```bash
cp config.example.json config.json
```

Edit `config.json`:
```json
{
  "name": "Jane Doe",
  "worker_name": "living-resume-jane-doe"
}
```

Update `wrangler.toml` — change the `name` field to match your `worker_name`.

### 4. Set up Cloudflare

1. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com)
2. Install dependencies: `bun install`
3. Log in to Cloudflare: `npx wrangler login`

See [Setup Guide](docs/SETUP.md) for detailed instructions with screenshots.

### 5. Deploy

```bash
bun run deploy
```

That's it. Your Living Resume API is live.

## Commands

| Command | What It Does |
|---------|-------------|
| `bun run deploy` | Full pipeline: parse template → deploy worker → verify endpoints |
| `bun run parse` | Just parse TEMPLATE.md to JSON (no deploy) |
| `bun run verify` | Just test your live API endpoints |
| `bun run dev` | Run the worker locally for testing |

## How It Works

```
TEMPLATE.md  →  Parser  →  data/*.json  →  Cloudflare Worker  →  Live API
(you write)    (auto)     (generated)      (auto-deployed)      (queryable)
```

1. You write your professional data in `TEMPLATE.md` (structured markdown)
2. The parser converts each section into a JSON file
3. The Cloudflare Worker serves those JSON files as API endpoints
4. Anyone (or any machine) can query your professional data

## Why This Matters

**For you:** Your professional identity becomes discoverable by AI agents, automated matching systems, and anyone building intelligence-driven recruiting. You're not waiting to be found in a keyword search — you're broadcasting structured, verifiable capability data.

**For the industry:** Every professional who publishes a Living Resume API makes the case that there's a better way to match talent than keyword filtering. We're building the alternative to the broken front door.

## See It In Action

[TalentIntel](https://talentintel.wfmlabs.com) demonstrates what happens when companies recruit using intelligence agents instead of ATS keyword matching. Living Resume APIs are the data source that makes it possible.

## Documentation

- [Setup Guide](docs/SETUP.md) — Detailed environment setup with Cloudflare
- [Template Guide](docs/TEMPLATE-GUIDE.md) — How to fill in TEMPLATE.md effectively
- [API Schema](docs/SCHEMA.md) — Full endpoint documentation and field definitions
- [Advanced](docs/ADVANCED.md) — Adding more endpoints, MCP support, job matching
- [FAQ](docs/FAQ.md) — Common questions and troubleshooting

## Built With

- [Cloudflare Workers](https://workers.cloudflare.com) — Serverless edge compute (free tier)
- [Bun](https://bun.sh) — Fast JavaScript runtime
- [TypeScript](https://typescriptlang.org) — Type-safe JavaScript

## License

MIT — See [LICENSE](LICENSE)

---

*Built by [Ted Lango](https://tedvlango.com) / [WFM Labs](https://wfmlabs.com)*
