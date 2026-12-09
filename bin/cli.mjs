#!/usr/bin/env node
import { DEFAULT_BASE_URL, ENDPOINTS, X402IntelClient } from "../src/index.mjs";

function printHelp() {
  console.log(`x402-intel — CLI for Kirill x402 API Hub (45 pay-per-call USA, China, Deep Intel & Live Feeds)

Usage:
  x402-intel preview [--base-url <url>]
  x402-intel catalog [--category us|cn|intel|feeds|core|state|oracle|free]
  x402-intel pass-status --feed-key <kpass_...>
  x402-intel call <alias-or-path> [--<param> <value> ...] [--feed-key <kpass_...>] [--payment-signature <b64>] [--method GET|POST] [--body '<json>'] [--base-url <url>]

Examples:
  x402-intel preview
  x402-intel catalog --category us
  x402-intel call sec-edgar --ticker NVDA --limit 3
  x402-intel call oss-package-risk --name lodash --ecosystem npm --feed-key kpass_...
`);
}

export function parseArgs(argv) {
  const args = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") {
      flags.help = true;
    } else if (a.startsWith("--")) {
      const eq = a.indexOf("=");
      if (eq !== -1) {
        flags[a.slice(2, eq)] = a.slice(eq + 1);
      } else {
        const next = argv[i + 1];
        if (next !== undefined && !next.startsWith("--")) {
          flags[a.slice(2)] = next;
          i++;
        } else {
          flags[a.slice(2)] = true;
        }
      }
    } else {
      args.push(a);
    }
  }
  return { args, flags };
}

export async function runCli(argv = process.argv.slice(2)) {
  const { args, flags } = parseArgs(argv);
  const cmd = args[0] || "help";

  if (flags.help || cmd === "help" || cmd === "--help") {
    printHelp();
    return 0;
  }

  const baseUrl = flags["base-url"] || process.env.X402_BASE_URL || DEFAULT_BASE_URL;
  const feedKey = flags["feed-key"] || process.env.X402_FEED_KEY || "";
  const paymentSig = flags["payment-signature"] || process.env.X402_PAYMENT_SIGNATURE || "";

  const client = new X402IntelClient({
    baseUrl,
    feedKey,
    paymentHeaderProvider: paymentSig ? async () => paymentSig : null,
  });

  if (cmd === "catalog") {
    const catFilter = typeof flags.category === "string" ? flags.category.toLowerCase() : null;
    const rows = Object.entries(ENDPOINTS)
      .filter(([, meta]) => !catFilter || meta.category === catFilter)
      .map(([alias, meta]) => ({ alias, ...meta }));
    console.log(JSON.stringify({ baseUrl, count: rows.length, endpoints: rows }, null, 2));
    return 0;
  }

  if (cmd === "preview") {
    const res = await client.feedsPreview();
    console.log(JSON.stringify(res, null, 2));
    return res.ok ? 0 : 1;
  }

  if (cmd === "pass-status") {
    if (!feedKey) {
      console.error("Missing --feed-key (or X402_FEED_KEY env).");
      return 1;
    }
    const res = await client.feedPassStatus(feedKey);
    console.log(JSON.stringify(res, null, 2));
    return res.ok ? 0 : 1;
  }

  if (cmd === "call") {
    const target = args[1];
    if (!target) {
      console.error("Missing <alias-or-path>. Run `x402-intel catalog` to see aliases.");
      return 1;
    }
    const reserved = new Set(["base-url", "feed-key", "payment-signature", "method", "body", "help"]);
    const query = {};
    for (const [k, v] of Object.entries(flags)) {
      if (!reserved.has(k)) {
        query[k.replace(/-/g, "_")] = v === true ? "true" : String(v);
      }
    }
    let body;
    if (typeof flags.body === "string") {
      try {
        body = JSON.parse(flags.body);
      } catch {
        console.error("Invalid JSON passed to --body");
        return 1;
      }
    }
    const res = await client.call(target, {
      method: typeof flags.method === "string" ? flags.method : undefined,
      query,
      body,
    });
    console.log(JSON.stringify(res, null, 2));
    return res.ok || res.status === 402 ? 0 : 1;
  }

  console.error(`Unknown command: ${cmd}`);
  printHelp();
  return 1;
}

const isMain = import.meta.url === `file://${process.argv[1]?.replace(/\\/g, "/")}` ||
  process.argv[1]?.endsWith("cli.mjs");

if (isMain) {
  runCli().then((code) => process.exit(code)).catch((err) => {
    console.error("CLI error:", err.message || err);
    process.exit(1);
  });
}
