/**
 * SHARED CONTRACT — All 4 members build against these exact types so that
 * Supabase (Ramos), Courier API (Argie), Dashboard UI (John), and Gemini AI (Andrei)
 * snap together cleanly with zero friction.
 */

export type ParcelStatus =
  | "ordered"
  | "in_transit"
  | "out_for_delivery"
  | "delivered";

export type ParcelCheckpoint = {
  /** Short event title, e.g. "Departed sorting facility" */
  label: string;
  /** City, hub, or facility name */
  location: string;
  /** ISO date string or human-readable timestamp */
  timestamp: string;
  done: boolean;
};

export type Parcel = {
  id: string;
  /** Store or marketplace name (Amazon, Temu, Shopee, Lazada, etc.) */
  store: string;
  /** Item description shown on the card */
  item: string;
  /** Courier name (J&T Express, LBC, UPS, FedEx, DHL, Cainiao, etc.) */
  courier: string;
  trackingNumber: string;
  status: ParcelStatus;
  /** 0 = Ordered, 1 = In Transit, 2 = Out for Delivery, 3 = Delivered */
  stageIndex: 0 | 1 | 2 | 3;
  /** Human-readable ETA, e.g. "Today, 3:00 PM" or "Thu, Dec 17" */
  eta: string;
  checkpoints: ParcelCheckpoint[];
  createdAt: string;
};

export type CreateParcelInput = Omit<Parcel, "id" | "createdAt">;

export const STATUS_LABELS: Record<ParcelStatus, string> = {
  ordered: "Ordered",
  in_transit: "In Transit",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
};

export function statusToStageIndex(status: ParcelStatus): 0 | 1 | 2 | 3 {
  switch (status) {
    case "ordered":
      return 0;
    case "in_transit":
      return 1;
    case "out_for_delivery":
      return 2;
    case "delivered":
      return 3;
  }
}
