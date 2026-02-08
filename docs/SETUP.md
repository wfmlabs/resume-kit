# Setup Guide

Everything you need to go from zero to a live Living Resume API.

## Prerequisites

| Tool | Why | How to Install |
|------|-----|----------------|
| **Bun** | Runs the parser and deploy scripts | [bun.sh](https://bun.sh) — `curl -fsSL https://bun.sh/install \| bash` |
| **Git** | Clone the repo | [git-scm.com](https://git-scm.com/downloads) |
| **Cloudflare account** | Hosts your API (free) | [dash.cloudflare.com](https://dash.cloudflare.com/sign-up) |

## Step-by-Step

### 1. Fork and Clone

On GitHub, click **Fork** to create your own copy. Then:

```bash
git clone https://github.com/YOUR-USERNAME/living-resume-api.git
cd living-resume-api
```

### 2. Install Dependencies

```bash
bun install
```

This installs the Wrangler CLI (Cloudflare's deploy tool) as a dev dependency.

### 3. Sign Up for Cloudflare

1. Go to [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up)
2. Create a free account (email + password)
3. You do NOT need a domain name — Workers get a free `*.workers.dev` subdomain

### 4. Authenticate Wrangler

```bash
npx wrangler login
```

This opens your browser and asks you to authorize the Wrangler CLI. Click **Allow**.

To verify it worked:
```bash
npx wrangler whoami
```

You should see your Cloudflare account email.

### 5. Configure Your Project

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

**Worker name rules:**
- Lowercase letters, numbers, and hyphens only
- Must start with a letter
- This becomes your URL: `https://living-resume-jane-doe.workers.dev`

Now update `wrangler.toml` — change the `name` field to match:
```toml
name = "living-resume-jane-doe"
```

### 6. Fill In Your Template

Open `TEMPLATE.md` in any text editor and fill in each section. See the [Template Guide](TEMPLATE-GUIDE.md) for tips on each section.

### 7. Deploy

```bash
bun run deploy
```

You should see:
```
━━━ Step 1: Parse TEMPLATE.md ━━━
  ✓  /about → about.json
  ✓  /narrative → narrative.json
  ...

━━━ Step 2: Deploy to Cloudflare Workers ━━━
  📦 Found 10 endpoint files
  🚀 Deploying worker: living-resume-jane-doe
  ✅ Deployed: https://living-resume-jane-doe.workers.dev

━━━ Step 3: Verify Live Endpoints ━━━
  ✅ GET / → 200 OK
  ✅ GET /about → 200 OK
  ...

🎉 Your Living Resume API is live!
```

### 8. Test It

Open your browser to: `https://living-resume-jane-doe.workers.dev`

Or from the command line:
```bash
curl https://living-resume-jane-doe.workers.dev/about
```

## Updating Your Profile

Whenever you want to update your data:

1. Edit `TEMPLATE.md`
2. Run `bun run deploy`

That's it. The new data is live in seconds.

## Local Development

To test locally before deploying:

```bash
bun run parse     # Generate JSON files
bun run dev       # Start local worker at http://localhost:8787
```

## Troubleshooting

### "wrangler: command not found"
Run `bun install` first — Wrangler is installed as a project dependency.

### "Authentication error"
Run `npx wrangler login` again. Your token may have expired.

### "Worker name already taken"
Choose a different `worker_name` in config.json. Try adding your middle initial or a number.

### Deploy succeeds but endpoints return errors
Run `bun run parse` separately and check the output. Make sure your TEMPLATE.md is filled in correctly.

### "No JSON files in data/ directory"
The parser didn't run or didn't produce output. Check that TEMPLATE.md has content in at least the required sections (About, Experience, Skills).
