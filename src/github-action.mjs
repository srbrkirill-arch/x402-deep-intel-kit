import fs from "node:fs";
import { DEFAULT_BASE_URL, X402IntelClient } from "./index.mjs";

const CHECK_ROUTES = {
  "feeds-preview": "/v1/feeds/preview",
  "oss-package-risk": "/v1/intel/oss-package-risk",
  "cisa-kev-exploits": "/v1/intel/cisa-kev-exploits",
  "prompt-injection-scan": "/v1/niche/prompt-injection-scan",
  "email-auth-deep": "/v1/niche/email-auth-deep",
  "token-deep-security": "/v1/intel/token-deep-security",
  "sec-edgar-filings": "/v1/us/sec-edgar-filings",
};

export function inferRiskLevel(res) {
  if (res.status === 402) return "payment_required";
  if (!res.ok || !res.data || typeof res.data !== "object") return "error";

  const d = res.data;
  if (d.verdict === "malicious" || d.is_honeypot === true || d.risk_level === "critical" || d.risk_level === "high") {
    return "high";
  }
  if ((d.known_exploited_count || 0) > 0 || (d.critical_vulns || 0) > 0 || (d.findings_count || 0) > 0) {
    return "high";
  }
  if (typeof d.score === "number" && d.score < 50) return "medium";
  return "low";
}

function writeGitHubOutput(outputPath, map) {
  if (!outputPath) return;
  const lines = [];
  for (const [key, val] of Object.entries(map)) {
    const strVal = String(val ?? "");
    if (strVal.includes("\n")) {
      const delim = `__X402_${key.toUpperCase()}__`;
      lines.push(`${key}<<${delim}`, strVal, delim);
    } else {
      lines.push(`${key}=${strVal}`);
    }
  }
  fs.appendFileSync(outputPath, lines.join("\n") + "\n", "utf8");
}

function appendStepSummary(summaryPath, info) {
  if (!summaryPath) return;
  const md = [
    `### x402 Deep Intel Check: \`${info.check}\``,
    "",
    "| Field | Value |",
    "| :--- | :--- |",
    `| **Endpoint** | \`${info.route}\` |`,
    `| **HTTP Status** | \`${info.status}\` |`,
    `| **Risk Level** | \`${info.riskLevel}\` |`,
    `| **402 Price (USD)** | ${info.paymentUsd !== null ? `\`$${info.paymentUsd}\`` : "N/A (paid or free)"} |`,
    "",
    info.status === 402
      ? "> **Note:** This check requires an `X-Feed-Key` (`feed_key` input) or x402 USDC payment. Mint a pass at `POST /v1/feeds/pass` or run free `check: feeds-preview`."
      : "",
    "",
  ].filter(Boolean).join("\n");
  fs.appendFileSync(summaryPath, md + "\n", "utf8");
}

export async function runAction(env = process.env, fetchImpl = globalThis.fetch) {
  const check = (env.INPUT_CHECK || "feeds-preview").trim();
  const route = CHECK_ROUTES[check];
  if (!route) {
    throw new Error(`Unsupported check '${check}'. Allowed: ${Object.keys(CHECK_ROUTES).join(", ")}`);
  }

  let params = {};
  if (env.INPUT_PARAMS_JSON && env.INPUT_PARAMS_JSON.trim()) {
    params = JSON.parse(env.INPUT_PARAMS_JSON);
  }

  const baseUrl = env.INPUT_BASE_URL || DEFAULT_BASE_URL;
  const feedKey = env.INPUT_FEED_KEY || "";
  const failOnHighRisk = String(env.INPUT_FAIL_ON_HIGH_RISK || "false").toLowerCase() === "true";

  const client = new X402IntelClient({ baseUrl, feedKey, fetchImpl });
  const res = await client.call(route, { query: params });
  const riskLevel = inferRiskLevel(res);
  const paymentUsd = res.challenge402?.usd ?? null;

  writeGitHubOutput(env.GITHUB_OUTPUT, {
    status: res.status,
    risk_level: riskLevel,
    payment_required_usd: paymentUsd === null ? "" : String(paymentUsd),
    result_json: JSON.stringify(res.data ?? {}),
  });

  appendStepSummary(env.GITHUB_STEP_SUMMARY, {
    check,
    route,
    status: res.status,
    riskLevel,
    paymentUsd,
  });

  if (failOnHighRisk && riskLevel === "high") {
    return { exitCode: 1, res, riskLevel };
  }
  return { exitCode: 0, res, riskLevel };
}

const isMain = import.meta.url === `file://${process.argv[1]?.replace(/\\/g, "/")}` ||
  process.argv[1]?.endsWith("github-action.mjs");

if (isMain) {
  runAction().then(({ exitCode }) => process.exit(exitCode)).catch((err) => {
    console.error("Action failed:", err.message || err);
    process.exit(1);
  });
}
