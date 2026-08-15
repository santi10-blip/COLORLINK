import React, { useState, useRef } from 'react';
import { 
  Wrench, 
  X, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  MapPin, 
  FileText, 
  Phone, 
  Mail, 
  User as UserIcon,
  Sparkles,
  HelpCircle,
  UploadCloud,
  Image as ImageIcon,
  Trash2,
  Paperclip,
  Eye,
  FileSpreadsheet
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { TechnicalRequest, RequestAttachment } from '../types';

interface TechnicalRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestSubmitted?: (req: TechnicalRequest) => void;
}

export const TechnicalRequestModal: React.FC<TechnicalRequestModalProps> = ({
  isOpen,
  onClose,
  onRequestSubmitted,
}) => {
  const { user, token } = useAuth();

  const [clientName, setClientName] = useState(user?.name || '');
  const [clientEmail, setClientEmail] = useState(user?.email || '');
  const [clientPhone, setClientPhone] = useState(user?.phone || '');
  const [projectType, setProjectType] = useState<'residencial' | 'comercial' | 'industrial' | 'institucional'>('residencial');
  const [surfaceType, setSurfaceType] = useState('Muros Interiores');
  const [areaSqMeters, setAreaSqMeters] = useState<number>(120);
  const [surfaceCondition, setSurfaceCondition] = useState<'nueva' | 'buen_estado' | 'humedad' | 'descascarada' | 'fisuras' | 'oxido'>('buen_estado');
  const [location, setLocation] = useState(user?.city || 'Bogotá D.C.');
  const [description, setDescription] = useState('');
  const [attachments, setAttachments] = useState<RequestAttachment[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [previewImageModal, setPreviewImageModal] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<TechnicalRequest | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (user) {
      if (!clientName) setClientName(user.name);
      if (!clientEmail) setClientEmail(user.email);
      if (!clientPhone && user.phone) setClientPhone(user.phone);
      if (user.city) setLocation(user.city);
    }
  }, [user]);

  if (!isOpen) return null;

  const processFiles = (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const maxFiles = 6;
    if (attachments.length + fileArray.length > maxFiles) {
      setErrorMessage(`Puedes adjuntar un máximo de ${maxFiles} archivos o fotografías por solicitud.`);
      return;
    }

    fileArray.forEach((file) => {
      if (file.size > 8 * 1024 * 1024) {
        setErrorMessage(`El archivo "${file.name}" supera el límite máximo de 8MB.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        const newAttachment: RequestAttachment = {
          id: 'att-' + Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 6),
          name: file.name,
          size: file.size,
          type: file.type,
          dataUrl,
          uploadedAt: new Date().toISOString(),
        };
        setAttachments((prev) => [...prev, newAttachment]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
    // reset value so same file can be chosen again if needed
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!clientName || !clientEmail || !clientPhone || !areaSqMeters) {
      setErrorMessage('Por favor completa todos los campos obligatorios (*)');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/technical-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          clientName: clientName.trim(),
          clientEmail: clientEmail.trim(),
          clientPhone: clientPhone.trim(),
          projectType,
          surfaceType,
          areaSqMeters: Number(areaSqMeters),
          surfaceCondition,
          location: location.trim(),
          description: description.trim(),
          attachments,
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Error al radicar solicitud técnica');
      }

      setSubmittedTicket(json.data);
      if (onRequestSubmitted) {
        onRequestSubmitted(json.data);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmittedTicket(null);
    setDescription('');
    setAttachments([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden relative max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-stone-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white leading-tight">
                Canal Único de Solicitud y Asesoría Técnica
              </h2>
              <p className="text-xs text-stone-400">
                Conecta tu proyecto con nuestro departamento técnico, formulación y cotización por volumen
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg transition-colors cursor-pointer"
            id="btn-close-tech-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="overflow-y-auto p-5 sm:p-6 flex-1">
          {submittedTicket ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-900">
                ¡Solicitud Técnica Radicada Exitosamente!
              </h3>
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 max-w-md mx-auto text-left text-xs space-y-2">
                <div className="flex justify-between font-bold">
                  <span className="text-stone-500">Ticket de Seguimiento:</span>
                  <span className="text-amber-700 font-mono">{submittedTicket.ticketNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Área del Proyecto:</span>
                  <span className="text-stone-800 font-semibold">{submittedTicket.areaSqMeters} m²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Volumen Estimado:</span>
                  <span className="text-stone-800 font-semibold">~{submittedTicket.estimatedLitersNeeded} Litros</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Evidencias Adjuntas:</span>
                  <span className="text-stone-800 font-semibold">
                    {submittedTicket.attachments && submittedTicket.attachments.length > 0 
                      ? `${submittedTicket.attachments.length} archivo(s)` 
                      : 'Sin archivos adjuntos'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Estado:</span>
                  <span className="text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded">
                    En Asignación a Especialista
                  </span>
                </div>
              </div>

              {submittedTicket.attachments && submittedTicket.attachments.length > 0 && (
                <div className="max-w-md mx-auto">
                  <p className="text-[11px] font-bold text-stone-700 mb-1.5 text-left">Evidencias Cargadas:</p>
                  <div className="grid grid-cols-4 gap-2">
                    {submittedTicket.attachments.map((att) => (
                      <div key={att.id} className="relative rounded-lg overflow-hidden border border-stone-200 bg-white aspect-square flex items-center justify-center">
                        {att.type.startsWith('image/') ? (
                          <img src={att.dataUrl} alt={att.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="p-2 text-center">
                            <FileText className="w-5 h-5 mx-auto text-amber-600 mb-0.5" />
                            <span className="text-[9px] text-stone-600 truncate block">{att.name}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Un ingeniero técnico evaluará el sustrato y te contactará al teléfono <strong>{submittedTicket.clientPhone}</strong> con la memoria técnica y cotización.
              </p>
              <button
                onClick={handleReset}
                className="px-6 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800 transition-colors cursor-pointer"
              >
                Cerrar y Volver
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Client Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Nombre o Empresa *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Tu nombre o empresa"
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg pl-8 pr-2.5 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                      id="tech-name"
                    />
                    <UserIcon className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Correo Electrónico *
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="correo@ejemplo.com"
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg pl-8 pr-2.5 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                      id="tech-email"
                    />
                    <Mail className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Teléfono Celular *
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+57 310..."
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg pl-8 pr-2.5 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                      id="tech-phone"
                    />
                    <Phone className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>
              </div>

              {/* Project Type & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Tipo de Proyecto
                  </label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value as any)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden font-medium"
                  >
                    <option value="residencial">Residencial / Hogar</option>
                    <option value="comercial">Comercial / Locales & Oficinas</option>
                    <option value="industrial">Industrial / Bodegas & Plantas</option>
                    <option value="institucional">Institucional / Clínicas & Colegios</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Ubicación de la Obra (Ciudad / Sector)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Ej. Bogotá - Chapinero"
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg pl-8 pr-2.5 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                    />
                    <MapPin className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Superficie a Tratar
                  </label>
                  <select
                    value={surfaceType}
                    onChange={(e) => setSurfaceType(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-lg px-2.5 py-2 text-xs text-stone-800"
                  >
                    <option value="Muros Interiores">Muros Interiores</option>
                    <option value="Fachada Exterior">Fachada Exterior</option>
                    <option value="Techo / Losa / Terraza">Techo / Losa / Terraza</option>
                    <option value="Piso Concreto Industrial">Piso Concreto Industrial</option>
                    <option value="Estructura Metálica">Estructura Metálica</option>
                    <option value="Madera / Pérgola">Madera / Pérgola</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Área Aproximada (m²) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={areaSqMeters}
                    onChange={(e) => setAreaSqMeters(Math.max(1, parseFloat(e.target.value) || 1))}
                    className="w-full bg-white border border-stone-200 rounded-lg px-2.5 py-2 text-xs text-stone-800 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Estado Actual del Sustrato
                  </label>
                  <select
                    value={surfaceCondition}
                    onChange={(e) => setSurfaceCondition(e.target.value as any)}
                    className="w-full bg-white border border-stone-200 rounded-lg px-2.5 py-2 text-xs text-stone-800"
                  >
                    <option value="buen_estado">Buen Estado (Repintado)</option>
                    <option value="nueva">Superficie Nueva (Estuco/Concreto)</option>
                    <option value="humedad">Presencia de Humedad / Filtración</option>
                    <option value="descascarada">Pintura Descascarada / Polvillo</option>
                    <option value="fisuras">Fisuras o Grietas</option>
                    <option value="oxido">Óxido / Corrosión</option>
                  </select>
                </div>
              </div>

              {/* Problem description & notes */}
              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Descripción Detallada del Requerimiento o Problema
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe si requieres resistencia química, cambio radical de color, ficha de seguridad o visita técnica en sitio..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg p-3 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                />
              </div>

              {/* Photographic Evidence & File Upload Section */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider">
                    Evidencias Fotográficas & Planos / Archivos
                  </label>
                  <span className="text-[10px] text-stone-500">
                    {attachments.length}/6 archivos (Máx. 8MB c/u)
                  </span>
                </div>

                {/* Dropzone Container */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-4 sm:p-5 text-center transition-all cursor-pointer ${
                    isDragging
                      ? 'border-amber-500 bg-amber-50/80 scale-[0.99]'
                      : 'border-stone-300 bg-stone-50/70 hover:bg-stone-50 hover:border-amber-400'
                  }`}
                  id="tech-dropzone"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,application/pdf,.doc,.docx,.dwg,.txt"
                    onChange={handleFileInputChange}
                    className="hidden"
                    id="tech-file-input"
                  />

                  <div className="flex flex-col items-center justify-center space-y-1.5">
                    <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
                      <UploadCloud className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-semibold text-stone-800">
                      <span className="text-amber-700 font-bold hover:underline">Haz clic para subir</span> o arrastra y suelta fotografías y archivos aquí
                    </div>
                    <p className="text-[11px] text-stone-500">
                      Fotos de humedad, fisuras, estado del muro, planos arquitectónicos o especificaciones (JPG, PNG, WEBP, PDF)
                    </p>
                  </div>
                </div>

                {/* Attachments List / Grid */}
                {attachments.length > 0 && (
                  <div className="mt-3 space-y-2">
                    <div className="text-[11px] font-bold text-stone-700 flex items-center gap-1.5">
                      <Paperclip className="w-3.5 h-3.5 text-amber-600" />
                      <span>Archivos adjuntos ({attachments.length}):</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {attachments.map((att) => {
                        const isImage = att.type.startsWith('image/');
                        return (
                          <div
                            key={att.id}
                            className="flex items-center gap-2.5 p-2 bg-white rounded-xl border border-stone-200 shadow-2xs hover:border-amber-300 transition-all group"
                          >
                            {/* Thumbnail or File Icon */}
                            <div className="w-12 h-12 rounded-lg bg-stone-100 border border-stone-200 shrink-0 overflow-hidden flex items-center justify-center relative">
                              {isImage ? (
                                <img
                                  src={att.dataUrl}
                                  alt={att.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <FileText className="w-5 h-5 text-amber-600" />
                              )}
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-stone-900 truncate" title={att.name}>
                                {att.name}
                              </p>
                              <p className="text-[10px] text-stone-500">
                                {formatFileSize(att.size)} • {att.type.split('/')[1]?.toUpperCase() || 'ARCHIVO'}
                              </p>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-1">
                              {isImage && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setPreviewImageModal(att.dataUrl);
                                  }}
                                  className="p-1.5 text-stone-400 hover:text-amber-600 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                                  title="Ver foto ampliada"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeAttachment(att.id);
                                }}
                                className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                                title="Eliminar archivo"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50 cursor-pointer"
                id="btn-submit-tech-request"
              >
                {loading ? (
                  <span>Radicando Solicitud y Archivos en Sistema...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Radicar Solicitud de Asesoría & Cotización</span>
                  </>
                )}
              </button>
            </form>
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
              alt="Evidencia fotográfica ampliada" 
              className="max-h-[80vh] w-auto object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};
