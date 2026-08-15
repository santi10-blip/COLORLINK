import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db';
import { hashPassword, verifyPassword, generateToken, verifyToken } from './server/auth';
import { Order, PaymentGatewayType, TechnicalRequest } from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ extended: true, limit: '20mb' }));

  // Helper middleware for auth token verification
  const authenticate = (req: Request, res: Response, next: Function) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'No se proporcionó token de autenticación' });
    }
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);
    if (!payload) {
      return res.status(401).json({ success: false, error: 'Sesión inválida o expirada' });
    }
    (req as any).user = payload;
    next();
  };

  // Optional auth
  const optionalAuth = (req: Request, res: Response, next: Function) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const payload = verifyToken(token);
      if (payload) {
        (req as any).user = payload;
      }
    }
    next();
  };

  // ==========================================
  // API ROUTES
  // ==========================================

  // 1. Health check
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'Pinturas Colores Pro API',
      timestamp: new Date().toISOString(),
      productsCount: db.getAllProducts().length,
    });
  });

  // 2. Auth: Register
  app.post('/api/auth/register', (req: Request, res: Response) => {
    try {
      const { name, email, password, phone, address, city, userType, companyName, taxId, documentType, documentNumber } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          error: 'Nombre, correo electrónico y contraseña son obligatorios',
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          error: 'El formato del correo electrónico es inválido',
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          error: 'La contraseña debe tener al menos 6 caracteres',
        });
      }

      const docNum = (documentNumber || taxId || '').trim();
      if (userType === 'particular') {
        if (!docNum) {
          return res.status(400).json({
            success: false,
            error: 'Por favor ingresa tu número de documento de identidad (Cédula / DNI)',
          });
        }
      } else if (userType === 'contratista') {
        if (!companyName || !companyName.trim()) {
          return res.status(400).json({
            success: false,
            error: 'Por favor ingresa la razón social o nombre de la empresa/contratista',
          });
        }
        if (!docNum) {
          return res.status(400).json({
            success: false,
            error: 'Por favor ingresa el número de NIT o RUT de la empresa',
          });
        }
      }

      const existingUser = db.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          error: 'Ya existe una cuenta registrada con este correo electrónico',
        });
      }

      const { hash, salt } = hashPassword(password);
      const newUser = db.createUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone || '',
        address: address || '',
        city: city || 'Bogotá D.C.',
        userType: userType === 'contratista' ? 'contratista' : 'particular',
        companyName: companyName ? companyName.trim() : '',
        documentType: documentType || (userType === 'contratista' ? 'NIT' : 'CC'),
        documentNumber: docNum,
        taxId: docNum,
        passwordHash: hash,
        salt,
      });

      const token = generateToken({
        userId: newUser.id,
        email: newUser.email,
        name: newUser.name,
        userType: newUser.userType,
      });

      return res.status(201).json({
        success: true,
        message: 'Usuario registrado exitosamente',
        data: {
          user: db.sanitizeUser(newUser),
          token,
        },
      });
    } catch (err: any) {
      console.error('Error en registro:', err);
      return res.status(500).json({ success: false, error: 'Error interno del servidor al procesar el registro' });
    }
  });

  // 3. Auth: Login
  app.post('/api/auth/login', (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          error: 'Por favor ingresa tu correo y contraseña',
        });
      }

      const user = db.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({
          success: false,
          error: 'Credenciales inválidas. Verifica tu correo o regístrate.',
        });
      }

      const isValid = verifyPassword(password, user.passwordHash, user.salt);
      if (!isValid) {
        return res.status(401).json({
          success: false,
          error: 'Contraseña incorrecta. Por favor intenta nuevamente.',
        });
      }

      const token = generateToken({
        userId: user.id,
        email: user.email,
        name: user.name,
        userType: user.userType,
      });

      return res.json({
        success: true,
        message: 'Inicio de sesión exitoso',
        data: {
          user: db.sanitizeUser(user),
          token,
        },
      });
    } catch (err: any) {
      console.error('Error en login:', err);
      return res.status(500).json({ success: false, error: 'Error al procesar el inicio de sesión' });
    }
  });

  // 4. Auth: Me
  app.get('/api/auth/me', authenticate, (req: Request, res: Response) => {
    const authUser = (req as any).user;
    const user = db.getUserById(authUser.userId);
    if (!user) {
      return res.status(404).json({ success: false, error: 'Usuario no encontrado' });
    }
    return res.json({
      success: true,
      data: {
        user: db.sanitizeUser(user),
      },
    });
  });

  // 5. Products: List & Filter
  app.get('/api/products', (req: Request, res: Response) => {
    let products = db.getAllProducts();
    const { category, search, finish, sort, inStock } = req.query;

    if (category && category !== 'todos') {
      products = products.filter((p) => p.category === category);
    }

    if (search && typeof search === 'string') {
      const q = search.toLowerCase().trim();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q))
      );
    }

    if (finish && typeof finish === 'string' && finish !== 'todos') {
      products = products.filter((p) => p.finishes.includes(finish as any));
    }

    if (inStock === 'true') {
      products = products.filter((p) => p.stock > 0);
    }

    if (sort === 'price-asc') {
      products.sort((a, b) => a.basePrice - b.basePrice);
    } else if (sort === 'price-desc') {
      products.sort((a, b) => b.basePrice - a.basePrice);
    } else if (sort === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    }

    return res.json({
      success: true,
      data: products,
      total: products.length,
    });
  });

  // 6. Products: Single Detail
  app.get('/api/products/:id', (req: Request, res: Response) => {
    const product = db.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Producto no encontrado' });
    }
    return res.json({ success: true, data: product });
  });

  // 7. Orders: Create & Checkout with Payment Gateway Integration Payload
  app.post('/api/orders/checkout', optionalAuth, (req: Request, res: Response) => {
    try {
      const {
        customer,
        items,
        paymentGateway = 'mercadopago',
      }: {
        customer: any;
        items: any[];
        paymentGateway: PaymentGatewayType;
      } = req.body;

      if (!customer || !customer.fullName || !customer.email || !customer.address) {
        return res.status(400).json({
          success: false,
          error: 'Información de despacho incompleta (nombre, email y dirección requeridos)',
        });
      }

      if (!items || items.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'El carrito está vacío. Agrega al menos un producto.',
        });
      }

      // Calculate totals
      let subtotal = 0;
      for (const item of items) {
        subtotal += Number(item.subtotal || item.unitPrice * item.quantity);
      }

      // Free shipping over 150.000 COP, else 12.000 COP
      const shippingCost = subtotal >= 150000 ? 0 : 12000;
      const tax = Math.round(subtotal * 0.19); // 19% IVA
      const discount = 0;
      const total = subtotal + shippingCost;

      const orderNumber = `CLK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const orderId = 'ord-' + Date.now().toString(36);

      const userId = (req as any).user?.userId;

      // Mock integration payload structure for payment gateways
      let gatewayPayload: any = {};
      let gatewayRedirectUrl = '';
      const transactionId = `txn_${paymentGateway}_${Date.now()}`;

      if (paymentGateway === 'mercadopago') {
        gatewayPayload = {
          gateway: 'Mercado Pago Checkout Pro',
          preference_id: `MP-PREF-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
          init_point: `https://www.mercadopago.com/checkout/v1/redirect?pref_id=demo_${orderNumber}`,
          publicKey: 'TEST-394858392-482910-SAMPLE',
          statement_descriptor: 'COLORLINK PINTURAS',
          expires: false,
        };
        gatewayRedirectUrl = gatewayPayload.init_point;
      } else if (paymentGateway === 'stripe') {
        gatewayPayload = {
          gateway: 'Stripe Checkout Sessions',
          sessionId: `cs_test_${Math.random().toString(36).substring(2, 16)}`,
          publishableKey: 'pk_test_TYooMQauvdEDq54NiTphI7jx',
          checkout_url: `https://checkout.stripe.com/pay/cs_test_demo_${orderNumber}`,
          currency: 'cop',
        };
        gatewayRedirectUrl = gatewayPayload.checkout_url;
      } else if (paymentGateway === 'wompi') {
        gatewayPayload = {
          gateway: 'Wompi Colombia (Bancolombia, Nequi, PSE, Tarjetas)',
          reference: orderNumber,
          publicKey: 'pub_test_Q5yDA9xoKdePzhSGeVe9KStaoNuGUtRA',
          currency: 'COP',
          amountInCents: total * 100,
          redirectUrl: `https://checkout.wompi.co/p/?ref=${orderNumber}`,
        };
        gatewayRedirectUrl = gatewayPayload.redirectUrl;
      } else if (paymentGateway === 'payu') {
        gatewayPayload = {
          gateway: 'PayU Latam Webcheckout',
          merchantId: '508029',
          accountId: '512321',
          referenceCode: orderNumber,
          amount: total,
          tax,
          currency: 'COP',
          signaturePlaceholder: 'md5(ApiKey~merchantId~referenceCode~amount~currency)',
        };
      } else {
        gatewayPayload = {
          gateway: 'Transferencia Bancaria Inmediata / PSE',
          bank: 'Bancolombia Cuenta Corriente # 284-910284-11',
          beneficiary: 'Pinturas Kromatec Colombia SAS',
          nit: '901.884.221-8',
          instructions: 'Envía tu comprobante con el número de pedido al WhatsApp +57 310 555 0199',
        };
      }

      const newOrder: Order = {
        id: orderId,
        orderNumber,
        userId,
        customer,
        items,
        subtotal,
        shippingCost,
        discount,
        tax,
        total,
        paymentGateway,
        paymentStatus: 'approved', // Marked as processed in this unified demo flow
        orderStatus: 'recibido',
        gatewayTransactionId: transactionId,
        gatewayRedirectUrl,
        createdAt: new Date().toISOString(),
      };

      db.createOrder(newOrder);

      return res.status(201).json({
        success: true,
        message: '¡Pedido generado exitosamente!',
        data: {
          order: newOrder,
          gatewayIntegration: {
            gateway: paymentGateway,
            payload: gatewayPayload,
            integrationSnippet: `// Punto de conexión para ${paymentGateway.toUpperCase()}:\n// 1. Instalar SDK o cliente web\n// 2. Enviar payload generado a la pasarela\n// 3. Recibir webhook de confirmación en /api/payments/webhook`,
          },
        },
      });
    } catch (err: any) {
      console.error('Error al procesar checkout:', err);
      return res.status(500).json({ success: false, error: 'Error al generar la orden de compra' });
    }
  });

  // 8. Orders: Get user orders
  app.get('/api/orders', optionalAuth, (req: Request, res: Response) => {
    const user = (req as any).user;
    const email = req.query.email as string;

    if (!user && !email) {
      return res.status(400).json({
        success: false,
        error: 'Debe iniciar sesión o indicar su email para consultar sus pedidos',
      });
    }

    const queryKey = user?.userId || email;
    const orders = db.getOrdersByUserId(queryKey);
    return res.json({ success: true, data: orders });
  });

  // 9. Technical Requests: Submit unified inquiry (Solución al problema de solicitudes fragmentadas)
  app.post('/api/technical-requests', optionalAuth, (req: Request, res: Response) => {
    try {
      const {
        clientName,
        clientEmail,
        clientPhone,
        projectType = 'residencial',
        surfaceType,
        areaSqMeters,
        surfaceCondition = 'buen_estado',
        location,
        description,
        attachments = [],
      } = req.body;

      if (!clientName || !clientEmail || !clientPhone || !areaSqMeters) {
        return res.status(400).json({
          success: false,
          error: 'Nombre, correo, teléfono y metros cuadrados aproximados son obligatorios',
        });
      }

      // Calculation of estimated paint volume (approx 10 m²/L standard 2 coats = 5 m² per liter total)
      const sqM = Number(areaSqMeters);
      const estLiters = Math.ceil(sqM / 5);

      // Automated recommendation logic based on surface
      let recommendedIds: string[] = ['prod-1'];
      if (surfaceType?.toLowerCase().includes('metal') || surfaceType?.toLowerCase().includes('hierro')) {
        recommendedIds = ['prod-2'];
      } else if (surfaceType?.toLowerCase().includes('techo') || surfaceType?.toLowerCase().includes('terraza')) {
        recommendedIds = ['prod-3'];
      } else if (surfaceType?.toLowerCase().includes('fachada') || surfaceType?.toLowerCase().includes('exterior')) {
        recommendedIds = ['prod-4'];
      } else if (surfaceType?.toLowerCase().includes('piso') || surfaceType?.toLowerCase().includes('industrial')) {
        recommendedIds = ['prod-5'];
      } else if (surfaceType?.toLowerCase().includes('madera')) {
        recommendedIds = ['prod-6'];
      }

      const ticketNumber = `TEC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newRequest: TechnicalRequest = {
        id: 'tr-' + Date.now().toString(36),
        ticketNumber,
        userId: (req as any).user?.userId,
        clientName,
        clientEmail,
        clientPhone,
        projectType,
        surfaceType: surfaceType || 'Muros generales',
        areaSqMeters: sqM,
        surfaceCondition,
        location: location || 'No especificada',
        description: description || 'Solicitud de asesoría técnica para proyecto de pintura',
        attachments: Array.isArray(attachments) ? attachments : [],
        estimatedLitersNeeded: estLiters,
        recommendedProductIds: recommendedIds,
        status: 'recibida',
        assignedTech: 'Equipo Técnico Central COLORLINK',
        createdAt: new Date().toISOString(),
      };

      db.createTechnicalRequest(newRequest);

      return res.status(201).json({
        success: true,
        message: 'Solicitud técnica radicada con éxito en el sistema central',
        data: newRequest,
      });
    } catch (err: any) {
      console.error('Error al radicar solicitud técnica:', err);
      return res.status(500).json({ success: false, error: 'Error al procesar la solicitud técnica' });
    }
  });

  // 10. Technical Requests: List user tickets
  app.get('/api/technical-requests', optionalAuth, (req: Request, res: Response) => {
    const user = (req as any).user;
    const email = req.query.email as string;
    const tickets = db.getTechnicalRequestsByUser(user?.userId || '', email || user?.email);
    return res.json({ success: true, data: tickets });
  });

  // ==========================================
  // VITE MIDDLEWARE (DEV) & STATIC (PROD)
  // ==========================================
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Pinturas Colores Pro server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
