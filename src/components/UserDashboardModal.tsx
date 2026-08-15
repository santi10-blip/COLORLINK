import React, { useState, useEffect } from 'react';
import { 
  X, 
  Package, 
  FileText, 
  Clock, 
  CheckCircle2, 
  Truck, 
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Sparkles,
  AlertCircle,
  Paperclip,
  Image as ImageIcon,
  Eye
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Order, TechnicalRequest } from '../types';

interface UserDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'orders' | 'tickets';
}

export const UserDashboardModal: React.FC<UserDashboardModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'orders',
}) => {
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState<'orders' | 'tickets'>(initialTab);
  const [orders, setOrders] = useState<Order[]>([]);
  const [tickets, setTickets] = useState<TechnicalRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [previewImageModal, setPreviewImageModal] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (isOpen && user) {
      fetchData();
    }
  }, [isOpen, user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // 1. Fetch orders
      const ordersRes = await fetch(`/api/orders?email=${encodeURIComponent(user?.email || '')}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (ordersRes.ok) {
        const oJson = await ordersRes.json();
        if (oJson.success) setOrders(oJson.data || []);
      }

      // 2. Fetch technical tickets
      const ticketsRes = await fetch(`/api/technical-requests?email=${encodeURIComponent(user?.email || '')}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (ticketsRes.ok) {
        const tJson = await ticketsRes.json();
        if (tJson.success) setTickets(tJson.data || []);
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !user) return null;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden relative max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-stone-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 font-black flex items-center justify-center border border-amber-500/40">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-base font-bold text-white leading-tight">{user.name}</h2>
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-400 mt-0.5">
                <span>{user.email}</span>
                <span>•</span>
                <span className="text-amber-400 font-semibold uppercase">
                  {user.userType === 'contratista' ? 'Contratista / Empresa' : 'Particular'}
                </span>
                {(user.documentNumber || user.taxId) && (
                  <>
                    <span>•</span>
                    <span className="text-stone-300 font-mono">
                      {user.documentType || (user.userType === 'contratista' ? 'NIT' : 'CC')}: {user.documentNumber || user.taxId}
                    </span>
                  </>
                )}
                {user.companyName && (
                  <>
                    <span>•</span>
                    <span className="text-stone-300 italic">{user.companyName}</span>
                  </>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg transition-colors"
            id="btn-close-dashboard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-stone-200 bg-stone-50 px-4 pt-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 px-4 text-xs font-bold border-b-2 flex items-center gap-2 transition-all ${
              activeTab === 'orders'
                ? 'border-amber-600 text-amber-700 bg-white rounded-t-lg'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Mis Pedidos & Comprobantes ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('tickets')}
            className={`pb-3 px-4 text-xs font-bold border-b-2 flex items-center gap-2 transition-all ${
              activeTab === 'tickets'
                ? 'border-amber-600 text-amber-700 bg-white rounded-t-lg'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Solicitudes Técnicas & Cotizaciones ({tickets.length})</span>
          </button>

          <button
            onClick={fetchData}
            className="ml-auto p-2 text-stone-500 hover:text-stone-800"
            title="Actualizar datos"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Tab content */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'orders' && (
            <div>
              {orders.length === 0 ? (
                <div className="text-center py-10 text-stone-500 text-xs space-y-2">
                  <Package className="w-8 h-8 mx-auto text-stone-400" />
                  <p className="font-semibold text-stone-700">Aún no tienes pedidos registrados</p>
                  <p className="text-stone-500">Tus compras con pasarela de pago aparecerán listadas aquí.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-4 rounded-xl bg-stone-50 border border-stone-200 hover:border-amber-400 transition-colors space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/80 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-stone-900 font-mono">
                            #{ord.orderNumber}
                          </span>
                          <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                            {ord.paymentStatus}
                          </span>
                        </div>
                        <span className="text-[11px] text-stone-500">
                          {new Date(ord.createdAt).toLocaleDateString('es-CO', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>

                      {/* Items list summary */}
                      <div className="space-y-1 text-xs">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between text-stone-700">
                            <span>
                              {it.quantity}x {it.product.name} ({it.selectedSize.label})
                            </span>
                            <span className="font-semibold">{formatCurrency(it.subtotal)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-stone-200/80 text-xs">
                        <span className="text-stone-500">
                          Pasarela: <strong className="uppercase text-stone-800">{ord.paymentGateway}</strong>
                        </span>
                        <div className="font-black text-stone-900">
                          Total: <span className="text-amber-700">{formatCurrency(ord.total)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'tickets' && (
            <div>
              {tickets.length === 0 ? (
                <div className="text-center py-10 text-stone-500 text-xs space-y-2">
                  <FileText className="w-8 h-8 mx-auto text-stone-400" />
                  <p className="font-semibold text-stone-700">No tienes solicitudes técnicas registradas</p>
                  <p className="text-stone-500">
                    Utiliza el botón de Asesoría en Obra para radicar proyectos de pintura.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {tickets.map((t) => (
                    <div
                      key={t.id}
                      className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/80 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-stone-900 font-mono">
                            {t.ticketNumber}
                          </span>
                          <span className="text-[10px] uppercase font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                            {t.status}
                          </span>
                        </div>
                        <span className="text-[11px] text-stone-500">
                          {new Date(t.createdAt).toLocaleDateString('es-CO')}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                        <div>
                          <span className="text-stone-500">Superficie:</span>
                          <div className="font-semibold text-stone-800">{t.surfaceType}</div>
                        </div>
                        <div>
                          <span className="text-stone-500">Área Proyecto:</span>
                          <div className="font-semibold text-stone-800">{t.areaSqMeters} m²</div>
                        </div>
                        <div>
                          <span className="text-stone-500">Volumen Estimado:</span>
                          <div className="font-semibold text-stone-800">~{t.estimatedLitersNeeded} L</div>
                        </div>
                      </div>

                      {t.description && (
                        <p className="text-xs text-stone-600 italic bg-white p-2.5 rounded-lg border border-stone-200">
                          "{t.description}"
                        </p>
                      )}

                      {/* Attachments / Evidence preview */}
                      {t.attachments && t.attachments.length > 0 && (
                        <div className="bg-stone-100/80 p-2.5 rounded-lg border border-stone-200/80 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-stone-700">
                            <Paperclip className="w-3.5 h-3.5 text-amber-600" />
                            <span>Evidencias y Archivos Adjuntos ({t.attachments.length}):</span>
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {t.attachments.map((att) => {
                              const isImage = att.type?.startsWith('image/');
                              return (
                                <div
                                  key={att.id}
                                  className="flex items-center gap-2 p-1.5 bg-white rounded-lg border border-stone-200 text-xs overflow-hidden"
                                >
                                  {isImage ? (
                                    <div 
                                      onClick={() => setPreviewImageModal(att.dataUrl)}
                                      className="w-8 h-8 rounded bg-stone-100 shrink-0 overflow-hidden cursor-pointer relative group"
                                      title="Click para ampliar"
                                    >
                                      <img src={att.dataUrl} alt={att.name} className="w-full h-full object-cover" />
                                    </div>
                                  ) : (
                                    <FileText className="w-6 h-6 text-amber-600 shrink-0" />
                                  )}
                                  <div className="min-w-0 flex-1">
                                    <p className="text-[10px] font-semibold text-stone-800 truncate" title={att.name}>
                                      {att.name}
                                    </p>
                                    <p className="text-[9px] text-stone-400">
                                      {(att.size / 1024).toFixed(0)} KB
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {t.assignedTech && (
                        <div className="text-[11px] text-stone-600 bg-amber-50/70 p-2 rounded-lg border border-amber-200/60 flex items-center justify-between">
                          <span>Especialista Asignado: <strong>{t.assignedTech}</strong></span>
                          {t.quoteTotal && (
                            <span className="font-black text-amber-800">
                              Cotización: {formatCurrency(t.quoteTotal)}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

      </div>

      {/* Lightbox / Image Preview Modal */}
      {previewImageModal && (
        <div 
          className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setPreviewImageModal(null)}
        >
          <div className="relative max-w-2xl max-h-[85vh] bg-white rounded-2xl p-2 overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setPreviewImageModal(null)}
              className="absolute top-3 right-3 p-1.5 bg-black/60 hover:bg-black text-white rounded-full transition-colors cursor-pointer z-10"
            >
              <X className="w-4 h-4" />
            </button>
            <img 
              src={previewImageModal} 
              alt="Evidencia ampliada" 
              className="max-h-[80vh] w-auto object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};
