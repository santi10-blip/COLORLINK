import fs from 'fs';
import path from 'path';
import { Product, User, Order, TechnicalRequest } from '../src/types';
import { hashPassword } from './auth';

export interface StoredUser extends User {
  passwordHash: string;
  salt: string;
}

class Database {
  private users: Map<string, StoredUser> = new Map();
  private products: Product[] = [];
  private orders: Map<string, Order> = new Map();
  private technicalRequests: Map<string, TechnicalRequest> = new Map();

  constructor() {
    this.initProducts();
    this.seedUsers();
    this.seedInitialRequests();
  }

  private initProducts() {
    try {
      const productsPath = path.join(process.cwd(), 'server', 'data', 'products.json');
      if (fs.existsSync(productsPath)) {
        const raw = fs.readFileSync(productsPath, 'utf-8');
        this.products = JSON.parse(raw);
      }
    } catch (err) {
      console.error('Error loading products.json:', err);
    }
  }

  private seedUsers() {
    // Seed demo user 1: Particular
    const passParticular = hashPassword('Pinturas2026!');
    const user1: StoredUser = {
      id: 'usr-demo-1',
      name: 'Carlos Mendoza',
      email: 'carlos.mendoza@ejemplo.com',
      phone: '+57 310 555 0192',
      address: 'Calle 127 # 19-45, Apto 402',
      city: 'Bogotá D.C.',
      userType: 'particular',
      documentType: 'CC',
      documentNumber: '1020458910',
      taxId: '1020458910',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
      passwordHash: passParticular.hash,
      salt: passParticular.salt,
    };
    this.users.set(user1.email.toLowerCase(), user1);

    // Seed demo user 2: Contractor / Empresa
    const passPro = hashPassword('ProPinturas2026!');
    const user2: StoredUser = {
      id: 'usr-demo-2',
      name: 'Ing. Laura Morales',
      email: 'contacto@constructoramorales.com',
      phone: '+57 318 444 8821',
      address: 'Carrera 43A # 18 Sur - 60',
      city: 'Medellín',
      userType: 'contratista',
      companyName: 'Constructora & Acabados Morales SAS',
      documentType: 'NIT',
      documentNumber: '901.458.239-1',
      taxId: '901.458.239-1',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
      passwordHash: passPro.hash,
      salt: passPro.salt,
    };
    this.users.set(user2.email.toLowerCase(), user2);
  }

  private seedInitialRequests() {
    const req1: TechnicalRequest = {
      id: 'tr-1001',
      ticketNumber: 'TEC-2026-0042',
      userId: 'usr-demo-2',
      clientName: 'Ing. Laura Morales',
      clientEmail: 'contacto@constructoramorales.com',
      clientPhone: '+57 318 444 8821',
      projectType: 'industrial',
      surfaceType: 'Piso de bodega en concreto desbastado',
      areaSqMeters: 450,
      surfaceCondition: 'buen_estado',
      location: 'Parque Industrial del Sur, Medellín',
      description: 'Requerimos recubrimiento epóxico alto tráfico para paso de 4 montacargas y zona de almacenamiento químico.',
      estimatedLitersNeeded: 115,
      recommendedProductIds: ['prod-5'],
      status: 'cotizada',
      assignedTech: 'Ing. Andrés Gómez (Especialista en Recubrimientos)',
      quoteTotal: 10925000,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    };
    this.technicalRequests.set(req1.id, req1);
  }

  // --- Users Operations ---
  public getUserByEmail(email: string): StoredUser | undefined {
    return this.users.get(email.toLowerCase());
  }

  public getUserById(id: string): StoredUser | undefined {
    for (const u of this.users.values()) {
      if (u.id === id) return u;
    }
    return undefined;
  }

  public createUser(user: Omit<StoredUser, 'id' | 'createdAt'>): StoredUser {
    const id = 'usr-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
    const fullUser: StoredUser = {
      ...user,
      id,
      email: user.email.toLowerCase(),
      createdAt: new Date().toISOString(),
    };
    this.users.set(fullUser.email, fullUser);
    return fullUser;
  }

  public sanitizeUser(stored: StoredUser): User {
    const { passwordHash, salt, ...safeUser } = stored;
    return safeUser;
  }

  // --- Products Operations ---
  public getAllProducts(): Product[] {
    return this.products;
  }

  public getProductById(id: string): Product | undefined {
    return this.products.find(p => p.id === id || p.slug === id);
  }

  // --- Orders Operations ---
  public createOrder(order: Order): Order {
    this.orders.set(order.id, order);
    return order;
  }

  public getOrdersByUserId(userId: string): Order[] {
    const userOrders: Order[] = [];
    for (const ord of this.orders.values()) {
      if (ord.userId === userId || ord.customer.email.toLowerCase() === userId.toLowerCase()) {
        userOrders.push(ord);
      }
    }
    return userOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public getOrderById(id: string): Order | undefined {
    return this.orders.get(id);
  }

  // --- Technical Requests Operations ---
  public createTechnicalRequest(req: TechnicalRequest): TechnicalRequest {
    this.technicalRequests.set(req.id, req);
    return req;
  }

  public getTechnicalRequestsByUser(userId: string, email?: string): TechnicalRequest[] {
    const list: TechnicalRequest[] = [];
    for (const req of this.technicalRequests.values()) {
      if (req.userId === userId || (email && req.clientEmail.toLowerCase() === email.toLowerCase())) {
        list.push(req);
      }
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
}

export const db = new Database();
