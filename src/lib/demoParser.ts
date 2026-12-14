/**
 * DEMO ONLY: a tiny rule-based parser for the landing page "Magic Paste" demo.
 * It runs in the browser so visitors can try it without signing up and without
 * spending AI quota. The real Magic Paste (Gemini, server-side) will replace it.
 * Owner: AI features member.
 */

export type DraftField = {
  label: string;
  value: string | null;
  /** true = the AI is unsure and the seller should double-check it */
  unsure?: boolean;
};

export type DraftOrder = {
  source: string;
  fields: DraftField[];
  missing: string[];
  followUp: string | null;
};

const SOURCES: [RegExp, string][] = [
  [/shopee/i, "Shopee"],
  [/lazada/i, "Lazada"],
  [/tiktok|live/i, "TikTok / FB Live"],
  [/temu/i, "Temu"],
  [/amazon/i, "Amazon"],
  [/\big\b|instagram/i, "Instagram"],
  [/viber/i, "Viber"],
];

function find(text: string, patterns: RegExp[]): string | null {
  for (const p of patterns) {
    const m = text.match(p);
    if (m?.[1]) return m[1].trim().replace(/[.,!]+$/, "");
  }
  return null;
}

export function parseDemoChat(text: string): DraftOrder {
  const source = SOURCES.find(([re]) => re.test(text))?.[1] ?? "Messenger";

  const name = find(text, [
    /(?:name|pangalan|ngalan)\s*[:\-]\s*([^\n,]+)/i,
    /(?:ako si|i'?m|this is)\s+([A-Z][a-z]+(?:\s[A-Z][a-z]+)?)/,
  ]);

  const qtyRaw = find(text, [/(\d+)\s*(?:pcs|pc|piraso|ka buok|x\b)/i, /\bx\s*(\d+)/i]);

  const item = find(text, [
    /(?:mine|pabili|order|kuha ko|akoa ni|palit ko)(?:\s+(?:po|ko|ug|ng|nung|sa|yung|ung|ang|kanang|\d+\s*(?:pcs|pc|piraso|ka buok)))*\s+([a-z][a-z \-]{2,30}?)(?=\s+(?:size|kulay|color|x\s?\d|\d|po\b|sis\b)|[,.!\n]|$)/i,
  ]);

  const size = find(text, [/size\s*[:\-]?\s*(xs|s|m|l|xl|xxl|\d{1,2})\b/i, /\b(small|medium|large)\b/i]);

  const address = find(text, [
    /(?:address|addr|adres|ship to|sa)\s*[:\-]\s*([^\n]+)/i,
    /((?:brgy\.?|barangay|purok)\s[^\n]+)/i,
  ]);

  const payment = /gcash/i.test(text)
    ? "GCash"
    : /maya|paymaya/i.test(text)
      ? "Maya"
      : /\bcod\b|cash on delivery/i.test(text)
        ? "COD"
        : null;

  const fields: DraftField[] = [
    { label: "Buyer", value: name },
    { label: "Item", value: item, unsure: !!item && item.split(" ").length > 3 },
    { label: "Qty", value: qtyRaw ?? (item ? "1" : null), unsure: !qtyRaw && !!item },
    { label: "Size", value: size },
    { label: "Address", value: address, unsure: !!address && address.length < 12 },
    { label: "Payment", value: payment },
  ];

  const missing = fields.filter((f) => !f.value && f.label !== "Qty").map((f) => f.label);

  const ask: Record<string, string> = {
    Buyer: "full name",
    Item: "item na gusto mo",
    Size: "size",
    Address: "complete address",
    Payment: "payment (GCash / COD)",
  };

  const followUp = missing.length
    ? `Hi sis! 💕 Salamat sa order! Pa-send naman po ng ${missing
        .map((m) => ask[m])
        .join(", ")} para ma-pack na namin agad. 📦`
    : null;

  return { source, fields, missing, followUp };
}

export const SAMPLE_CHATS = [
  {
    label: "Messenger (Taglish)",
    text: "hi sis! mine po 2 pcs ng oversized tee size L\nname: Joy Santos\naddress: Brgy. Lahug, Cebu City\ngcash na lang po",
  },
  {
    label: "FB Live (Bisaya)",
    text: "[live comment] akoa ni ang floral dress size M! palit ko 1 ka buok\nngalan: Mae Dela Cruz\nCOD lang",
  },
  {
    label: "Shopee chat",
    text: "Shopee buyer: hello, order ko yung phone case x3\nname: Ken Reyes\nship to: 12 Mabini St, Brgy. Poblacion, Makati",
  },
] as const;
