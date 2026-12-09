export const DEFAULT_BASE_URL: string;

export interface EndpointMeta {
  path: string;
  method: "GET" | "POST";
  category: "free" | "us" | "cn" | "intel" | "feeds" | "core" | "state" | "oracle";
  priceUsd: number;
  description: string;
}

export const ENDPOINTS: Record<string, EndpointMeta>;

export interface DecodedPaymentChallenge {
  x402Version: number;
  resource: unknown;
  accepts: Array<Record<string, unknown>>;
  network: string | null;
  asset: string | null;
  payTo: string | null;
  amount: string | number | null;
  usd: number | null;
  extensions: Record<string, unknown> | null;
  raw: unknown;
}

export function decodePaymentRequiredHeader(headerValue?: string | null): DecodedPaymentChallenge | null;

export interface CallResult<T = unknown> {
  ok: boolean;
  status: number;
  paid: boolean;
  url: string;
  data: T;
  paymentResponse: string | null;
  challenge402: DecodedPaymentChallenge | null;
}

export interface ClientOptions {
  baseUrl?: string;
  feedKey?: string;
  paymentHeaderProvider?: (
    challenge: DecodedPaymentChallenge,
    reqMeta: { url: string; routePath: string; method: string; query?: Record<string, unknown>; body?: unknown }
  ) => Promise<string | { headerName?: string; headerValue: string } | null>;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

export class X402IntelClient {
  baseUrl: string;
  feedKey: string;
  timeoutMs: number;
  constructor(options?: ClientOptions);
  call<T = unknown>(
    pathOrAlias: string,
    options?: {
      method?: "GET" | "POST";
      query?: Record<string, string | number | boolean | undefined>;
      body?: unknown;
      feedKey?: string;
    }
  ): Promise<CallResult<T>>;

  health(): Promise<CallResult>;
  feedsCatalog(): Promise<CallResult>;
  feedsPreview(): Promise<CallResult>;
  feedPassStatus(feedKey?: string): Promise<CallResult>;

  secEdgarFilings(query?: { ticker?: string; q?: string; forms?: string; days?: number | string; limit?: number | string }): Promise<CallResult>;
  federalContracts(query?: { keywords?: string; agency?: string; days?: number | string; limit?: number | string }): Promise<CallResult>;
  clinicalTrials(query?: { q?: string; sponsor?: string; status?: string; phase?: string; limit?: number | string }): Promise<CallResult>;
  treasuryFedRates(query?: { source?: "all" | "nyfed" | "treasury" }): Promise<CallResult>;
  nhtsaVehicleSafety(query: { make: string; model: string; year: string | number }): Promise<CallResult>;

  chinaMacroNbs(query?: { months?: number | string }): Promise<CallResult>;
  chinaAShareFlows(query?: { limit?: number | string }): Promise<CallResult>;
  hkexFilings(query?: { q?: string; stock_code?: string; days?: number | string; limit?: number | string }): Promise<CallResult>;
  chinaExportControls(query?: { q?: string; days?: number | string; limit?: number | string }): Promise<CallResult>;
  chinaTradeComtrade(query?: { hs_code?: string; period?: string | number; flow?: "X" | "M"; limit?: number | string }): Promise<CallResult>;

  tokenDeepSecurity(query: { address: string; chain?: string }): Promise<CallResult>;
  walletThreatScreen(query: { address: string; chain?: string }): Promise<CallResult>;
  stablecoinPegFlows(query?: { peg?: string; limit?: number | string }): Promise<CallResult>;
  cisaKevExploits(query?: { q?: string; limit?: number | string }): Promise<CallResult>;
  ossPackageRisk(query: { name: string; ecosystem?: "npm" | "pypi" }): Promise<CallResult>;
  companyKybLei(query: { name?: string; q?: string; country?: string; limit?: number | string }): Promise<CallResult>;
  domainRdapIntel(query: { domain: string }): Promise<CallResult>;
  wpPluginEcosystem(query: { slug: string }): Promise<CallResult>;
  githubHnTraction(query: { repo: string }): Promise<CallResult>;
  globalFxMacro(query?: { base?: string; symbols?: string }): Promise<CallResult>;

  hyperliquidFunding(query?: Record<string, unknown>): Promise<CallResult>;
  polymarketAlpha(query?: Record<string, unknown>): Promise<CallResult>;
  dexMomentum(query?: Record<string, unknown>): Promise<CallResult>;
  marketRegime(query?: Record<string, unknown>): Promise<CallResult>;
  regulatoryRecalls(query?: Record<string, unknown>): Promise<CallResult>;
  x402DemandPulse(query?: Record<string, unknown>): Promise<CallResult>;
  alphaBundle(query?: Record<string, unknown>): Promise<CallResult>;
  feedsArchive(query?: Record<string, unknown>): Promise<CallResult>;
  auditDataset(query?: Record<string, unknown>): Promise<CallResult>;
  bountyOpportunities(query?: Record<string, unknown>): Promise<CallResult>;
  mintFeedPass(plan?: "starter" | "pro" | "whale"): Promise<CallResult>;

  tokenRiskCheck(query: { address: string; chain?: string }): Promise<CallResult>;
  promptInjectionScan(query: { text?: string; url?: string }): Promise<CallResult>;
  aiTextAudit(query: { text?: string; url?: string }): Promise<CallResult>;
  pricingPageExtract(query: { url: string }): Promise<CallResult>;
  emailAuthDeep(query: { domain: string }): Promise<CallResult>;
  techStackDetect(query: { url: string }): Promise<CallResult>;
  llmsTxtAudit(query: { url: string }): Promise<CallResult>;
}
