export type ProductCategory = 
  | 'interior'
  | 'exterior'
  | 'esmaltes'
  | 'impermeabilizantes'
  | 'industriales'
  | 'maderas-metales'
  | 'accesorios';

export type PaintFinish = 'mate' | 'satinado' | 'brillante' | 'semibrillante' | 'texturado';

export interface PaintColor {
  name: string;
  hex: string;
  code: string;
  family?: 'neutros' | 'calidos' | 'frios' | 'tierra' | 'vibrantes';
}

export interface ProductSize {
  id: string;
  label: string; // e.g. "1 Litro", "1 Galón (3.78L)", "Cubeta (19L)"
  volumeLiters: number;
  priceMultiplier: number;
}

export interface TechnicalSpecs {
  rendimientoM2PorLitro: string; // e.g. "10 - 12 m²/L por mano"
  tiempoSecadoAlTacto: string; // e.g. "30 a 60 minutos"
  tiempoSegundaMano: string; // e.g. "3 a 4 horas"
  diluyente: string; // e.g. "Agua limpia (máx 10%)" o "Thinner / Aguarrás"
  metodoAplicacion: string[]; // ['Brocha', 'Rodillo', 'Pistola Airless']
  superficiesRecomendadas: string[]; // ['Estuco', 'Concreto', 'Yeso', 'Drywall', 'Ladrillo']
  garantiaAnos?: number;
  lavabilidad?: 'Excelente' | 'Alta' | 'Media';
  resistenciaUV?: boolean;
  antihongos?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  basePrice: number; // Base price for smallest unit (1 Litro or unit)
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  images: string[];
  finishes: PaintFinish[];
  sizes: ProductSize[];
  colors: PaintColor[];
  specs: TechnicalSpecs;
  featured?: boolean;
  isBestSeller?: boolean;
  badge?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  userType: 'particular' | 'contratista';
  documentType?: 'CC' | 'CE' | 'PASAPORTE' | 'DNI' | 'NIT' | 'RUT' | string;
  documentNumber?: string;
  companyName?: string;
  taxId?: string; // RUT, NIT, RFC, DNI
  createdAt: string;
}

export interface CartItem {
  id: string; // unique cart item id (product + size + color)
  productId: string;
  product: Product;
  selectedSize: ProductSize;
  selectedColor?: PaintColor;
  selectedFinish?: PaintFinish;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export type PaymentGatewayType = 'mercadopago' | 'stripe' | 'wompi' | 'payu' | 'transferencia';

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  stateOrRegion: string;
  postalCode?: string;
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customer: ShippingAddress;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  tax: number;
  total: number;
  paymentGateway: PaymentGatewayType;
  paymentStatus: 'pending' | 'approved' | 'rejected' | 'in_process';
  orderStatus: 'recibido' | 'en_preparacion' | 'en_ruta' | 'entregado';
  gatewayTransactionId?: string;
  gatewayRedirectUrl?: string;
  createdAt: string;
}

export interface RequestAttachment {
  id: string;
  name: string;
  size: number;
  type: string;
  dataUrl: string;
  uploadedAt: string;
}

export interface TechnicalRequest {
  id: string;
  ticketNumber: string;
  userId?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  projectType: 'residencial' | 'comercial' | 'industrial' | 'institucional';
  surfaceType: string;
  areaSqMeters: number;
  surfaceCondition: 'nueva' | 'buen_estado' | 'humedad' | 'descascarada' | 'fisuras' | 'oxido';
  location: string;
  description: string;
  attachments?: RequestAttachment[];
  estimatedLitersNeeded?: number;
  recommendedProductIds?: string[];
  status: 'recibida' | 'en_evaluacion' | 'cotizada' | 'cerrada';
  assignedTech?: string;
  quoteTotal?: number;
  createdAt: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
