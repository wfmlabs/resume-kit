# Frequently Asked Questions

## General

### What is a Living Resume API?

It's your professional profile served as a REST API — structured JSON data that any program, AI agent, or automated system can query. Instead of sending a PDF, you point to a URL.

### Why would I want this?

Three reasons:
1. **Discoverability** — AI agents and automated matching systems can find and evaluate you without you applying
2. **Depth** — An API can serve 10x more structured data than a resume allows
3. **Signal** — Having a Living Resume API is itself a capability demonstration

### Is this replacing my resume?

No. It's complementing it. You still need a resume for traditional applications. But for forward-thinking companies and anyone building intelligence-driven recruiting, your API is a richer, more useful data source.

### How is this different from LinkedIn?

LinkedIn is a social network with a profile page. Your Living Resume API is structured data with specific endpoints. An AI agent can query `/cultural-fit` to check environment alignment, `/track-record` to evaluate performance, and `/seeking` to check role fit — all programmatically. LinkedIn profiles are designed for human eyeballs. APIs are designed for machines.

## Technical

### How much does it cost?

**$0.** Cloudflare Workers free tier gives you 100,000 requests per day. Unless you're getting 100K API queries daily (which would be a very good problem), you're covered.

### Do I need to know how to code?

You need to be comfortable following command-line instructions. You don't need to write any code — the toolkit handles parsing, building, and deploying. If you can run `bun run deploy`, you're good.

### Can I use npm instead of Bun?

The scripts use Bun-specific features. Install Bun — it takes 10 seconds: `curl -fsSL https://bun.sh/install | bash`

### How do I update my data?

Edit `TEMPLATE.md`, then run `bun run deploy`. Your API updates in seconds.

### Is my data public?

Yes. That's the point. Your Living Resume API is a publicly queryable endpoint. Don't put anything in it you wouldn't put on LinkedIn. Specifically: don't include your phone number, home address, or other sensitive personal data unless you want it public.

### Can I take it down?

Yes. Run `npx wrangler delete` to remove your Worker entirely. Or just stop sharing the URL — without knowing the URL, no one can find it.

### Can I add authentication?

You can, but it defeats the purpose. The whole point is discoverability. If an AI agent needs an API key to query your profile, it won't bother.

## Content

### What if I don't have quantified accomplishments?

Do your best. "Improved team efficiency" is weak. "Reduced average handle time by 12%" is strong. "Led project that saved the company approximately $500K" is better than nothing. Think about what you can estimate or calculate.

### What goes in "Not Right For"?

Environments where you'd underperform, be miserable, or fail. This is about honest matching, not false modesty. If you're a builder who hates maintaining legacy systems, say so. If you thrive in structure and would struggle in ambiguity, say so.

### How long should the narrative be?

1-2 paragraphs. It's a story, not a biography. Connect the dots between your roles and explain the trajectory. An AI agent uses this to understand direction and intent.

### I'm not sure what my "thesis" is.

Ask yourself: "What do I believe about my industry that most people get wrong?" or "What has my career taught me that others haven't learned yet?" That's your thesis.

## Troubleshooting

### Parser says "Template not found"

Make sure TEMPLATE.md is in the root of the project directory (same level as package.json).

### Deploy works but endpoints return empty data

Check that your TEMPLATE.md sections are filled in. The parser skips empty sections. Run `bun run parse` first and check the generated JSON files in `data/`.

### "Worker name already exists"

Another Cloudflare user has that Worker name. Change `worker_name` in config.json and `name` in wrangler.toml. Try adding your middle initial or a number.

### Endpoints return 404 after deploy

The Worker URL is based on the `name` in wrangler.toml. Make sure it matches your `worker_name` in config.json.
