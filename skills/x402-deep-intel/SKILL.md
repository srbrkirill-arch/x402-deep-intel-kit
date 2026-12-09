---
name: x402-deep-intel
description: Query 45 pay-per-call USA, China, Crypto Security, and Live Alpha APIs on Kirill x402 API Hub via HTTP x402 v2 (Base USDC), Prepaid X-Feed-Key Pass, Streamable MCP, or CLI.
---

# x402 Deep Intel Skill

Use this skill whenever an agent needs structured, live external intelligence with zero API-key signups:
- **Base URL:** `https://kirill-x402-api-hub.srbrkirill.workers.dev`
- **Free Signal Preview:** `GET /v1/feeds/preview` (`$0.00`)
- **Streamable HTTP MCP (43 tools):** `https://kirill-x402-api-hub.srbrkirill.workers.dev/mcp`
- **OpenAPI 3.1 Spec:** `https://kirill-x402-api-hub.srbrkirill.workers.dev/openapi.json`
- **Payment Options:**
  1. **HTTP `x402 v2`:** Sign EIP-3009 Base Mainnet USDC (`eip155:8453`, `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`) per request using `PAYMENT-SIGNATURE`.
  2. **Prepaid Agent Feed Pass:** Mint once via `POST /v1/feeds/pass` (`starter` = `$0.25` / 25 calls, `pro` = `$1.00` / 150 calls, `whale` = `$5.00` / 1,000 calls) and pass `X-Feed-Key: kpass_...` on every subsequent request.
  3. **Bitcoin L402:** Request `?pay=l402` or `Accept-Payment: l402` for Lightning settlement.

## CLI Quickstart

```bash
npx github:srbrkirill-arch/x402-deep-intel-kit preview
npx github:srbrkirill-arch/x402-deep-intel-kit catalog --category us
npx github:srbrkirill-arch/x402-deep-intel-kit call sec-edgar --ticker NVDA --feed-key "$X402_FEED_KEY"
```

## Endpoint Pricing Table (45 Routes)

### 5 USA Deep Data (`/v1/us/*`)
| Endpoint | Price (USDC) | Key Query Params |
| :--- | :---: | :--- |
| `/v1/us/sec-edgar-filings` | `$0.06` | `ticker`, `q`, `forms`, `days`, `limit` |
| `/v1/us/federal-contracts` | `$0.07` | `keywords`, `agency`, `days`, `limit` |
| `/v1/us/clinical-trials-pipeline` | `$0.06` | `q`, `sponsor`, `status`, `phase`, `limit` |
| `/v1/us/treasury-fed-rates` | `$0.03` | `source` (`all`, `nyfed`, `treasury`) |
| `/v1/us/nhtsa-vehicle-safety` | `$0.05` | `make`, `model`, `year` (required) |

### 5 China Deep Data (`/v1/cn/*`)
| Endpoint | Price (USDC) | Key Query Params |
| :--- | :---: | :--- |
| `/v1/cn/macro-nbs-pulse` | `$0.06` | `months` |
| `/v1/cn/ashare-northbound-flows` | `$0.06` | `limit` |
| `/v1/cn/hkex-filings-radar` | `$0.07` | `q`, `stock_code`, `days`, `limit` |
| `/v1/cn/export-controls-entity` | `$0.07` | `q`, `days`, `limit` |
| `/v1/cn/trade-comtrade-lei` | `$0.07` | `hs_code`, `period`, `flow`, `limit` |

### 10 Deep Intel (`/v1/intel/*`)
| Endpoint | Price (USDC) | Key Query Params |
| :--- | :---: | :--- |
| `/v1/intel/token-deep-security` | `$0.07` | `address` (required), `chain` |
| `/v1/intel/wallet-threat-screen` | `$0.06` | `address` (required), `chain` |
| `/v1/intel/stablecoin-peg-flows` | `$0.02` | `peg`, `limit` |
| `/v1/intel/cisa-kev-exploits` | `$0.05` | `q`, `limit` |
| `/v1/intel/oss-package-risk` | `$0.05` | `name` (required), `ecosystem` (`npm`/`pypi`) |
| `/v1/intel/company-kyb-lei` | `$0.06` | `name`, `country`, `limit` |
| `/v1/intel/domain-rdap-intel` | `$0.04` | `domain` (required) |
| `/v1/intel/wp-plugin-ecosystem` | `$0.05` | `slug` (required) |
| `/v1/intel/github-hn-traction` | `$0.05` | `repo` (`owner/name`, required) |
| `/v1/intel/global-fx-macro` | `$0.02` | `base`, `symbols` |

### 10 Live Data Feeds + Prepaid Pass (`/v1/feeds/*`)
| Endpoint | Price (USDC) | Notes |
| :--- | :---: | :--- |
| `/v1/feeds/hyperliquid-funding` | `$0.02` | Live perp funding APR, Binance/Bybit spreads, OI |
| `/v1/feeds/polymarket-alpha` | `$0.02` | Active odds, YES+NO arb gaps, expiry APR |
| `/v1/feeds/dex-momentum` | `$0.02` | Base & Solana trending DEX pools + rug-risk |
| `/v1/feeds/market-regime` | `$0.01` | Fear & Greed + HL funding + chain TVLs |
| `/v1/feeds/regulatory-recalls` | `$0.05` | US Federal Register + CPSC safety recalls |
| `/v1/feeds/x402-demand-pulse` | `$0.05` | Anonymized x402 demand & bot/agent split |
| `/v1/feeds/alpha-bundle` | `$0.08` | Composite 6-stream bundle |
| `/v1/feeds/archive` | `$0.05` | 48h hourly time-series snapshots |
| `/v1/feeds/audit-dataset` | `$0.10` | 101 audited US domains |
| `/v1/feeds/bounty-opportunities` | `$0.05` | Prompt-injection-vetted GitHub open bounties |
| `POST /v1/feeds/pass` | `$0.25–$5.00` | Mint `X-Feed-Key` bulk pass |

### 11 Core + State/Oracle (`/v1/*`)
- Parsing & Sales (`$0.01–$0.07`): `/v1/read/markdown`, `/v1/extract/contacts`, `/v1/extract/schema`, `/v1/network/redirect-trace`, `/v1/sales/pricing-page-extract`, `/v1/sales/tech-stack-detect`.
- Audits & Security (`$0.05–$0.08`): `/v1/niche/ai-text-audit`, `/v1/niche/prompt-injection-scan`, `/v1/niche/llms-txt-audit`, `/v1/niche/token-risk-check`, `/v1/niche/email-auth-deep`.
- State & Attestation (`$0.02–$0.05`): `POST /v1/state/memory`, `POST /v1/state/watch`, `POST /v1/oracle/attest`.
