import React from 'react';
import { 
  Paintbrush, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Truck, 
  Award, 
  Clock, 
  FileText,
  Calculator,
  Palette
} from 'lucide-react';

interface FooterProps {
  onOpenCalculator: () => void;
  onOpenPalette: () => void;
  onOpenTechnicalRequest: () => void;
  onOpenArchitectureModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenCalculator,
  onOpenPalette,
  onOpenTechnicalRequest,
  onOpenArchitectureModal,
}) => {
  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800">
      {/* Upper features highlights */}
      <div className="border-b border-stone-800 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Calidad Certificada</h4>
              <p className="text-xs text-stone-400 mt-0.5">Resinas 100% puras con garantía de lavabilidad y poder cubriente.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Despacho Prioritario</h4>
              <p className="text-xs text-stone-400 mt-0.5">Entregas en obra y domicilio con embalaje anti-derrame.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Asesoría Técnica Directa</h4>
              <p className="text-xs text-stone-400 mt-0.5">Ingenieros químicos para cálculo de rendimiento y patologías.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Atención Especializada</h4>
              <p className="text-xs text-stone-400 mt-0.5">Lunes a Sábado de 7:30 AM a 6:00 PM con cotizaciones al instante.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center text-white shadow-md">
                <Paintbrush className="w-4 h-4" />
              </div>
              <span className="text-lg font-black tracking-tight text-white">
                COLOR<span className="text-amber-500">LINK</span>
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Plataforma integral de venta y asesoría técnica de pinturas arquitectónicas, esmaltes anticorrosivos, impermeabilizantes elastoméricos y recubrimientos epóxicos industriales.
            </p>
            <div className="flex items-center gap-2 pt-1 text-xs text-stone-400">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Planta Principal: Calle Industrial 18 # 45-20, Zona Franca</span>
            </div>
          </div>

          {/* Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Herramientas Digitales</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button onClick={onOpenCalculator} className="hover:text-amber-400 flex items-center gap-1.5 transition-colors">
                  <Calculator className="w-3.5 h-3.5 text-amber-500" />
                  Calculadora de m² y Litros
                </button>
              </li>
              <li>
                <button onClick={onOpenPalette} className="hover:text-amber-400 flex items-center gap-1.5 transition-colors">
                  <Palette className="w-3.5 h-3.5 text-amber-500" />
                  Carta de Colores Digital
                </button>
              </li>
              <li>
                <button onClick={onOpenTechnicalRequest} className="hover:text-amber-400 flex items-center gap-1.5 transition-colors">
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  Solicitar Visita / Cotización
                </button>
              </li>
              <li>
                <button onClick={onOpenArchitectureModal} className="hover:text-amber-400 flex items-center gap-1.5 transition-colors">
                  <FileText className="w-3.5 h-3.5 text-amber-500" />
                  Docs de Arquitectura & API
                </button>
              </li>
            </ul>
          </div>

          {/* Product Lines */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Líneas de Producto</h4>
            <ul className="space-y-1.5 text-xs text-stone-400">
              <li>Pintura Interior Superlavable Tipo 1</li>
              <li>Esmalte Anticorrosivo 2 en 1 Dual</li>
              <li>Impermeabilizante Techos 8 Años</li>
              <li>Pintura Acrílica Fachadas Hydro-Shield</li>
              <li>Epóxico 100% Sólidos Pisos Pro</li>
              <li>Barniz Marino Filtro UV Madera</li>
            </ul>
          </div>

          {/* Contact Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Canal de Contacto</h4>
            <div className="space-y-2 text-xs text-stone-400">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>(601) 745-8900 / +57 310 555 0199</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>ventas@colorlink.pro</span>
              </div>
              <div className="pt-2">
                <span className="inline-block text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2.5 py-1 rounded-md">
                  ● Sistema Central Operativo
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="border-t border-stone-800 mt-10 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500">
          <p>© 2026 COLORLINK Pinturas & Recubrimientos Pro. Todos los derechos reservados.</p>
          <div className="flex items-center space-x-4">
            <span className="hover:text-stone-400 cursor-pointer">Términos de Servicio</span>
            <span>•</span>
            <span className="hover:text-stone-400 cursor-pointer">Política de Tratamiento de Datos</span>
            <span>•</span>
            <span className="hover:text-stone-400 cursor-pointer">Pólizas de Calidad</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
