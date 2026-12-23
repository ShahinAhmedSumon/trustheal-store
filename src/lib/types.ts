export type Category = "Health & Beauty" | "Jewelry" | "Others";

export interface ComboOffer {
  id: string;
  label: string;
  qty: number;
  price: number;
  badge?: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  regularPrice: number;
  discountPercent: number;
  sku: string;
  stock: number;
  image: string;
  gallery: string[];
  rating: number;
  reviewCount: number;
  freeDelivery?: boolean;
  shortDesc: string;
  details: string[];
  usageSteps: string[];
  combos: ComboOffer[];
  faqs: ProductFAQ[];
  published: boolean;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  status: "Approved" | "Pending" | "Hidden";
  verified: boolean;
}

export interface CartItem {
  product: Product;
  qty: number;
  comboLabel?: string;
  unitPrice: number;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Ready to Ship"
  | "On Delivery"
  | "Delivered"
  | "Cancelled"
  | "Return";

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  zone: "Dhaka" | "Outside Dhaka";
  deliveryCharge: number;
  items: { name: string; qty: number; price: number }[];
  subtotal: number;
  total: number;
  status: OrderStatus;
  courier: "Steadfast" | "Pathao" | "RedX" | "Not Assigned";
  successRate: number;
  createdAt: string;
  note?: string;
}

export interface StoreSettings {
  shopName: string;
  tagline: string;
  hotline: string;
  whatsapp: string;
  email: string;
  address: string;
  announcement: string;
  dhakaCharge: number;
  outsideDhakaCharge: number;
  freeDeliveryMin: number;
}
