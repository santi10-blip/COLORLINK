import React from 'react';
import { X, Code, Database, ShieldCheck, CreditCard, Server, Layers, FileText } from 'lucide-react';

interface ArchitectureInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureInfoModal: React.FC<ArchitectureInfoModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden relative max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-stone-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white leading-tight">
                Documentación de Arquitectura & Puntos de Integración
              </h2>
              <p className="text-xs text-stone-400">
                Detalle técnico del Stack Full-Stack, Modelo de Datos, Hashing y Pasarelas de Pago
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg transition-colors"
            id="btn-close-arch-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-6 flex-1 text-xs text-stone-700 leading-relaxed">
          
          {/* 1. Stack Explanation */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
            <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
              <Server className="w-4 h-4 text-amber-600" />
              <span>1. Stack Tecnológico Elegido & Justificación</span>
            </div>
            <p>
              Para esta solución comercial de pinturas se implementó una arquitectura <strong>Full-Stack desacoplada y reactiva</strong> compuesta por:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2 text-stone-600">
              <li><strong>Front-end:</strong> React 19 + TypeScript + Vite + Tailwind CSS + Lucide Icons + Motion animations. Proporciona una interfaz ágil, interactiva (calculadora en tiempo real, selector de tonos, carta de colores y carrito dinámico).</li>
              <li><strong>Back-end:</strong> Node.js con servidor Express TypeScript integrado mediante middleware de desarrollo y empaquetado para producción con <code>esbuild</code>.</li>
              <li><strong>Almacenamiento de Datos:</strong> Catálogo desacoplado en formato JSON estructurado (<code>server/data/products.json</code>) y repositorio en memoria (<code>server/db.ts</code>) con persistencia de sesiones, órdenes y tickets técnicos.</li>
              <li><strong>Seguridad y Criptografía:</strong> Criptografía nativa con algoritmo <strong>PBKDF2 con Salt aleatorio de 16 bytes y 10.000 iteraciones SHA-512</strong> para hashing seguro de contraseñas, junto con firmas HMAC-SHA256 para tokens de sesión.</li>
            </ul>
          </div>

          {/* 2. Folder Structure */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
            <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
              <Layers className="w-4 h-4 text-amber-600" />
              <span>2. Estructura de Archivos del Proyecto</span>
            </div>
            <pre className="p-3 bg-stone-900 text-stone-200 rounded-lg text-[11px] font-mono overflow-x-auto leading-relaxed">
{`/ (Root)
├── server.ts                    # Servidor backend Express con endpoints API & Vite middleware
├── server/
│   ├── auth.ts                  # Utilidades criptográficas: PBKDF2 hash, salt y HMAC session tokens
│   ├── db.ts                    # Base de datos en memoria para usuarios, catálogo, órdenes y tickets
│   └── data/
│       └── products.json        # Catálogo técnico de pinturas (rendimiento, fichas, cartas de color)
├── src/
│   ├── types.ts                 # Modelos de datos TypeScript (User, Product, Order, TechnicalRequest)
│   ├── context/
│   │   ├── AuthContext.tsx      # Estado global de autenticación y sesión
│   │   └── CartContext.tsx      # Estado global del carrito de compras y fletes
│   ├── components/
│   │   ├── Navbar.tsx           # Barra de navegación principal, búsqueda y menú
│   │   ├── HeroBanner.tsx       # Presentación de la empresa y garantías
│   │   ├── PaintCalculator.tsx  # Calculadora de m², número de manos y volumen en litros
│   │   ├── CategoryList.tsx     # Filtro por líneas arquitectónicas e industriales
│   │   ├── ProductCard.tsx      # Tarjeta de producto con selector rápido y precio
│   │   ├── ProductModal.tsx     # Ficha técnica, selector de color, formato y compra
│   │   ├── ColorPaletteViewer.tsx # Carta digital de colores con simulador de muro
│   │   ├── AuthModal.tsx        # Formulario de registro seguro y login con validaciones
│   │   ├── CartDrawer.tsx       # Carrito desplegable con barra de envío gratis
│   │   ├── CheckoutModal.tsx    # Checkout con punto de integración a pasarelas
│   │   ├── OrderSuccessModal.tsx# Confirmación de pedido con payload de pasarela
│   │   ├── TechnicalRequestModal.tsx # Captación unificada de solicitudes técnicas en obra
│   │   ├── UserDashboardModal.tsx # Historial de pedidos y estado de solicitudes
│   │   └── Footer.tsx           # Pie de página y soporte comercial
│   ├── App.tsx                  # Componente raíz y orquestación de vistas
│   └── main.tsx                 # Punto de entrada React 19
└── package.json                 # Dependencias y scripts de ejecución`}
            </pre>
          </div>

          {/* 3. Data Models */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
            <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
              <Database className="w-4 h-4 text-amber-600" />
              <span>3. Modelos de Datos Principales</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
              <div className="p-2.5 bg-white rounded-lg border border-stone-200">
                <strong className="text-stone-900">User:</strong>
                <ul className="mt-1 space-y-0.5 text-stone-600">
                  <li>• id, name, email, phone</li>
                  <li>• passwordHash, salt (PBKDF2)</li>
                  <li>• userType: particular | contratista</li>
                  <li>• documentType, documentNumber (Cédula / NIT / RUT)</li>
                </ul>
              </div>

              <div className="p-2.5 bg-white rounded-lg border border-stone-200">
                <strong className="text-stone-900">Product:</strong>
                <ul className="mt-1 space-y-0.5 text-stone-600">
                  <li>• id, slug, name, category, basePrice</li>
                  <li>• sizes: [{'{ label, volumeLiters, priceMultiplier }'}]</li>
                  <li>• colors: [{'{ name, hex, code, family }'}]</li>
                  <li>• specs: rendimientoM2, secado, dilución</li>
                </ul>
              </div>

              <div className="p-2.5 bg-white rounded-lg border border-stone-200">
                <strong className="text-stone-900">Order:</strong>
                <ul className="mt-1 space-y-0.5 text-stone-600">
                  <li>• id, orderNumber (e.g. CLK-2026-9812)</li>
                  <li>• customer (nombre, email, dirección, ciudad)</li>
                  <li>• items, subtotal, shippingCost, total</li>
                  <li>• paymentGateway, gatewayTransactionId</li>
                </ul>
              </div>

              <div className="p-2.5 bg-white rounded-lg border border-stone-200">
                <strong className="text-stone-900">TechnicalRequest:</strong>
                <ul className="mt-1 space-y-0.5 text-stone-600">
                  <li>• ticketNumber (e.g. TEC-2026-0042)</li>
                  <li>• surfaceType, areaSqMeters, condition</li>
                  <li>• attachments (fotos de sustrato, fisuras, planos PDF)</li>
                  <li>• estimatedLitersNeeded, assignedTech</li>
                  <li>• status: recibida | en_evaluacion | cotizada</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 4. Payment Gateway Integration Points */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
            <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
              <CreditCard className="w-4 h-4 text-amber-600" />
              <span>4. Punto de Conexión a Pasarelas de Pago (Checkout Integration)</span>
            </div>
            <p>
              El flujo de pago está orquestado en <code>/api/orders/checkout</code>. Al recibir los productos y la pasarela seleccionada, el backend genera la preferencia de cobro:
            </p>
            <pre className="p-3 bg-stone-900 text-emerald-400 rounded-lg text-[11px] font-mono overflow-x-auto leading-relaxed">
{`// Ejemplo: Integración con Mercado Pago / Stripe en server.ts:
if (paymentGateway === 'mercadopago') {
  // 1. Crear preferencia usando el SDK de Mercado Pago
  const preference = await mercadopago.preferences.create({
    items: items.map(it => ({ title: it.product.name, unit_price: it.unitPrice, quantity: it.quantity })),
    payer: { email: customer.email, name: customer.fullName },
    back_urls: { success: \`\${APP_URL}/pago-exitoso\`, failure: \`\${APP_URL}/pago-fallido\` },
    auto_return: "approved",
  });
  return res.json({ success: true, init_point: preference.body.init_point });
}`}
            </pre>
          </div>

        </div>
      </div>
    </div>
  );
};
