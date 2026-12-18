export const PRODUCT_NAME = "Wibee";

export const COMPANY_NAME = "Wiserbond Technologies Inc.";

export const SITE = {
  name: PRODUCT_NAME,
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.wiserbond.com",
  defaultTitle: `${PRODUCT_NAME} by Wiserbond | Switch AI Apps, Skip the Recap`,
  defaultDescription: `Save decisions in ChatGPT, Claude, Cursor or Claude Code. Ask another app to look them up in ${PRODUCT_NAME} and keep working without explaining them again.`,
  twitter: "@wiserbond",
  ogImage: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.wiserbond.com"}/opengraph-image`,
  ogImageTwitter: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.wiserbond.com"}/opengraph-image`,
  locale: "en_US",
};

/** Canonical brand/product copy — keep identical across site, LinkedIn, directories. */
export const LEGACY_BRAND = {
  company:
    "Wiserbond develops systems that preserve and reuse organizational judgment.",
  product:
    "Akashic Record is a precedent-based judgment memory system for private equity teams.",
  companyProduct:
    "Wiserbond builds Akashic Record, a judgment memory system for private equity teams.",
  icp: "It is initially designed for buyout firms conducting repeated add-on acquisitions, beginning with insurance brokerage roll-ups.",
  does: "It preserves the conditions, judgment, reasoning, evidence, and outcomes behind past investment decisions and retrieves relevant precedents when similar conditions recur.",
  doesNot:
    "It does not recommend whether a firm should complete a transaction or replace investment committee judgment.",
  author: {
    name: "Jamie Choi",
    url: "https://www.wiserbond.com",
  },
} as const;

export const BRAND = {
  company: "Wiserbond builds shared memory infrastructure for AI agents.",
  product: `${PRODUCT_NAME} is shared memory for your connected agents, preserving context, decisions and reasoning across apps.`,
} as const;

export const WIBEE_SETUP_URL = "https://wibee.wiserbond.com/setup";
export const SEO_KEYWORDS = [
  "Wibee",
  "위비",
  "shared agent memory",
  "cross-app context",
  "AI memory across apps",
  "MCP memory",
  "Wiserbond",
];

