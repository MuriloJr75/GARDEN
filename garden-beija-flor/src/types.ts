export enum SucculentCategory {
  ECHEVERIA = "Echeveria",
  SEDUM = "Sedum",
  HAWORTHIA = "Haworthia",
  CRASSULA = "Crassula",
  CACTUS = "Cactos",
  SPECIAL = "Raras & Coleção"
}

export interface Succulent {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  category: SucculentCategory;
  size: "P" | "M" | "G"; // Pot size: 6, 9, 11 etc. (P, M, G)
  difficulty: "Fácil" | "Médio" | "Difícil";
  careLight: string;
  careWater: string;
}

export interface Review {
  id: string;
  clientName: string;
  rating: number;
  date: string;
  comment: string;
}

export interface OrderItem {
  succulentId: string;
  name: string;
  quantity: number;
  price: number;
}

export enum OrderStatus {
  PENDING = "Pendente (Orçamento)",
  CONFIRMED = "Confirmado",
  PREPARING = "Em Preparação",
  SHIPPED = "Enviado",
  DELIVERED = "Entregue"
}

export interface Order {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientCep: string;
  clientAddress: string;
  shippingMethod: "SEDEX" | "Transportadora";
  shippingCost: number;
  items: OrderItem[];
  subtotal: number;
  total: number;
  status: OrderStatus;
  date: string;
  trackingCode?: string;
}

export interface ClientProfile {
  email: string;
  name: string;
  phone: string;
  cep: string;
  totalOrders: number;
  totalSpent: number;
}

export interface AdminUser {
  id: string;
  username: string;
  name: string;
  password?: string; // Stored password
  isMain: boolean; // Main admin flag
}

export interface SimulatedEmail {
  id: string;
  orderId: string;
  recipientEmail: string;
  subject: string;
  body: string;
  date: string;
  type: "status_update" | "order_confirmation";
}

export interface ThemeConfig {
  coverImageUrl: string;
  coverTitle: string;
  coverSubtitle: string;
  coverHeight: "small" | "medium" | "large";
  bodyBgImageUrl: string;
  bodyBgType: "color" | "pattern" | "image";
  fontSans: string;
  fontMono: string;
  colorGreenDark: string;
  colorGreen: string;
  colorGreenLight: string;
  colorOrange: string;
  colorYellow: string;
  colorBg: string;
  colorText: string;
}

