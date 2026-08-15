import React, { useState } from 'react';
import { 
  X, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Code, 
  AlertCircle,
  Building,
  Lock,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { PaymentGatewayType, ShippingAddress, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderCompleted: (order: Order, gatewayInfo: any) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  onOrderCompleted,
}) => {
  const { items, subtotal, shippingCost, total, clearCart } = useCart();
  const { user, isAuthenticated, token } = useAuth();

  const [paymentGateway, setPaymentGateway] = useState<PaymentGatewayType>('mercadopago');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Customer shipping info
  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [city, setCity] = useState(user?.city || 'Bogotá D.C.');
  const [stateOrRegion, setStateOrRegion] = useState('Cundinamarca');
  const [notes, setNotes] = useState('');

  // Update fields if user logs in
  React.useEffect(() => {
    if (user) {
      if (!fullName) setFullName(user.name);
      if (!email) setEmail(user.email);
      if (!phone && user.phone) setPhone(user.phone);
      if (!address && user.address) setAddress(user.address);
      if (user.city) setCity(user.city);
    }
  }, [user]);

  if (!isOpen) return null;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleProcessOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName || !email || !address || !phone) {
      setErrorMessage('Por favor completa todos los datos de despacho requeridos.');
      return;
    }

    if (items.length === 0) {
      setErrorMessage('El carrito está vacío.');
      return;
    }

    setLoading(true);

    try {
      const customer: ShippingAddress = {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        stateOrRegion: stateOrRegion.trim(),
        notes: notes.trim(),
      };

      const res = await fetch('/api/orders/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          customer,
          items,
          paymentGateway,
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Error al generar la orden de compra');
      }

      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (err) {
        // Safe fallback
      }

      clearCart();
      onClose();
      onOrderCompleted(json.data.order, json.data.gatewayIntegration);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error de conexión con la pasarela');
    } finally {
      setLoading(false);
    }
  };

  const gatewaysList: { id: PaymentGatewayType; name: string; badge: string; desc: string; icon: string }[] = [
    {
      id: 'mercadopago',
      name: 'Mercado Pago Checkout Pro',
      badge: 'Tarjetas, PSE, Efecty',
      desc: 'Redirección segura al ecosistema Mercado Pago con split y cuotas',
      icon: '💳',
    },
    {
      id: 'stripe',
      name: 'Stripe Checkout Sessions',
      badge: 'Visa, Mastercard, Amex, Apple Pay',
      desc: 'Flujo internacional con tokenización PCI-DSS nivel 1',
      icon: '🌐',
    },
    {
      id: 'wompi',
      name: 'Wompi Colombia (Bancolombia & Nequi)',
      badge: 'Transferencia Directa & PSE',
      desc: 'Pasarela nativa con botón Bancolombia, QR y débito a cuenta',
      icon: '🟡',
    },
    {
      id: 'payu',
      name: 'PayU Latam Webcheckout',
      badge: 'PSE, Baloto, SuRed',
      desc: 'Integración tradicional por formulario POST firmado con MD5/SHA256',
      icon: '🛡️',
    },
    {
      id: 'transferencia',
      name: 'Transferencia Bancaria Inmediata / PSE',
      badge: 'Cuenta Corriente Corporativa',
      desc: 'Validación por comprobante y despacho prioritario en obra',
      icon: '🏦',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden relative max-h-[94vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-stone-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white leading-tight">
                Punto de Venta & Pasarela de Pagos
              </h2>
              <p className="text-xs text-stone-400">
                Finalización de compra con punto de integración directo a pasarelas
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg transition-colors"
            id="btn-close-checkout"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleProcessOrder} className="overflow-y-auto p-5 sm:p-7 flex-1 space-y-6">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Shipping details */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                  <Truck className="w-4 h-4 text-amber-600" />
                  1. Datos de Despacho y Facturación
                </h3>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Nombre Completo o Empresa *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ej. Juan Manuel Ramos"
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                      id="checkout-name"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu.email@ejemplo.com"
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                        id="checkout-email"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                        Teléfono / Celular de Contacto *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+57 310..."
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                        id="checkout-phone"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Dirección Completa de Entrega (Obra, Bodega o Domicilio) *
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Calle 100 # 15-20, Torre 2, Apto 501 / Bodega 4"
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                      id="checkout-address"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                        Ciudad *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Bogotá, Medellín, Cali..."
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                        id="checkout-city"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                        Departamento / Región
                      </label>
                      <input
                        type="text"
                        value={stateOrRegion}
                        onChange={(e) => setStateOrRegion(e.target.value)}
                        placeholder="Cundinamarca, Antioquia..."
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Instrucciones de Despacho (Opcional)
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ej. Recibe el maestro pintor Juan en horario matutino"
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Gateway selector */}
              <div>
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                  <CreditCard className="w-4 h-4 text-amber-600" />
                  2. Selecciona la Pasarela de Pago (Punto de Integración)
                </h3>

                <div className="space-y-2">
                  {gatewaysList.map((gw) => {
                    const isSel = paymentGateway === gw.id;
                    return (
                      <label
                        key={gw.id}
                        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                          isSel
                            ? 'border-amber-500 bg-amber-50/70 shadow-xs ring-1 ring-amber-500/30'
                            : 'border-stone-200 bg-white hover:bg-stone-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment_gateway"
                          checked={isSel}
                          onChange={() => setPaymentGateway(gw.id)}
                          className="mt-1 text-amber-600 focus:ring-amber-500"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                              <span>{gw.icon}</span>
                              <span>{gw.name}</span>
                            </span>
                            <span className="text-[10px] font-semibold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded">
                              {gw.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-stone-500 mt-0.5 leading-snug">{gw.desc}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary & Integration Code Snippet */}
            <div className="lg:col-span-5 space-y-4">
              {/* Order Summary box */}
              <div className="bg-stone-50 rounded-2xl border border-stone-200 p-5 space-y-3.5">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider border-b border-stone-200 pb-2">
                  Resumen de la Orden ({items.length} {items.length === 1 ? 'ítem' : 'ítems'})
                </h3>

                {/* Items preview list */}
                <div className="max-h-40 overflow-y-auto space-y-2 pr-1 text-xs">
                  {items.map((it) => (
                    <div key={it.id} className="flex justify-between items-center bg-white p-2 rounded-lg border border-stone-200">
                      <div className="min-w-0 flex-1 pr-2">
                        <div className="font-bold text-stone-900 truncate">{it.product.name}</div>
                        <div className="text-[10px] text-stone-500">
                          {it.quantity}x {it.selectedSize.label} {it.selectedColor ? `• ${it.selectedColor.name}` : ''}
                        </div>
                      </div>
                      <div className="font-bold text-stone-800 shrink-0">
                        {formatCurrency(it.subtotal)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Costs breakdown */}
                <div className="space-y-1.5 text-xs pt-2 border-t border-stone-200">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal:</span>
                    <span className="font-semibold text-stone-800">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Despacho / Envío:</span>
                    <span className="font-semibold text-stone-800">
                      {shippingCost === 0 ? (
                        <span className="text-emerald-600 font-bold">¡Envío Gratis!</span>
                      ) : (
                        formatCurrency(shippingCost)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-stone-900 text-sm font-black pt-2 border-t border-stone-200">
                    <span>Total a Pagar:</span>
                    <span className="text-base text-amber-700">{formatCurrency(total)}</span>
                  </div>
                </div>

                {/* Action CTA Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 transition-all disabled:opacity-50 mt-4"
                  id="btn-process-checkout-order"
                >
                  {loading ? (
                    <span>Generando Orden de Compra...</span>
                  ) : (
                    <>
                      <span>Proceder al Pago con Pasarela</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              {/* Developer Integration Callout Box */}
              <div className="bg-stone-900 text-stone-300 p-4 rounded-xl text-xs space-y-2 border border-stone-800">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold text-[11px] uppercase tracking-wider">
                  <Code className="w-4 h-4" />
                  <span>Punto de Integración SDK Pasarela</span>
                </div>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Al enviar este formulario se invoca <code className="text-amber-300">/api/orders/checkout</code>. El backend genera el payload específico (Preference ID, Session ID o Signature) y retorna la URL de redirección a la pasarela seleccionada.
                </p>
              </div>
            </div>

          </div>
        </form>

      </div>
    </div>
  );
};
