/**
 * DEMO ONLY: a lightweight browser parser for the landing page parcel tracker demo.
 * Recognizes sample tracking numbers and pasted order confirmations from
 * Amazon, Temu, Shopee, Lazada, TikTok Shop, and common couriers.
 * Real live courier APIs (17TRACK / TrackingMore / Ship24) and server-side
 * Gemini AI screenshot parsing will replace this in V1.
 */

export type ParcelCheckpoint = {
  label: string;
  location: string;
  done: boolean;
};

export type TrackedParcel = {
  store: string;
  item: string;
  courier: string;
  trackingNumber: string;
  status: "Ordered" | "In Transit" | "Out for Delivery" | "Delivered";
  stageIndex: number; // 0..3
  eta: string;
  checkpoints: ParcelCheckpoint[];
};

const STORES: [RegExp, string][] = [
  [/amazon/i, "Amazon"],
  [/temu/i, "Temu"],
  [/shopee/i, "Shopee"],
  [/lazada/i, "Lazada"],
  [/tiktok/i, "TikTok Shop"],
  [/shein/i, "SHEIN"],
];

const COURIERS: [RegExp, string][] = [
  [/\bjt[a-z0-9]{6,}|j&t/i, "J&T Express"],
  [/\blbc[a-z0-9]{5,}|\bphlbc/i, "LBC Express"],
  [/\b1z[a-z0-9]{8,}|\bups\b/i, "UPS"],
  [/\bfedex\b/i, "FedEx"],
  [/\bdhl\b/i, "DHL Express"],
  [/\bcainiao\b|\bcn[0-9]{8,}/i, "Cainiao"],
  [/\bflash\b|\bfe[0-9]{8,}/i, "Flash Express"],
];

function find(text: string, patterns: RegExp[]): string | null {
  for (const p of patterns) {
    const m = text.match(p);
    if (m?.[1]) return m[1].trim().replace(/[.,!]+$/, "");
  }
  return null;
}

export function parseDemoParcel(input: string): TrackedParcel {
  const clean = input.trim();

  const store = STORES.find(([re]) => re.test(clean))?.[1] ?? "Online Store";
  const courier = COURIERS.find(([re]) => re.test(clean))?.[1] ?? "Express Courier";

  const trackingNumber =
    find(clean, [
      /(?:tracking(?:\s*#|(?:\s*number)?)?|awb)\s*[:#\-]?\s*([A-Z0-9\-]{6,22})/i,
      /\b((?:JT|1Z|LBC|PHLBC|DHL|CN|FE|SHP)[A-Z0-9\-]{5,18})\b/i,
    ]) ?? "SHP-DEMO-4821";

  const item =
    find(clean, [
      /(?:item|product|order)\s*[:\-]\s*([^\n]+)/i,
    ]) ?? "Incoming Package";

  const eta =
    find(clean, [
      /(?:eta|arrives|delivery|expected)\s*[:\-]?\s*([^\n]+)/i,
    ]) ?? "Tomorrow, by 6:00 PM";

  const lower = clean.toLowerCase();
  let stageIndex = 2;
  let status: TrackedParcel["status"] = "Out for Delivery";

  if (lower.includes("delivered")) {
    stageIndex = 3;
    status = "Delivered";
  } else if (lower.includes("transit") || lower.includes("customs") || lower.includes("sorting")) {
    stageIndex = 1;
    status = "In Transit";
  } else if (lower.includes("placed") || lower.includes("preparing")) {
    stageIndex = 0;
    status = "Ordered";
  }

  const checkpoints: ParcelCheckpoint[] = [
    { label: "Order confirmed", location: `${store} Fulfillment`, done: stageIndex >= 0 },
    { label: "In transit", location: `${courier} Regional Hub`, done: stageIndex >= 1 },
    { label: "Out for delivery", location: "Local Delivery Van", done: stageIndex >= 2 },
    { label: "Delivered", location: "Your Doorstep", done: stageIndex >= 3 },
  ];

  return { store, item, courier, trackingNumber, status, stageIndex, eta, checkpoints };
}

export const SAMPLE_PARCELS = [
  {
    label: "Shopee (J&T)",
    text: "Shopee Order\nItem: Mechanical Keycap Set (Matcha)\nTracking #: JT8492019482\nStatus: Out for delivery\nETA: Today, 2:00 PM - 5:00 PM",
  },
  {
    label: "Amazon (UPS)",
    text: "Amazon Shipment\nItem: Desk Lamp — Warm Paper Edition\nTracking: 1Z999AA10123456784\nStatus: In transit at sorting hub\nETA: Thu, Dec 17",
  },
  {
    label: "Temu (Cainiao)",
    text: "Temu Package\nItem: Origami Desk Organizer (3-pack)\nTracking: CN9948210042\nStatus: Delivered\nETA: Arrived today",
  },
] as const;
