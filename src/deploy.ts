/**
 * deploy.ts — Living Resume API deploy orchestrator
 *
 * Usage:
 *   bun run deploy          → Parse + deploy + verify (full pipeline)
 *   bun run parse           → Just parse TEMPLATE.md to JSON
 *   bun run verify          → Just verify the live API endpoints
 *   bun run deploy:preview  → Parse + deploy to preview (not production)
 */

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { parseTemplate, writeEndpointFiles } from "./parser/parse-profile";

const ROOT = resolve(import.meta.dir, "..");
const DATA_DIR = resolve(ROOT, "data");
const CONFIG_PATH = resolve(ROOT, "config.json");

// ─── Config ──────────────────────────────────────────────────────────────────

interface Config {
  name: string;
  worker_name: string;
  template_path?: string;
}

function loadConfig(): Config {
  if (!existsSync(CONFIG_PATH)) {
    console.error("❌ config.json not found.");
    console.error("   Copy config.example.json to config.json and fill in your details.\n");
    process.exit(1);
  }
  return JSON.parse(readFileSync(CONFIG_PATH, "utf-8"));
}

// ─── Commands ────────────────────────────────────────────────────────────────

function resolveTemplatePath(): string {
  // Priority: CLI arg → config.json template_path → ./TEMPLATE.md
  const cliPath = process.argv[3];
  if (cliPath) return resolve(cliPath);

  if (existsSync(CONFIG_PATH)) {
    const config = JSON.parse(readFileSync(CONFIG_PATH, "utf-8"));
    if (config.template_path) return resolve(ROOT, config.template_path);
  }

  return resolve(ROOT, "TEMPLATE.md");
}

async function parse(): Promise<boolean> {
  const templatePath = resolveTemplatePath();
  console.log(`\n━━━ Step 1: Parse ${templatePath} ━━━\n`);

  if (!existsSync(templatePath)) {
    console.error("❌ Template not found:", templatePath);
    console.error("   Fill in TEMPLATE.md with your professional data first.");
    console.error("   Or set template_path in config.json.\n");
    return false;
  }

  try {
    const data = parseTemplate(templatePath);
    writeEndpointFiles(data, DATA_DIR);
    return true;
  } catch (err) {
    console.error("❌ Parse failed:", err);
    return false;
  }
}

async function deploy(): Promise<boolean> {
  console.log("\n━━━ Step 2: Deploy to Cloudflare Workers ━━━\n");

  const config = loadConfig();

  // Safety check: ensure user has configured their own worker name
  if (config.worker_name === "living-resume-your-name" || !config.worker_name) {
    console.error("❌ Worker name not configured.");
    console.error('   Edit config.json and set "worker_name" to your Cloudflare Worker name.');
    console.error('   Example: "living-resume-jane-doe"\n');
    return false;
  }

  // Safety check: ensure wrangler.toml name matches config
  const wranglerPath = resolve(ROOT, "wrangler.toml");
  if (existsSync(wranglerPath)) {
    const wranglerContent = readFileSync(wranglerPath, "utf-8");
    const nameMatch = wranglerContent.match(/^name\s*=\s*"(.+)"/m);
    const wranglerName = nameMatch?.[1] || "";
    if (wranglerName === "living-resume-your-name") {
      console.error("❌ wrangler.toml still has the placeholder name.");
      console.error(`   Update the name in wrangler.toml to: "${config.worker_name}"\n`);
      return false;
    }
    if (wranglerName !== config.worker_name) {
      console.error("❌ Worker name mismatch:");
      console.error(`   config.json:   "${config.worker_name}"`);
      console.error(`   wrangler.toml: "${wranglerName}"`);
      console.error("   These must match. Update one to match the other.\n");
      return false;
    }
  }

  // Verify data files exist
  const dataFiles = readdirSync(DATA_DIR).filter((f) => f.endsWith(".json"));
  if (dataFiles.length === 0) {
    console.error("❌ No JSON files in data/ directory. Run parse first.");
    return false;
  }
  console.log(`  📦 Found ${dataFiles.length} endpoint files`);

  // Deploy via wrangler
  console.log(`  🚀 Deploying worker: ${config.worker_name}`);
  const proc = Bun.spawn(["npx", "wrangler", "deploy"], {
    cwd: ROOT,
    stdout: "pipe",
    stderr: "pipe",
  });

  const stdout = await new Response(proc.stdout).text();
  const stderr = await new Response(proc.stderr).text();
  const exitCode = await proc.exited;

  if (exitCode !== 0) {
    console.error("❌ Wrangler deploy failed:");
    console.error(stderr || stdout);
    console.error("\n   Make sure you've run: npx wrangler login");
    return false;
  }

  // Extract the deployed URL from wrangler output
  const urlMatch = (stdout + stderr).match(
    /https:\/\/[a-z0-9-]+\.[\w-]+\.workers\.dev/
  );
  if (urlMatch) {
    console.log(`  ✅ Deployed: ${urlMatch[0]}`);
  } else {
    console.log(`  ✅ Deploy succeeded`);
    console.log(stdout);
  }

  return true;
}

async function verify(): Promise<boolean> {
  console.log("\n━━━ Step 3: Verify Live Endpoints ━━━\n");

  const config = loadConfig();
  const baseUrl = `https://${config.worker_name}.workers.dev`;

  // First check root
  try {
    const rootRes = await fetch(baseUrl);
    if (!rootRes.ok) {
      console.error(`  ❌ Root endpoint returned ${rootRes.status}`);
      console.error(`     URL: ${baseUrl}`);
      console.error("     Is your worker deployed? Try: npx wrangler deploy\n");
      return false;
    }
    const rootData = await rootRes.json() as { endpoints?: Record<string, string> };
    console.log(`  ✅ GET / → ${rootRes.status} OK`);

    // Check each endpoint listed in root
    const endpoints = Object.keys(rootData.endpoints ?? {})
      .map((e) => e.replace("GET ", ""));

    let passed = 0;
    let failed = 0;

    for (const endpoint of endpoints) {
      try {
        const res = await fetch(`${baseUrl}${endpoint}`);
        if (res.ok) {
          console.log(`  ✅ GET ${endpoint} → ${res.status} OK`);
          passed++;
        } else {
          console.log(`  ❌ GET ${endpoint} → ${res.status}`);
          failed++;
        }
      } catch (err) {
        console.log(`  ❌ GET ${endpoint} → Error: ${err}`);
        failed++;
      }
    }

    console.log(`\n  Results: ${passed} passed, ${failed} failed\n`);
    return failed === 0;
  } catch (err) {
    console.error(`  ❌ Cannot reach ${baseUrl}`);
    console.error(`     Error: ${err}`);
    console.error("     Is your worker deployed? Check your Cloudflare dashboard.\n");
    return false;
  }
}

// ─── CLI Entry ───────────────────────────────────────────────────────────────

const command = process.argv[2] || "deploy";

console.log("╔══════════════════════════════════════╗");
console.log("║   Living Resume API — Deploy Tool    ║");
console.log("╚══════════════════════════════════════╝");

switch (command) {
  case "parse": {
    const ok = await parse();
    process.exit(ok ? 0 : 1);
    break;
  }

  case "verify": {
    const ok = await verify();
    process.exit(ok ? 0 : 1);
    break;
  }

  case "deploy":
  default: {
    // Full pipeline: parse → deploy → verify
    const parseOk = await parse();
    if (!parseOk) process.exit(1);

    const deployOk = await deploy();
    if (!deployOk) process.exit(1);

    const verifyOk = await verify();

    console.log("━━━ Done ━━━\n");
    if (verifyOk) {
      const config = loadConfig();
      console.log(`🎉 Your Living Resume API is live!`);
      console.log(`   ${`https://${config.worker_name}.workers.dev`}\n`);
    } else {
      console.log("⚠️  Deploy succeeded but some endpoints failed verification.");
      console.log("   Check the output above and try again.\n");
    }
    process.exit(verifyOk ? 0 : 1);
    break;
  }
}
