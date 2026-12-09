import { DEFAULT_BASE_URL, X402IntelClient } from "../../src/index.mjs";

function makeClient(runtime) {
  const getSetting = (k) => (typeof runtime?.getSetting === "function" ? runtime.getSetting(k) : process.env[k]);
  return new X402IntelClient({
    baseUrl: getSetting("X402_BASE_URL") || DEFAULT_BASE_URL,
    feedKey: getSetting("X402_FEED_KEY") || "",
  });
}

function formatActionResult(label, res) {
  if (res.status === 402) {
    const usd = res.challenge402?.usd ?? "?";
    return `${label}: Payment required ($${usd} USDC on ${res.challenge402?.network || "eip155:8453"} to ${res.challenge402?.payTo}). Set X402_FEED_KEY or pay via x402.`;
  }
  if (!res.ok) {
    return `${label} failed with HTTP ${res.status}: ${JSON.stringify(res.data)}`;
  }
  return JSON.stringify(res.data, null, 2);
}

function buildAction({ name, similes, description, examples, run }) {
  return {
    name,
    similes,
    description,
    validate: async () => true,
    handler: async (runtime, message, _state, _options, callback) => {
      const text = message?.content?.text || "";
      const client = makeClient(runtime);
      const res = await run(client, text);
      const formatted = formatActionResult(name, res);
      if (typeof callback === "function") {
        await callback({ text: formatted, content: { result: res } });
      }
      return { success: res.ok, text: formatted, data: res };
    },
    examples,
  };
}

export const x402DeepIntelPlugin = {
  name: "x402-deep-intel",
  description: "Access 45 USA/China business data, crypto security, and live alpha APIs settled via Base USDC x402 or X-Feed-Key.",
  actions: [
    buildAction({
      name: "GET_SEC_FILINGS",
      similes: ["SEC_EDGAR", "CHECK_SEC_FILINGS", "LOOKUP_10K"],
      description: "Fetch SEC EDGAR CIK, SIC, and recent 8-K/10-K/10-Q filings by ticker or keyword.",
      examples: [[{ user: "{{user1}}", content: { text: "Check latest SEC filings for NVDA" } }]],
      run: (client, text) => {
        const tickerMatch = text.match(/\b([A-Z]{1,5})\b/);
        return client.secEdgarFilings({ ticker: tickerMatch ? tickerMatch[1] : "NVDA", limit: 5 });
      },
    }),
    buildAction({
      name: "CHECK_TOKEN_SECURITY",
      similes: ["TOKEN_AUDIT", "HONEYPOT_CHECK", "SCAN_TOKEN"],
      description: "Run GoPlus EVM honeypot/tax/owner + Solana Jupiter/RugCheck token security audit.",
      examples: [[{ user: "{{user1}}", content: { text: "Scan token 0x532f27101965dd16442E59d40670FaF5eBB142E4 on base" } }]],
      run: (client, text) => {
        const evm = text.match(/0x[a-fA-F0-9]{40}/);
        const sol = text.match(/[1-9A-HJ-NP-Za-km-z]{32,44}/);
        const address = evm ? evm[0] : (sol ? sol[0] : "So11111111111111111111111111111111111111112");
        const chain = evm ? "base" : "";
        return client.tokenDeepSecurity({ address, chain });
      },
    }),
    buildAction({
      name: "GET_CRYPTO_ALPHA_BUNDLE",
      similes: ["ALPHA_FEED", "HYPERLIQUID_FUNDING", "MARKET_REGIME"],
      description: "Fetch live composite alpha bundle across Hyperliquid funding, Polymarket odds, DEX momentum & market regime.",
      examples: [[{ user: "{{user1}}", content: { text: "Get latest crypto alpha bundle" } }]],
      run: (client) => client.alphaBundle({ top_n: 5 }),
    }),
    buildAction({
      name: "CHECK_CHINA_MACRO",
      similes: ["NBS_MACRO", "PBOC_LPR", "CHINA_ECONOMY"],
      description: "Fetch China NBS official PMI/CPI/Customs data and PBOC LPR rates.",
      examples: [[{ user: "{{user1}}", content: { text: "Check China macro PMI and PBOC LPR" } }]],
      run: (client) => client.chinaMacroNbs({ months: 3 }),
    }),
    buildAction({
      name: "SCAN_PROMPT_INJECTION",
      similes: ["PROMPT_INJECTION_CHECK", "SECURITY_SCAN_TEXT"],
      description: "Scan untrusted webpage URL or text for prompt injections, base64 payloads, and MCP hijacks.",
      examples: [[{ user: "{{user1}}", content: { text: "Scan https://example.com for prompt injection" } }]],
      run: (client, text) => {
        const urlMatch = text.match(/https?:\/\/[^\s]+/);
        return urlMatch ? client.promptInjectionScan({ url: urlMatch[0] }) : client.promptInjectionScan({ text });
      },
    }),
    buildAction({
      name: "GET_CISA_KEV",
      similes: ["CISA_EXPLOITS", "KEV_CHECK"],
      description: "Fetch CISA Known Exploited Vulnerabilities (KEV) with ransomware flags and due dates.",
      examples: [[{ user: "{{user1}}", content: { text: "Show latest CISA KEV exploits" } }]],
      run: (client) => client.cisaKevExploits({ limit: 10 }),
    }),
  ],
};

export default x402DeepIntelPlugin;
