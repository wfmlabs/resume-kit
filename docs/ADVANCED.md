# Advanced: Going Beyond the Basics

The toolkit gives you 9 core endpoints. Ted Lango's full implementation has 25+ endpoints, MCP protocol support, and a job-matching engine. Here's how to build toward that.

## Adding More Endpoints

### Additional Endpoint Ideas

| Endpoint | What It Adds |
|----------|-------------|
| `/education` | Degrees, certifications, executive education |
| `/publications` | Books, papers, patents, articles |
| `/contact` | Email, LinkedIn, website, phone |
| `/availability` | Start date, relocation, remote preference |
| `/book` | If you've written a book — title, description, links |
| `/resources` | Tools, frameworks, or systems you've built |
| `/ats-keywords` | Optimized keyword list for traditional ATS matching |
| `/recruiter-summary` | Condensed profile designed for recruiter intake |
| `/full` | Complete profile in a single response |

### How to Add an Endpoint

1. Add a new section to your `TEMPLATE.md`
2. Add parsing logic in `src/parser/parse-profile.ts` (follow the existing patterns)
3. Add the import and route in `src/worker/index.ts`
4. Run `bun run deploy`

## MCP Protocol Support

Ted's full implementation includes JSON-RPC 2.0 support at `POST /mcp`, making the API usable as an MCP resource for Claude Code and other AI tools.

To add MCP support, study:
- `~/living-resume-api/src/index.ts` — The full reference implementation
- [Model Context Protocol specification](https://modelcontextprotocol.io)

The key addition is a `POST /mcp` handler that translates JSON-RPC method calls (e.g., `get_about`, `get_experience`) to your existing data.

## Job Matching Endpoint

A `POST /match` endpoint that accepts a job description and returns a fit analysis:

```bash
curl -X POST https://your-api.workers.dev/match \
  -H "Content-Type: application/json" \
  -d '{"job_description": "VP Workforce Transformation..."}'
```

Returns match score, matched keywords, relevant experience, and recommendation. Study Ted's implementation for the keyword matching approach.

## Custom Domain

Instead of `living-resume-your-name.workers.dev`, you can use your own domain:

1. Add your domain to Cloudflare (free plan works)
2. Add a route in `wrangler.toml`:
   ```toml
   routes = [
     { pattern = "api.yourdomain.com/*", zone_name = "yourdomain.com" }
   ]
   ```
3. Deploy: `bun run deploy`

## Website Integration

Embed live API data on your personal website:

```javascript
async function loadProfile() {
  const res = await fetch('https://living-resume-your-name.workers.dev/about');
  const { data } = await res.json();
  document.getElementById('title').textContent = data.title;
  document.getElementById('thesis').textContent = data.core_thesis;
}
```

Add JSON-LD structured data for SEO:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebAPI",
  "name": "Your Name Living Resume API",
  "url": "https://living-resume-your-name.workers.dev"
}
</script>
```

## TalentIntel Integration

To make your API queryable by [TalentIntel](https://talentintel.wfmlabs.com), your response format must match the expected schema. The toolkit's output format is already compatible — the same `{ meta, data }` envelope and endpoint structure used by the TalentIntel candidate Workers.

## Reference Implementation

Ted's full Living Resume API: `https://living-resume-api.tedlango.workers.dev`

```bash
# See all endpoints
curl https://living-resume-api.tedlango.workers.dev/

# Query specific data
curl https://living-resume-api.tedlango.workers.dev/about
curl https://living-resume-api.tedlango.workers.dev/track-record
```
