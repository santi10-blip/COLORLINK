import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  Mail, 
  User as UserIcon, 
  Phone, 
  MapPin, 
  Building2, 
  Eye, 
  EyeOff, 
  CheckCircle, 
  AlertCircle, 
  Sparkles,
  ArrowRight,
  CreditCard,
  Briefcase
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AuthModal: React.FC = () => {
  const { authModalOpen, authModalMode, closeAuthModal, openAuthModal, login } = useAuth();

  const [mode, setMode] = useState<'login' | 'register'>(authModalMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Bogotá D.C.');
  const [userType, setUserType] = useState<'particular' | 'contratista'>('particular');
  const [documentType, setDocumentType] = useState('CC');
  const [documentNumber, setDocumentNumber] = useState('');
  const [companyName, setCompanyName] = useState('');

  // Sync mode when parent opens
  React.useEffect(() => {
    setMode(authModalMode);
    setErrorMessage(null);
  }, [authModalMode, authModalOpen]);

  // Set default document type when switching profile type
  const handleUserTypeChange = (type: 'particular' | 'contratista') => {
    setUserType(type);
    if (type === 'particular') {
      setDocumentType('CC');
    } else {
      setDocumentType('NIT');
    }
  };

  if (!authModalOpen) return null;

  // Fill quick demo credentials
  const fillDemoParticular = () => {
    setEmail('carlos.mendoza@ejemplo.com');
    setPassword('Pinturas2026!');
    setErrorMessage(null);
  };

  const fillDemoContratista = () => {
    setEmail('contacto@constructoramorales.com');
    setPassword('ProPinturas2026!');
    setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setLoading(true);

    try {
      if (mode === 'register') {
        if (!documentNumber.trim()) {
          throw new Error(
            userType === 'particular'
              ? 'Por favor ingresa tu número de documento de identidad'
              : 'Por favor ingresa el número de NIT o RUT de la empresa'
          );
        }
        if (userType === 'contratista' && !companyName.trim()) {
          throw new Error('Por favor ingresa la razón social o nombre de la empresa');
        }
      }

      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const body = mode === 'login'
        ? { email, password }
        : {
            name,
            email,
            password,
            phone,
            address,
            city,
            userType,
            documentType,
            documentNumber: documentNumber.trim(),
            companyName: userType === 'contratista' ? companyName.trim() : undefined,
            taxId: documentNumber.trim(),
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Ocurrió un error al procesar la solicitud');
      }

      setSuccessMessage(mode === 'login' ? '¡Bienvenido de nuevo!' : '¡Cuenta creada exitosamente!');
      
      setTimeout(() => {
        login(data.data.token, data.data.user);
      }, 500);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-stone-200 overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-stone-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white leading-tight">
                {mode === 'login' ? 'Iniciar Sesión' : 'Registro de Cliente COLORLINK'}
              </h2>
              <p className="text-[11px] text-stone-400">
                {mode === 'login' 
                  ? 'Accede a tus compras, pedidos y cotizaciones' 
                  : 'Crea tu cuenta para comprar y solicitar asesoría técnica'}
              </p>
            </div>
          </div>
          <button
            onClick={closeAuthModal}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg transition-colors"
            id="btn-close-auth-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-stone-200 bg-stone-50">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMessage(null);
            }}
            className={`flex-1 py-3 text-xs font-bold transition-all border-b-2 ${
              mode === 'login'
                ? 'border-amber-600 text-amber-700 bg-white'
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
            id="tab-login"
          >
            Ya tengo cuenta (Login)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setErrorMessage(null);
            }}
            className={`flex-1 py-3 text-xs font-bold transition-all border-b-2 ${
              mode === 'register'
                ? 'border-amber-600 text-amber-700 bg-white'
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
            id="tab-register"
          >
            Crear Nueva Cuenta
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2 animate-in fade-in">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Registration specific fields */}
          {mode === 'register' && (
            <>
              {/* User Type Selector (Only Particular & Contratista/Empresa) */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Tipo de Perfil / Cliente:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    key="particular"
                    type="button"
                    onClick={() => handleUserTypeChange('particular')}
                    className={`p-3 rounded-xl text-left border transition-all flex items-center gap-2.5 ${
                      userType === 'particular'
                        ? 'border-amber-500 bg-amber-50/80 text-amber-950 shadow-xs ring-1 ring-amber-400/40'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                    id="btn-profile-particular"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      userType === 'particular' ? 'bg-amber-500 text-white' : 'bg-stone-100 text-stone-500'
                    }`}>
                      <UserIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold leading-tight">Particular</div>
                      <div className="text-[10px] text-stone-500">Hogar / Persona Natural</div>
                    </div>
                  </button>

                  <button
                    key="contratista"
                    type="button"
                    onClick={() => handleUserTypeChange('contratista')}
                    className={`p-3 rounded-xl text-left border transition-all flex items-center gap-2.5 ${
                      userType === 'contratista'
                        ? 'border-amber-500 bg-amber-50/80 text-amber-950 shadow-xs ring-1 ring-amber-400/40'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                    id="btn-profile-contratista"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      userType === 'contratista' ? 'bg-amber-500 text-white' : 'bg-stone-100 text-stone-500'
                    }`}>
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold leading-tight">Contratista / Empresa</div>
                      <div className="text-[10px] text-stone-500">Constructores y Obras</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Company Name (If Contratista/Empresa) */}
              {userType === 'contratista' && (
                <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-200/80 space-y-2 animate-in fade-in duration-150">
                  <div>
                    <label className="block text-xs font-bold text-amber-950 uppercase tracking-wider mb-1">
                      Razón Social / Nombre de la Empresa *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Ej. Constructora & Acabados Morales SAS"
                        className="w-full bg-white border border-amber-300/80 rounded-lg pl-9 pr-3 py-2 text-xs text-stone-800 focus:border-amber-500 focus:outline-hidden"
                        id="input-reg-company-name"
                      />
                      <Building2 className="w-4 h-4 text-amber-600 absolute left-3 top-2.5" />
                    </div>
                  </div>
                </div>
              )}

              {/* Full Name / Contact Person */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  {userType === 'particular' ? 'Nombre y Apellidos *' : 'Nombre del Representante o Contacto *'}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={userType === 'particular' ? 'Ej. Carlos Mendoza' : 'Ej. Ing. Laura Morales'}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg pl-9 pr-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                    id="input-reg-name"
                  />
                  <UserIcon className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                </div>
              </div>

              {/* Document Number Section (According to Profile) */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  {userType === 'particular' 
                    ? 'Documento de Identidad *' 
                    : 'Identificación Tributaria (NIT / RUT) *'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-1">
                    <select
                      value={documentType}
                      onChange={(e) => setDocumentType(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2 py-2 text-xs text-stone-800 font-semibold focus:bg-white focus:border-amber-500 focus:outline-hidden"
                      id="select-reg-doc-type"
                    >
                      {userType === 'particular' ? (
                        <>
                          <option value="CC">C.C.</option>
                          <option value="CE">C.E.</option>
                          <option value="PASAPORTE">Pasaporte</option>
                          <option value="DNI">DNI / Otro</option>
                        </>
                      ) : (
                        <>
                          <option value="NIT">NIT</option>
                          <option value="RUT">RUT</option>
                          <option value="EXTRANJERO">ID Fiscal Ext.</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div className="col-span-2 relative">
                    <input
                      type="text"
                      required
                      value={documentNumber}
                      onChange={(e) => setDocumentNumber(e.target.value)}
                      placeholder={userType === 'particular' ? 'Ej. 1020458910' : 'Ej. 901.458.239-1'}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg pl-9 pr-3 py-2 text-xs text-stone-800 font-mono focus:bg-white focus:border-amber-500 focus:outline-hidden"
                      id="input-reg-doc-number"
                    />
                    <CreditCard className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                  </div>
                </div>
                <p className="text-[10px] text-stone-500 mt-1">
                  {userType === 'particular'
                    ? 'Requerido para la emisión del comprobante y orden de entrega.'
                    : 'Requerido para facturación electrónica y régimen tributario corporativo.'}
                </p>
              </div>

              {/* Phone & City */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Teléfono / Celular *
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+57 310..."
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg pl-9 pr-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                      id="input-reg-phone"
                    />
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Ciudad de Entrega / Obra *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Bogotá, Medellín..."
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                    id="input-reg-city"
                  />
                </div>
              </div>

              {/* Delivery Address */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  {userType === 'particular' ? 'Dirección de Entrega / Domicilio' : 'Dirección de Sede / Obra Principal'}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Calle, Carrera, Apto, Bodega u Obra"
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg pl-9 pr-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                    id="input-reg-address"
                  />
                  <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                </div>
              </div>
            </>
          )}

          {/* Email Address */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
              Correo Electrónico *
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu.correo@ejemplo.com"
                className="w-full bg-stone-50 border border-stone-200 rounded-lg pl-9 pr-3 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                id="input-auth-email"
              />
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                Contraseña *
              </label>
              {mode === 'login' && (
                <span className="text-[11px] text-amber-700 hover:underline cursor-pointer">
                  ¿Olvidaste tu contraseña?
                </span>
              )}
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                className="w-full bg-stone-50 border border-stone-200 rounded-lg pl-9 pr-10 py-2 text-xs text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
                id="input-auth-password"
              />
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2 text-stone-400 hover:text-stone-600 p-1"
              >
                {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
            id="btn-submit-auth"
          >
            {loading ? (
              <span>Procesando...</span>
            ) : mode === 'login' ? (
              <>
                <span>Ingresar a mi Cuenta</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>Crear Cuenta COLORLINK</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {/* Quick Demo Credentials for Reviewers / Evaluators */}
          {mode === 'login' && (
            <div className="pt-3 border-t border-stone-200 space-y-2">
              <div className="text-[11px] font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                Cuentas de Prueba para Evaluación Inmediata:
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={fillDemoParticular}
                  className="p-2 text-left rounded-lg bg-stone-100 hover:bg-stone-200 text-[11px] text-stone-700 transition-colors border border-stone-200 cursor-pointer"
                  id="btn-demo-particular"
                >
                  <div className="font-bold text-stone-900">👤 Particular (Cédula)</div>
                  <div className="text-stone-500 truncate">carlos.mendoza...</div>
                </button>
                <button
                  type="button"
                  onClick={fillDemoContratista}
                  className="p-2 text-left rounded-lg bg-stone-100 hover:bg-stone-200 text-[11px] text-stone-700 transition-colors border border-stone-200 cursor-pointer"
                  id="btn-demo-contractor"
                >
                  <div className="font-bold text-stone-900">🏗️ Contratista (NIT)</div>
                  <div className="text-stone-500 truncate">contacto@constructor...</div>
                </button>
              </div>
            </div>
          )}

        </form>

      </div>
    </div>
  );
};
