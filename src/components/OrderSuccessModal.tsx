import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  ExternalLink, 
  Code, 
  Copy, 
  Check, 
  X, 
  ArrowRight,
  ShieldCheck,
  PhoneCall
} from 'lucide-react';
import { Order } from '../types';

interface OrderSuccessModalProps {
  order: Order | null;
  gatewayInfo: any;
  onClose: () => void;
  onViewOrders: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  order,
  gatewayInfo,
  onClose,
  onViewOrders,
}) => {
  if (!order) return null;

  const [copied, setCopied] = useState(false);
  const [showCodeDetails, setShowCodeDetails] = useState(false);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const copyOrderNumber = () => {
    navigator.clipboard.writeText(order.orderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden relative max-h-[92vh] flex flex-col">
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-white/80 hover:text-white rounded-lg transition-colors"
            id="btn-close-order-success"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <span className="text-xs uppercase font-bold tracking-widest text-emerald-300">
            ¡Orden de Compra Generada con Éxito!
          </span>
          <h2 className="text-xl sm:text-2xl font-black mt-1">
            Pedido #{order.orderNumber}
          </h2>
          <p className="text-xs text-emerald-100/80 mt-1 max-w-md mx-auto">
            Hemos registrado tu pedido en el sistema central de COLORLINK. Tu comprobante y guía de despacho han sido generados.
          </p>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5 flex-1">
          
          {/* Order Reference Box */}
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] text-stone-500 uppercase font-bold tracking-wider">Número de Seguimiento</div>
              <div className="text-lg font-black text-stone-900 font-mono">{order.orderNumber}</div>
            </div>
            <button
              onClick={copyOrderNumber}
              className="px-3 py-1.5 rounded-lg bg-white border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-100 flex items-center gap-1.5 shadow-xs"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>¡Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-stone-500" />
                  <span>Copiar Referencia</span>
                </>
              )}
            </button>
          </div>

          {/* Customer & Shipping Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <div className="font-bold text-stone-900 flex items-center gap-1.5 mb-1.5 text-xs">
                <Truck className="w-4 h-4 text-amber-600" />
                <span>Destino de Entrega</span>
              </div>
              <div className="font-semibold text-stone-800">{order.customer.fullName}</div>
              <div className="text-stone-600">{order.customer.address}</div>
              <div className="text-stone-600">{order.customer.city} - {order.customer.phone}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <div className="font-bold text-stone-900 flex items-center gap-1.5 mb-1.5 text-xs">
                <Package className="w-4 h-4 text-amber-600" />
                <span>Detalles del Pago</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Pasarela:</span>
                <span className="font-semibold text-stone-900 uppercase">{order.paymentGateway}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Estado:</span>
                <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.2 rounded">Aprobado / Procesado</span>
              </div>
              <div className="flex justify-between text-stone-900 font-bold pt-1 border-t border-stone-200">
                <span>Total pagado:</span>
                <span className="text-amber-700 font-black">{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Items Purchased List */}
          <div>
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2">
              Productos en el Pedido ({order.items.length})
            </h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {order.items.map((it) => (
                <div key={it.id} className="flex justify-between items-center p-2.5 bg-white border border-stone-200 rounded-lg text-xs">
                  <div className="min-w-0 flex-1 pr-3">
                    <div className="font-bold text-stone-900 truncate">{it.product.name}</div>
                    <div className="text-[11px] text-stone-500">
                      {it.quantity}x {it.selectedSize.label} {it.selectedColor ? `| Tono: ${it.selectedColor.name}` : ''}
                    </div>
                  </div>
                  <div className="font-black text-stone-900 shrink-0">
                    {formatCurrency(it.subtotal)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Gateway Integration Inspector (Clear integration point for the user) */}
          <div className="bg-stone-900 text-stone-200 rounded-xl p-4 text-xs space-y-2 border border-stone-800">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-400 flex items-center gap-1.5">
                <Code className="w-4 h-4" />
                Punto de Conexión Pasarela ({gatewayInfo?.gateway || order.paymentGateway})
              </span>
              <button
                type="button"
                onClick={() => setShowCodeDetails(!showCodeDetails)}
                className="text-[11px] text-stone-400 hover:text-white underline"
              >
                {showCodeDetails ? 'Ocultar Payload' : 'Ver Payload JSON'}
              </button>
            </div>

            <p className="text-[11px] text-stone-400">
              Punto de integración listo: El endpoint generó la transacción con el ID <code>{order.gatewayTransactionId}</code>.
            </p>

            {showCodeDetails && (
              <pre className="p-3 bg-black/80 rounded-lg text-[10px] text-emerald-400 font-mono overflow-x-auto">
                {JSON.stringify(gatewayInfo?.payload || { orderId: order.id, status: 'ready_for_gateway' }, null, 2)}
              </pre>
            )}

            {order.gatewayRedirectUrl && (
              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] text-stone-400">URL simulada de checkout:</span>
                <span className="text-[11px] text-amber-400 font-mono truncate max-w-[280px]">
                  {order.gatewayRedirectUrl}
                </span>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              onClick={() => {
                onClose();
                onViewOrders();
              }}
              className="flex-1 py-3 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
              id="btn-view-my-orders"
            >
              <Package className="w-4 h-4 text-amber-400" />
              <span>Ver en Mis Pedidos y Comprobantes</span>
            </button>

            <button
              onClick={onClose}
              className="py-3 px-4 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 font-semibold text-xs transition-colors"
            >
              Seguir Comprando
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
