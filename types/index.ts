export type HardwareCategory =
  | "Power Tools"
  | "Fasteners & Anchors"
  | "Electrical & Switchgear"
  | "Plumbing & Valves"
  | "Safety & PPE"
  | "Hand Tools";

export interface HardwareProduct {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: HardwareCategory;
  price: number;
  unit: string;
  bulkMinQty: number;
  bulkDiscountPct: number;
  inStock: boolean;
  rating: number;
  specs: string[];
  description: string;
  image: string;
  datasheetSummary: { label: string; value: string }[];
}

export interface QuoteItem {
  product: HardwareProduct;
  quantity: number;
}

export interface BrandPartner {
  name: string;
  specialty: string;
  warranty: string;
}
