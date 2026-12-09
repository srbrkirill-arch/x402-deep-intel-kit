# x402 Deep Intel Kit

Zero-dependency Node.js SDK, CLI, GitHub Action, n8n workflows, OpenClaw/Cursor `SKILL.md`, and ElizaOS plugin for **Kirill x402 API Hub** — 45 pay-per-call business data, crypto security, and live alpha APIs settled on Base USDC (`eip155:8453`) via HTTP `x402 v2`, prepaid `X-Feed-Key` pass, or Bitcoin `L402`.

- **Live Endpoint:** `https://kirill-x402-api-hub.srbrkirill.workers.dev`
- **Free Signal Preview:** `GET /v1/feeds/preview`
- **Streamable HTTP MCP (43 tools):** `https://kirill-x402-api-hub.srbrkirill.workers.dev/mcp`
- **OpenAPI 3.1 Spec:** `https://kirill-x402-api-hub.srbrkirill.workers.dev/openapi.json`
- **x402scan Explorer:** `https://www.x402scan.com/server/be7af0a2-a824-4805-83c1-2f37100d1cbb`

---

## 1. CLI & `npx` Quickstart

Run directly without installing:

```bash
# Free signal preview (Hyperliquid funding, Polymarket, DEX, Macro Regime, Recalls)
npx github:srbrkirill-arch/x402-deep-intel-kit preview

# Browse all 45 routes (filter by us, cn, intel, feeds, core, state, oracle)
npx github:srbrkirill-arch/x402-deep-intel-kit catalog --category us

# Call any endpoint (returns structured 402 quote if unpaid, or 200 JSON with --feed-key)
npx github:srbrkirill-arch/x402-deep-intel-kit call sec-edgar --ticker NVDA --limit 3
npx github:srbrkirill-arch/x402-deep-intel-kit call oss-package-risk --name lodash --ecosystem npm --feed-key "$X402_FEED_KEY"
```

---

## 2. Node.js SDK

```bash
npm install github:srbrkirill-arch/x402-deep-intel-kit
```

```js
import { X402IntelClient } from "@srbrkirill-arch/x402-deep-intel";

const client = new X402IntelClient({
  feedKey: process.env.X402_FEED_KEY, // optional prepaid X-Feed-Key pass
  // Or supply an automatic x402 EIP-3009 signer callback:
  // paymentHeaderProvider: async (challenge, req) => signBaseUsdc(challenge),
});

// Free preview ($0.00)
const preview = await client.feedsPreview();

// Typed methods for US, China, Deep Intel & Alpha Feeds
const sec = await client.secEdgarFilings({ ticker: "NVDA", forms: "8-K,10-K", limit: 5 });
const chinaMacro = await client.chinaMacroNbs({ months: 3 });
const tokenAudit = await client.tokenDeepSecurity({
  address: "0x532f27101965dd16442E59d40670FaF5eBB142E4",
  chain: "base",
});
const cisaKev = await client.cisaKevExploits({ limit: 10 });
```

If an endpoint is called without `feedKey` or `paymentHeaderProvider`, `client.call()` does not throw — it returns `{ ok: false, status: 402, challenge402: { usd, amount, payTo, network, accepts } }`.

---

## 3. GitHub Action (`CI/CD Security & Market Gate`)

Add automated dependency CVE (`OSV.dev`), CISA KEV, prompt-injection, or SPF/DMARC checks to any workflow:

```yaml
name: Deep Intel Security Gate
on: [pull_request, workflow_dispatch]

jobs:
  intel-check:
    runs-on: ubuntu-latest
    steps:
      - name: Check package CVE & supply-chain risk
        uses: srbrkirill-arch/x402-deep-intel-kit@v1
        with:
          check: oss-package-risk
          params_json: '{"name":"lodash","ecosystem":"npm"}'
          feed_key: ${{ secrets.X402_FEED_KEY }}
          fail_on_high_risk: "true"
```

Supported `check` values: `feeds-preview` (free), `oss-package-risk`, `cisa-kev-exploits`, `prompt-injection-scan`, `email-auth-deep`, `token-deep-security`, `sec-edgar-filings`.

---

## 4. n8n Workflow Templates

Import any JSON file from [`integrations/n8n/`](./integrations/n8n/) directly into n8n (**Workflows -> Import from File**):

- [`us-china-macro-sec-digest.json`](./integrations/n8n/us-china-macro-sec-digest.json) — daily SEC EDGAR + China NBS Macro/PBOC LPR digest.
- [`crypto-alpha-funding-polymarket.json`](./integrations/n8n/crypto-alpha-funding-polymarket.json) — 4h Hyperliquid funding APR & Polymarket arb monitor.
- [`security-cve-token-guard.json`](./integrations/n8n/security-cve-token-guard.json) — 12h CISA KEV + Base token deep-security alert flow.

Set `X402_FEED_KEY` and `WEBHOOK_ALERT_URL` in your n8n environment variables.

---

## 5. OpenClaw / Cursor / Antigravity Skill & MCP

Copy [`skills/x402-deep-intel/SKILL.md`](./skills/x402-deep-intel/SKILL.md) into your workspace skills folder, or connect directly over Streamable HTTP MCP:

```json
{
  "mcpServers": {
    "kirill-x402-api-hub": {
      "type": "streamable-http",
      "url": "https://kirill-x402-api-hub.srbrkirill.workers.dev/mcp"
    }
  }
}
```

---

## 6. ElizaOS Plugin

```js
import { x402DeepIntelPlugin } from "@srbrkirill-arch/x402-deep-intel/elizaos";

// Add `x402DeepIntelPlugin` to your agent character plugins array.
// Exposed actions: GET_SEC_FILINGS, CHECK_TOKEN_SECURITY, GET_CRYPTO_ALPHA_BUNDLE,
// CHECK_CHINA_MACRO, SCAN_PROMPT_INJECTION, GET_CISA_KEV.
```

---

## Payment Model (0% KYC, Zero API Key Signup)

1. **x402 v2 (Pay-Per-Call):** Sign EIP-3009 USDC (`$0.01`–`$0.10`) on Base Mainnet (`eip155:8453`) via `PAYMENT-SIGNATURE`.
2. **Prepaid Agent Feed Pass:** Mint bulk credits once (`POST /v1/feeds/pass`, `starter=$0.25/25`, `pro=$1.00/150`, `whale=$5.00/1000`) and reuse `X-Feed-Key` across CI, n8n, and scripts.

Companion MCP stdio client: [srbrkirill-arch/sitepulse-x402-mcp](https://github.com/srbrkirill-arch/sitepulse-x402-mcp).
