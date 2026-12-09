/**
 * Zero-dependency SDK for Kirill x402 API Hub (45 pay-per-call USA, China, Deep Intel,
 * Live Feeds & Core Security/Web APIs settled via Base Mainnet USDC x402 v2 or X-Feed-Key).
 */

export const DEFAULT_BASE_URL = "https://kirill-x402-api-hub.srbrkirill.workers.dev";

export const ENDPOINTS = {
  // Free discovery & preview
  "health": { path: "/health", method: "GET", category: "free", priceUsd: 0, description: "Hub health, pricing summary & full endpoint catalog" },
  "feeds-catalog": { path: "/v1/feeds", method: "GET", category: "free", priceUsd: 0, description: "Structured catalog of 10 live data feeds" },
  "feeds-preview": { path: "/v1/feeds/preview", method: "GET", category: "free", priceUsd: 0, description: "Free redacted signal preview across Hyperliquid, Polymarket, DEX, Regime & Recalls" },

  // 5 USA Deep Data
  "sec-edgar": { path: "/v1/us/sec-edgar-filings", method: "GET", category: "us", priceUsd: 0.06, description: "SEC EDGAR CIK, SIC, 8-K/10-K/10-Q filings & EFTS full-text search" },
  "federal-contracts": { path: "/v1/us/federal-contracts", method: "GET", category: "us", priceUsd: 0.07, description: "USASpending.gov prime federal contract awards & top recipients" },
  "clinical-trials": { path: "/v1/us/clinical-trials-pipeline", method: "GET", category: "us", priceUsd: 0.06, description: "ClinicalTrials.gov v2 sponsors, phases, enrollment & completion dates" },
  "treasury-fed": { path: "/v1/us/treasury-fed-rates", method: "GET", category: "us", priceUsd: 0.03, description: "NY Fed SOFR/EFFR/OBFR rates & US Treasury yield curve / debt" },
  "nhtsa-safety": { path: "/v1/us/nhtsa-vehicle-safety", method: "GET", category: "us", priceUsd: 0.05, description: "NHTSA vehicle safety recalls, complaints & crash ratings" },

  // 5 China Deep Data
  "china-macro": { path: "/v1/cn/macro-nbs-pulse", method: "GET", category: "cn", priceUsd: 0.06, description: "China NBS PMI/Customs/CPI series & PBOC 1Y/5Y LPR rates" },
  "china-ashare": { path: "/v1/cn/ashare-northbound-flows", method: "GET", category: "cn", priceUsd: 0.06, description: "China A-share turnover leaders & Stock Connect Northbound flows" },
  "hkex-filings": { path: "/v1/cn/hkex-filings-radar", method: "GET", category: "cn", priceUsd: 0.07, description: "HKEXnews recent English corporate announcements & disclosures" },
  "china-export-controls": { path: "/v1/cn/export-controls-entity", method: "GET", category: "cn", priceUsd: 0.07, description: "US BIS export-control notices & SEC 20-F/6-K China ADR filings" },
  "china-comtrade": { path: "/v1/cn/trade-comtrade-lei", method: "GET", category: "cn", priceUsd: 0.07, description: "UN Comtrade HS-code flows & GLEIF Legal Entity Identifiers" },

  // 10 Deep Intel
  "token-deep-security": { path: "/v1/intel/token-deep-security", method: "GET", category: "intel", priceUsd: 0.07, description: "GoPlus EVM honeypot/tax/owner + Solana Jupiter v2 & RugCheck grade" },
  "wallet-threat": { path: "/v1/intel/wallet-threat-screen", method: "GET", category: "intel", priceUsd: 0.06, description: "GoPlus EVM wallet phishing/sanctions/malicious check + RPC balance/nonce" },
  "stablecoin-flows": { path: "/v1/intel/stablecoin-peg-flows", method: "GET", category: "intel", priceUsd: 0.02, description: "Stablecoin peg deviations (bps) & 1d/7d/30d net mint-burn capital flows" },
  "cisa-kev": { path: "/v1/intel/cisa-kev-exploits", method: "GET", category: "intel", priceUsd: 0.05, description: "CISA Known Exploited Vulnerabilities (KEV) with ransomware flags & due dates" },
  "oss-package-risk": { path: "/v1/intel/oss-package-risk", method: "GET", category: "intel", priceUsd: 0.05, description: "OSV.dev CVEs + npm/PyPI downloads & maintainer supply-chain risk" },
  "company-kyb": { path: "/v1/intel/company-kyb-lei", method: "GET", category: "intel", priceUsd: 0.06, description: "GLEIF global Legal Entity Identifier (LEI) corporate KYB verification" },
  "domain-rdap": { path: "/v1/intel/domain-rdap-intel", method: "GET", category: "intel", priceUsd: 0.04, description: "Authoritative RDAP registrar, domain age, DNSSEC & DoH NS/MX trust intel" },
  "wp-plugin": { path: "/v1/intel/wp-plugin-ecosystem", method: "GET", category: "intel", priceUsd: 0.05, description: "WordPress.org active installs, 1-star pain ratio & M&A signal" },
  "github-hn": { path: "/v1/intel/github-hn-traction", method: "GET", category: "intel", priceUsd: 0.05, description: "GitHub repo velocity + Hacker News developer traction score" },
  "global-fx": { path: "/v1/intel/global-fx-macro", method: "GET", category: "intel", priceUsd: 0.02, description: "Spot + 30d FX changes + US SOFR vs China PBOC LPR rate spread" },

  // 10 Live Data Feeds + Pass
  "hyperliquid-funding": { path: "/v1/feeds/hyperliquid-funding", method: "GET", category: "feeds", priceUsd: 0.02, description: "Hyperliquid perp funding APR, Binance/Bybit spreads, OI & squeeze scores" },
  "polymarket-alpha": { path: "/v1/feeds/polymarket-alpha", method: "GET", category: "feeds", priceUsd: 0.02, description: "Polymarket active odds, YES+NO arb gaps & annualized expiry yield" },
  "dex-momentum": { path: "/v1/feeds/dex-momentum", method: "GET", category: "feeds", priceUsd: 0.02, description: "Risk-scored Base & Solana trending DEX pools with rug-risk score" },
  "market-regime": { path: "/v1/feeds/market-regime", method: "GET", category: "feeds", priceUsd: 0.01, description: "Composite Crypto Market Regime (Fear & Greed + HL funding + chain TVLs)" },
  "regulatory-recalls": { path: "/v1/feeds/regulatory-recalls", method: "GET", category: "feeds", priceUsd: 0.05, description: "Pre-publication US Federal Register filings & US CPSC product recalls" },
  "x402-demand-pulse": { path: "/v1/feeds/x402-demand-pulse", method: "GET", category: "feeds", priceUsd: 0.05, description: "Anonymized x402 agent economy demand pulse & unmet route signals" },
  "alpha-bundle": { path: "/v1/feeds/alpha-bundle", method: "GET", category: "feeds", priceUsd: 0.08, description: "All-in-one composite bundle across Hyperliquid, Polymarket, DEX, Regime & Bounties" },
  "feeds-archive": { path: "/v1/feeds/archive", method: "GET", category: "feeds", priceUsd: 0.05, description: "48h hourly historical snapshots for Hyperliquid, Polymarket, DEX & Regime" },
  "audit-dataset": { path: "/v1/feeds/audit-dataset", method: "GET", category: "feeds", priceUsd: 0.10, description: "Curated filtered dataset of 101 US Top B2B/consumer domains" },
  "bounty-opportunities": { path: "/v1/feeds/bounty-opportunities", method: "GET", category: "feeds", priceUsd: 0.05, description: "Prompt-injection-vetted GitHub open bounty feed" },
  "feeds-pass": { path: "/v1/feeds/pass", method: "POST", category: "feeds", priceUsd: 0.25, description: "Mint Prepaid Agent Feed Pass (starter=$0.25/25, pro=$1/150, whale=$5/1000 calls)" },

  // Core Security / Parsing / Sales / State / Oracle
  "read-markdown": { path: "/v1/read/markdown", method: "GET", category: "core", priceUsd: 0.01, description: "HTML-to-Markdown webpage reader" },
  "extract-contacts": { path: "/v1/extract/contacts", method: "GET", category: "core", priceUsd: 0.01, description: "Public & obfuscated email, phone, role & social links extractor" },
  "extract-schema": { path: "/v1/extract/schema", method: "GET", category: "core", priceUsd: 0.01, description: "OpenGraph, canonical, hreflang, JSON-LD & product offers extractor" },
  "redirect-trace": { path: "/v1/network/redirect-trace", method: "GET", category: "core", priceUsd: 0.01, description: "SSRF-safe HTTP redirect hop tracer" },
  "ai-text-audit": { path: "/v1/niche/ai-text-audit", method: "GET", category: "core", priceUsd: 0.05, description: "AI-writing tells, sentence burstiness & rewrite guide" },
  "prompt-injection-scan": { path: "/v1/niche/prompt-injection-scan", method: "GET", category: "core", priceUsd: 0.08, description: "Indirect prompt-injection, base64 payload & MCP hijack scanner" },
  "llms-txt-audit": { path: "/v1/niche/llms-txt-audit", method: "GET", category: "core", priceUsd: 0.06, description: "AI-Agent Readiness audit (llms.txt, agent.json & AI crawlers)" },
  "token-risk-check": { path: "/v1/niche/token-risk-check", method: "GET", category: "core", priceUsd: 0.07, description: "DEX liquidity + GoPlus honeypot/tax + Solana Jupiter/RugCheck audit" },
  "email-auth-deep": { path: "/v1/niche/email-auth-deep", method: "GET", category: "core", priceUsd: 0.06, description: "Recursive RFC 7208 SPF lookup audit, DMARC & MTA-STS" },
  "pricing-page-extract": { path: "/v1/sales/pricing-page-extract", method: "GET", category: "core", priceUsd: 0.07, description: "SaaS pricing tiers, model type, min/max/median USD & discounts" },
  "tech-stack-detect": { path: "/v1/sales/tech-stack-detect", method: "GET", category: "core", priceUsd: 0.06, description: "Frontend, CRM, analytics, payments & DNS verification detector" },
  "state-memory": { path: "/v1/state/memory", method: "POST", category: "state", priceUsd: 0.02, description: "Store agent JSON/Markdown artifact in Cloudflare KV up to 30 days" },
  "state-watch": { path: "/v1/state/watch", method: "POST", category: "state", priceUsd: 0.05, description: "Schedule 5-min Cron URL/pricing/security change watcher with webhook" },
  "oracle-attest": { path: "/v1/oracle/attest", method: "POST", category: "oracle", priceUsd: 0.03, description: "Ed25519 + JWS signed web/DNS/security attestation" },
};

/**
 * Decode a base64 `PAYMENT-REQUIRED` header returned by an x402 v2 server.
 * @param {string | null | undefined} headerValue
 * @returns {object | null}
 */
export function decodePaymentRequiredHeader(headerValue) {
  if (!headerValue || typeof headerValue !== "string") return null;
  try {
    const jsonStr = Buffer.from(headerValue.trim(), "base64").toString("utf8");
    const parsed = JSON.parse(jsonStr);
    const accept = Array.isArray(parsed.accepts) ? parsed.accepts[0] || null : null;
    const rawAmount = accept?.amount ?? null;
    const usd = rawAmount !== null && /^\d+$/.test(String(rawAmount))
      ? Number(rawAmount) / 1_000_000
      : null;
    return {
      x402Version: parsed.x402Version ?? 2,
      resource: parsed.resource ?? null,
      accepts: parsed.accepts ?? [],
      network: accept?.network ?? null,
      asset: accept?.asset ?? null,
      payTo: accept?.payTo ?? null,
      amount: rawAmount,
      usd,
      extensions: parsed.extensions ?? null,
      raw: parsed,
    };
  } catch {
    return null;
  }
}

function normalizeBaseUrl(url) {
  return String(url || DEFAULT_BASE_URL).replace(/\/+$/, "");
}

function buildUrl(baseUrl, routePath, query) {
  const cleanPath = routePath.startsWith("/") ? routePath : `/${routePath}`;
  const u = new URL(`${baseUrl}${cleanPath}`);
  if (query && typeof query === "object") {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null && v !== "") {
        u.searchParams.set(k, String(v));
      }
    }
  }
  return u.toString();
}

export class X402IntelClient {
  /**
   * @param {object} [options]
   * @param {string} [options.baseUrl]
   * @param {string} [options.feedKey]
   * @param {(challenge: object, reqMeta: object) => Promise<string | { headerName?: string, headerValue: string } | null>} [options.paymentHeaderProvider]
   * @param {typeof fetch} [options.fetchImpl]
   * @param {number} [options.timeoutMs]
   */
  constructor(options = {}) {
    this.baseUrl = normalizeBaseUrl(options.baseUrl);
    this.feedKey = options.feedKey || "";
    this.paymentHeaderProvider = typeof options.paymentHeaderProvider === "function"
      ? options.paymentHeaderProvider
      : null;
    this.fetchImpl = options.fetchImpl || globalThis.fetch;
    this.timeoutMs = Number.isFinite(options.timeoutMs) ? options.timeoutMs : 25_000;
  }

  /**
   * Execute a request against any Kirill x402 API Hub path or alias.
   * Supports prepaid `X-Feed-Key` or dynamic `x402` payment via `paymentHeaderProvider`.
   */
  async call(pathOrAlias, options = {}) {
    const resolved = ENDPOINTS[pathOrAlias] || null;
    const routePath = resolved ? resolved.path : pathOrAlias;
    const method = (options.method || resolved?.method || "GET").toUpperCase();
    const url = buildUrl(this.baseUrl, routePath, method === "GET" ? options.query : options.query);
    const activeFeedKey = options.feedKey ?? this.feedKey;

    const makeHeaders = (extra = {}) => {
      const h = {
        Accept: "application/json",
        "User-Agent": "x402-deep-intel-kit/1.0.0",
        ...extra,
      };
      if (activeFeedKey) h["X-Feed-Key"] = activeFeedKey;
      if (method !== "GET" && method !== "HEAD") {
        h["Content-Type"] = "application/json";
      }
      return h;
    };

    const bodyStr = method !== "GET" && method !== "HEAD" && options.body !== undefined
      ? (typeof options.body === "string" ? options.body : JSON.stringify(options.body))
      : undefined;

    const doFetch = async (extraHeaders = {}) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      try {
        return await this.fetchImpl(url, {
          method,
          headers: makeHeaders(extraHeaders),
          body: bodyStr,
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timer);
      }
    };

    let res = await doFetch();
    let paymentResponse = res.headers.get("payment-response") || res.headers.get("x-payment-response") || null;

    if (res.status === 402) {
      const challengeHeader = res.headers.get("payment-required");
      const challengeBody = await res.json().catch(() => null);
      const decoded = decodePaymentRequiredHeader(challengeHeader) || {
        x402Version: challengeBody?.x402Version ?? 2,
        accepts: challengeBody?.accepts ?? [],
        network: challengeBody?.accepts?.[0]?.network ?? null,
        asset: challengeBody?.accepts?.[0]?.asset ?? null,
        payTo: challengeBody?.accepts?.[0]?.payTo ?? null,
        amount: challengeBody?.accepts?.[0]?.amount ?? null,
        usd: challengeBody?.accepts?.[0]?.amount ? Number(challengeBody.accepts[0].amount) / 1_000_000 : null,
        extensions: challengeBody?.extensions ?? null,
        raw: challengeBody,
      };

      if (this.paymentHeaderProvider) {
        const provided = await this.paymentHeaderProvider(decoded, { url, routePath, method, query: options.query, body: options.body });
        if (provided) {
          const headerName = typeof provided === "string" ? "PAYMENT-SIGNATURE" : (provided.headerName || "PAYMENT-SIGNATURE");
          const headerValue = typeof provided === "string" ? provided : provided.headerValue;
          if (headerValue) {
            res = await doFetch({ [headerName]: headerValue });
            paymentResponse = res.headers.get("payment-response") || res.headers.get("x-payment-response") || null;
          }
        }
      }

      if (res.status === 402) {
        return {
          ok: false,
          status: 402,
          paid: false,
          url,
          data: challengeBody,
          paymentResponse: null,
          challenge402: decoded,
        };
      }
    }

    const text = await res.text();
    let data = text;
    try {
      data = JSON.parse(text);
    } catch {
      // leave text as-is when non-JSON
    }

    return {
      ok: res.ok,
      status: res.status,
      paid: res.ok && (Boolean(paymentResponse) || Boolean(activeFeedKey)),
      url,
      data,
      paymentResponse,
      challenge402: null,
    };
  }

  // Free endpoints
  health() { return this.call("/health", { method: "GET" }); }
  feedsCatalog() { return this.call("/v1/feeds", { method: "GET" }); }
  feedsPreview() { return this.call("/v1/feeds/preview", { method: "GET" }); }
  feedPassStatus(feedKey) {
    return this.call("/v1/feeds/pass/status", { method: "GET", feedKey: feedKey ?? this.feedKey });
  }

  // 5 USA Deep Data
  secEdgarFilings(query = {}) { return this.call("/v1/us/sec-edgar-filings", { query }); }
  federalContracts(query = {}) { return this.call("/v1/us/federal-contracts", { query }); }
  clinicalTrials(query = {}) { return this.call("/v1/us/clinical-trials-pipeline", { query }); }
  treasuryFedRates(query = {}) { return this.call("/v1/us/treasury-fed-rates", { query }); }
  nhtsaVehicleSafety(query = {}) { return this.call("/v1/us/nhtsa-vehicle-safety", { query }); }

  // 5 China Deep Data
  chinaMacroNbs(query = {}) { return this.call("/v1/cn/macro-nbs-pulse", { query }); }
  chinaAShareFlows(query = {}) { return this.call("/v1/cn/ashare-northbound-flows", { query }); }
  hkexFilings(query = {}) { return this.call("/v1/cn/hkex-filings-radar", { query }); }
  chinaExportControls(query = {}) { return this.call("/v1/cn/export-controls-entity", { query }); }
  chinaTradeComtrade(query = {}) { return this.call("/v1/cn/trade-comtrade-lei", { query }); }

  // 10 Deep Intel
  tokenDeepSecurity(query = {}) { return this.call("/v1/intel/token-deep-security", { query }); }
  walletThreatScreen(query = {}) { return this.call("/v1/intel/wallet-threat-screen", { query }); }
  stablecoinPegFlows(query = {}) { return this.call("/v1/intel/stablecoin-peg-flows", { query }); }
  cisaKevExploits(query = {}) { return this.call("/v1/intel/cisa-kev-exploits", { query }); }
  ossPackageRisk(query = {}) { return this.call("/v1/intel/oss-package-risk", { query }); }
  companyKybLei(query = {}) { return this.call("/v1/intel/company-kyb-lei", { query }); }
  domainRdapIntel(query = {}) { return this.call("/v1/intel/domain-rdap-intel", { query }); }
  wpPluginEcosystem(query = {}) { return this.call("/v1/intel/wp-plugin-ecosystem", { query }); }
  githubHnTraction(query = {}) { return this.call("/v1/intel/github-hn-traction", { query }); }
  globalFxMacro(query = {}) { return this.call("/v1/intel/global-fx-macro", { query }); }

  // 10 Live Data Feeds + Pass
  hyperliquidFunding(query = {}) { return this.call("/v1/feeds/hyperliquid-funding", { query }); }
  polymarketAlpha(query = {}) { return this.call("/v1/feeds/polymarket-alpha", { query }); }
  dexMomentum(query = {}) { return this.call("/v1/feeds/dex-momentum", { query }); }
  marketRegime(query = {}) { return this.call("/v1/feeds/market-regime", { query }); }
  regulatoryRecalls(query = {}) { return this.call("/v1/feeds/regulatory-recalls", { query }); }
  x402DemandPulse(query = {}) { return this.call("/v1/feeds/x402-demand-pulse", { query }); }
  alphaBundle(query = {}) { return this.call("/v1/feeds/alpha-bundle", { query }); }
  feedsArchive(query = {}) { return this.call("/v1/feeds/archive", { query }); }
  auditDataset(query = {}) { return this.call("/v1/feeds/audit-dataset", { query }); }
  bountyOpportunities(query = {}) { return this.call("/v1/feeds/bounty-opportunities", { query }); }
  mintFeedPass(plan = "starter") { return this.call("/v1/feeds/pass", { method: "POST", body: { plan } }); }

  // Top Core Endpoints
  tokenRiskCheck(query = {}) { return this.call("/v1/niche/token-risk-check", { query }); }
  promptInjectionScan(query = {}) { return this.call("/v1/niche/prompt-injection-scan", { query }); }
  aiTextAudit(query = {}) { return this.call("/v1/niche/ai-text-audit", { query }); }
  pricingPageExtract(query = {}) { return this.call("/v1/sales/pricing-page-extract", { query }); }
  emailAuthDeep(query = {}) { return this.call("/v1/niche/email-auth-deep", { query }); }
  techStackDetect(query = {}) { return this.call("/v1/sales/tech-stack-detect", { query }); }
  llmsTxtAudit(query = {}) { return this.call("/v1/niche/llms-txt-audit", { query }); }
}
