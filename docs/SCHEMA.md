# API Schema Reference

Complete documentation for every endpoint your Living Resume API serves.

## Response Envelope

Every endpoint wraps its data in a consistent envelope:

```json
{
  "meta": {
    "api_version": "1.0.0",
    "last_updated": "2026-02-08",
    "source": "Living Resume API",
    "note": "Machine-readable professional profile",
    "endpoint": "/about"
  },
  "data": {
    // Endpoint-specific data
  }
}
```

Consumers should access `response.data` for the payload and `response.meta` for metadata.

---

## GET /

Returns the API directory — a listing of all available endpoints.

```json
{
  "name": "Jane Doe Living Resume API",
  "description": "Query this professional profile programmatically",
  "version": "1.0.0",
  "last_updated": "2026-02-08",
  "endpoints": {
    "GET /about": "Core identity and professional positioning",
    "GET /narrative": "Professional story and philosophy",
    "GET /thesis": "Core professional thesis and implications",
    "GET /accomplishments": "Quantified achievements with evidence",
    "GET /track-record": "Headline stats with context",
    "GET /experience": "Role history with contributions",
    "GET /seeking": "Target roles, org types, what they want",
    "GET /cultural-fit": "Thrive-in environments and not-right-for signals",
    "GET /skills": "Expertise: methodologies, technical, domain"
  }
}
```

---

## GET /about

Core professional identity and positioning.

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Full name |
| `preferred_name` | string | What people call you |
| `title` | string | Professional title |
| `location` | string | City, State |
| `core_thesis` | string | Your professional worldview in 1-3 sentences |
| `the_moment` | string | Defining experience that crystallized your thesis |
| `what_i_offer` | array | Capability areas with title + description |

---

## GET /narrative

Professional story and operating philosophy.

| Field | Type | Description |
|-------|------|-------------|
| `professional_narrative` | string | Career story as connected narrative |
| `philosophy` | string | Operating philosophy in 1-2 sentences |

---

## GET /thesis

Core professional thesis with deeper implications.

| Field | Type | Description |
|-------|------|-------------|
| `core_thesis` | string | Primary professional thesis |
| `the_moment` | string | Defining moment |
| `implications` | string[] | Logical consequences of the thesis |

---

## GET /accomplishments

Quantified achievements organized by category.

| Field | Type | Description |
|-------|------|-------------|
| `financial_impact` | array | `{ accomplishment, company, value }` — dollar-denominated results |
| `operational_scale` | string[] | Numbers showing scope of operations |
| `recognition_innovation` | string[] | Awards, certifications, patents, publications |

---

## GET /track-record

Headline statistics — the quick-scan numbers.

| Field | Type | Description |
|-------|------|-------------|
| `headline_stats` | array | `{ stat, context }` — 3-5 defining numbers |
| `financial_impact` | array | Same as accomplishments (cross-referenced) |

---

## GET /experience

Role history with structured contributions.

| Field | Type | Description |
|-------|------|-------------|
| `experience` | array | Array of role objects |

Each role contains:

| Field | Type | Description |
|-------|------|-------------|
| `title` | string | Job title |
| `company` | string | Company name |
| `dates` | string | Date range (e.g., "2021 - Present") |
| `location` | string | City, State |
| `description` | string | 1-2 sentence role scope |
| `contributions` | string[] | Specific accomplishments with numbers |

---

## GET /seeking

What this professional is looking for.

| Field | Type | Description |
|-------|------|-------------|
| `target_roles` | string[] | Job titles they'd respond to |
| `reporting_relationship` | string | Expected reporting structure |
| `organization_types` | array | `{ type, what_i_bring }` — org match with value prop |
| `industry` | string | Target industries |

---

## GET /cultural-fit

Environment preferences and honest self-selection signals.

| Field | Type | Description |
|-------|------|-------------|
| `thrive_in` | string[] | Environments that bring out their best work |
| `not_right_for` | string[] | Environments that would be a bad match |

> The `not_right_for` field is critical for intelligent matching. It contains self-reported disqualifiers that no resume or ATS scan would ever surface.

---

## GET /skills

Structured capability taxonomy.

| Field | Type | Description |
|-------|------|-------------|
| `what_i_offer` | array | `{ title, description }` — capability areas |
| `expertise.methodologies` | string[] | Frameworks and approaches |
| `expertise.technical` | string[] | Tools and platforms |
| `expertise.domain` | string[] | Industry-specific knowledge |

---

## Error Responses

### 404 Not Found

```json
{
  "error": "Not found",
  "message": "No endpoint at /invalid-path",
  "available_endpoints": ["/", "/about", "/narrative", ...]
}
```

### 405 Method Not Allowed

```json
{
  "error": "Method not allowed. This API only supports GET requests."
}
```

## CORS

All endpoints include permissive CORS headers:
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

This means any website or application can query your API cross-origin.
