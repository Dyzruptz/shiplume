import type { Parcel } from "@/shared/types/parcel";

/**
 * Shared mock parcels so the Dashboard UI (John) and AI/Tracking features
 * can be built and tested immediately without waiting on Supabase or live APIs.
 */
export const MOCK_PARCELS: Parcel[] = [
  {
    id: "mock-1",
    store: "Shopee",
    item: "Mechanical Keycap Set (Matcha)",
    courier: "J&T Express",
    trackingNumber: "JT8492019482",
    status: "out_for_delivery",
    stageIndex: 2,
    eta: "Today, 2:00 PM – 5:00 PM",
    createdAt: "2026-12-12T08:30:00Z",
    checkpoints: [
      { label: "Order confirmed", location: "Shopee Seller Hub", timestamp: "Dec 12, 8:30 AM", done: true },
      { label: "In transit", location: "J&T Regional Sorting Center", timestamp: "Dec 13, 4:15 PM", done: true },
      { label: "Out for delivery", location: "Local Delivery Van", timestamp: "Dec 14, 9:05 AM", done: true },
      { label: "Delivered", location: "Your Doorstep", timestamp: "Pending", done: false },
    ],
  },
  {
    id: "mock-2",
    store: "Amazon",
    item: "Warm Paper Desk Lamp",
    courier: "UPS",
    trackingNumber: "1Z999AA10123456784",
    status: "in_transit",
    stageIndex: 1,
    eta: "Thu, Dec 17",
    createdAt: "2026-12-13T11:00:00Z",
    checkpoints: [
      { label: "Order confirmed", location: "Amazon Fulfillment", timestamp: "Dec 13, 11:00 AM", done: true },
      { label: "In transit", location: "UPS Hub — In Transit", timestamp: "Dec 14, 6:40 AM", done: true },
      { label: "Out for delivery", location: "Local Courier", timestamp: "Pending", done: false },
      { label: "Delivered", location: "Your Doorstep", timestamp: "Pending", done: false },
    ],
  },
  {
    id: "mock-3",
    store: "Temu",
    item: "Origami Desk Organizer (3-Pack)",
    courier: "Cainiao",
    trackingNumber: "CN9948210042",
    status: "delivered",
    stageIndex: 3,
    eta: "Arrived today",
    createdAt: "2026-12-09T14:20:00Z",
    checkpoints: [
      { label: "Order confirmed", location: "Temu Warehouse", timestamp: "Dec 9, 2:20 PM", done: true },
      { label: "Cleared customs", location: "International Hub", timestamp: "Dec 11, 7:10 PM", done: true },
      { label: "Out for delivery", location: "Local Delivery Rider", timestamp: "Dec 14, 8:00 AM", done: true },
      { label: "Delivered", location: "Left at front porch", timestamp: "Dec 14, 1:15 PM", done: true },
    ],
  },
  {
    id: "mock-4",
    store: "Lazada",
    item: "Minimalist Ceramic Mug",
    courier: "LBC Express",
    trackingNumber: "PHLBC992014",
    status: "ordered",
    stageIndex: 0,
    eta: "Sat, Dec 19",
    createdAt: "2026-12-14T10:00:00Z",
    checkpoints: [
      { label: "Order confirmed", location: "Lazada Storefront", timestamp: "Dec 14, 10:00 AM", done: true },
      { label: "In transit", location: "Awaiting courier pickup", timestamp: "Pending", done: false },
      { label: "Out for delivery", location: "Pending", timestamp: "Pending", done: false },
      { label: "Delivered", location: "Your Doorstep", timestamp: "Pending", done: false },
    ],
  },
];
