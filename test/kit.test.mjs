import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { DEFAULT_BASE_URL, ENDPOINTS, X402IntelClient, decodePaymentRequiredHeader } from "../src/index.mjs";
import { runCli } from "../bin/cli.mjs";
import { inferRiskLevel, runAction } from "../src/github-action.mjs";
import { x402DeepIntelPlugin } from "../integrations/elizaos/plugin.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function encodeB64Json(obj) {
  return Buffer.from(JSON.stringify(obj), "utf8").toString("base64");
}

test("decodePaymentRequiredHeader decodes x402 v2 Base USDC challenge", () => {
  const b64 = encodeB64Json({
    x402Version: 2,
    resource: { url: `${DEFAULT_BASE_URL}/v1/us/sec-edgar-filings` },
    accepts: [
      {
        network: "eip155:8453",
        asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
        payTo: "0x491fa9497e33e8513430755626b31ecb4802987e",
        amount: "60000",
      },
    ],
  });
  const decoded = decodePaymentRequiredHeader(b64);
  assert.equal(decoded.x402Version, 2);
  assert.equal(decoded.network, "eip155:8453");
  assert.equal(decoded.amount, "60000");
  assert.equal(decoded.usd, 0.06);
  assert.equal(decoded.payTo, "0x491fa9497e33e8513430755626b31ecb4802987e");
  assert.equal(decodePaymentRequiredHeader("not-valid"), null);
});

test("X402IntelClient passes X-Feed-Key and resolves typed endpoints", async () => {
  const seen = [];
  const mockFetch = async (url, init) => {
    seen.push({ url: String(url), headers: init.headers, method: init.method });
    return new Response(JSON.stringify({ ticker: "NVDA", filings: [{ form: "10-K" }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };

  const client = new X402IntelClient({ feedKey: "kpass_test_123", fetchImpl: mockFetch });
  const res = await client.secEdgarFilings({ ticker: "NVDA", limit: 3 });

  assert.equal(res.ok, true);
  assert.equal(res.status, 200);
  assert.equal(res.paid, true);
  assert.equal(res.data.ticker, "NVDA");
  assert.equal(seen[0].url, `${DEFAULT_BASE_URL}/v1/us/sec-edgar-filings?ticker=NVDA&limit=3`);
  assert.equal(seen[0].headers["X-Feed-Key"], "kpass_test_123");
});

test("X402IntelClient returns structured challenge402 then retries when paymentHeaderProvider signs", async () => {
  const challengeB64 = encodeB64Json({
    x402Version: 2,
    accepts: [{ network: "eip155:8453", payTo: "0x491f", amount: "70000" }],
  });

  let callCount = 0;
  const mockFetch = async (_url, init) => {
    callCount++;
    if (!init.headers["PAYMENT-SIGNATURE"]) {
      return new Response(JSON.stringify({ error: "Payment Required" }), {
        status: 402,
        headers: { "payment-required": challengeB64 },
      });
    }
    return new Response(JSON.stringify({ verdict: "safe" }), {
      status: 200,
      headers: { "payment-response": "settled_tx_hash" },
    });
  };

  const unpaidClient = new X402IntelClient({ fetchImpl: mockFetch });
  const unpaid = await unpaidClient.tokenDeepSecurity({ address: "0x123", chain: "base" });
  assert.equal(unpaid.ok, false);
  assert.equal(unpaid.status, 402);
  assert.equal(unpaid.challenge402.usd, 0.07);

  const paidClient = new X402IntelClient({
    fetchImpl: mockFetch,
    paymentHeaderProvider: async (ch) => {
      assert.equal(ch.usd, 0.07);
      return "signed_b64_sig";
    },
  });
  const paid = await paidClient.tokenDeepSecurity({ address: "0x123", chain: "base" });
  assert.equal(paid.ok, true);
  assert.equal(paid.paid, true);
  assert.equal(paid.paymentResponse, "settled_tx_hash");
  assert.equal(paid.data.verdict, "safe");
  assert.ok(callCount >= 3);
});

test("GitHub Action writes GITHUB_OUTPUT, GITHUB_STEP_SUMMARY, and respects fail_on_high_risk", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "x402-action-"));
  const outFile = path.join(tmpDir, "output.txt");
  const sumFile = path.join(tmpDir, "summary.md");
  fs.writeFileSync(outFile, "", "utf8");
  fs.writeFileSync(sumFile, "", "utf8");

  const mockFetch = async () =>
    new Response(JSON.stringify({ package: "lodash", critical_vulns: 2, score: 25 }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });

  const result = await runAction(
    {
      INPUT_CHECK: "oss-package-risk",
      INPUT_PARAMS_JSON: '{"name":"lodash","ecosystem":"npm"}',
      INPUT_FEED_KEY: "kpass_ci",
      INPUT_FAIL_ON_HIGH_RISK: "true",
      GITHUB_OUTPUT: outFile,
      GITHUB_STEP_SUMMARY: sumFile,
    },
    mockFetch,
  );

  assert.equal(result.exitCode, 1);
  assert.equal(result.riskLevel, "high");

  const outText = fs.readFileSync(outFile, "utf8");
  assert.match(outText, /status=200/);
  assert.match(outText, /risk_level=high/);

  const sumText = fs.readFileSync(sumFile, "utf8");
  assert.match(sumText, /oss-package-risk/);
  assert.match(sumText, /`high`/);

  assert.equal(inferRiskLevel({ status: 402 }), "payment_required");
});

test("CLI catalog command lists US endpoints cleanly", async () => {
  const code = await runCli(["catalog", "--category", "us"]);
  assert.equal(code, 0);
  assert.ok(Object.keys(ENDPOINTS).length >= 40);
});

test("ElizaOS plugin exposes 6 actions and handles 402 gracefully", async () => {
  assert.equal(x402DeepIntelPlugin.name, "x402-deep-intel");
  assert.equal(x402DeepIntelPlugin.actions.length, 6);

  const origFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: "402" }), {
      status: 402,
      headers: {
        "payment-required": encodeB64Json({
          x402Version: 2,
          accepts: [{ network: "eip155:8453", payTo: "0x491f", amount: "60000" }],
        }),
      },
    });

  try {
    let cbMsg = null;
    const secAction = x402DeepIntelPlugin.actions.find((a) => a.name === "GET_SEC_FILINGS");
    const out = await secAction.handler(null, { content: { text: "Check AAPL" } }, null, null, async (m) => {
      cbMsg = m;
    });
    assert.equal(out.success, false);
    assert.match(cbMsg.text, /\$0\.06 USDC/);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("n8n workflow JSON templates are valid with trigger, httpRequest, and X-Feed-Key header", () => {
  const n8nDir = path.join(ROOT, "integrations", "n8n");
  const files = fs.readdirSync(n8nDir).filter((f) => f.endsWith(".json"));
  assert.equal(files.length, 3);
  for (const f of files) {
    const wf = JSON.parse(fs.readFileSync(path.join(n8nDir, f), "utf8"));
    assert.ok(Array.isArray(wf.nodes) && wf.nodes.length >= 4, `${f} has nodes`);
    assert.ok(wf.connections && typeof wf.connections === "object", `${f} has connections`);
    const raw = JSON.stringify(wf);
    assert.match(raw, /kirill-x402-api-hub\.srbrkirill\.workers\.dev/);
    assert.match(raw, /X-Feed-Key/);
  }
});
