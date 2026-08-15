import React from 'react';
import { 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  Award, 
  ArrowRight, 
  Calculator, 
  Wrench,
  CheckCircle2
} from 'lucide-react';

interface HeroBannerProps {
  onExploreCatalog: () => void;
  onOpenCalculator: () => void;
  onOpenTechnicalRequest: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreCatalog,
  onOpenCalculator,
  onOpenTechnicalRequest,
}) => {
  return (
    <div className="relative bg-gradient-to-b from-stone-900 via-stone-900 to-stone-850 text-white overflow-hidden">
      {/* Background visual accents */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left copy & CTA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Tecnología de Recubrimientos Arquitectónicos e Industriales</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Pinturas de alto desempeño con <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">asesoría técnica directa</span> en obra
            </h1>

            <p className="text-base sm:text-lg text-stone-300 max-w-2xl leading-relaxed">
              Unificamos la venta directa de fábrica, evaluación técnica de superficies y despacho prioritario. Diseñado para hogares, maestros pintores, contratistas e industrias.
            </p>

            {/* Feature badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-stone-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Poder cubriente superior</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-stone-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Lavabilidad grado 1</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-stone-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Despacho 24/48 hrs</span>
              </div>
            </div>

            {/* Main Action Buttons */}
            <div className="flex flex-wrap gap-3.5 pt-4">
              <button
                onClick={onExploreCatalog}
                className="px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg shadow-amber-500/25 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
                id="btn-hero-catalog"
              >
                <span>Ver Catálogo de Pinturas</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenCalculator}
                className="px-5 py-3.5 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/15 text-white border border-white/20 flex items-center gap-2 transition-all"
                id="btn-hero-calculator"
              >
                <Calculator className="w-4 h-4 text-amber-400" />
                <span>Calculadora de Pintura</span>
              </button>

              <button
                onClick={onOpenTechnicalRequest}
                className="px-5 py-3.5 rounded-xl font-semibold text-sm bg-stone-800/80 hover:bg-stone-800 text-amber-300 border border-amber-500/30 flex items-center gap-2 transition-all"
                id="btn-hero-tech"
              >
                <Wrench className="w-4 h-4 text-amber-400" />
                <span>Cotizar Proyecto u Obra</span>
              </button>
            </div>
          </div>

          {/* Right visual card: Technical & Quality Guarantee Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-stone-800/80 border border-stone-700/80 p-6 backdrop-blur shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-stone-700 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white">Garantía Certificada COLORLINK</h2>
                    <p className="text-xs text-stone-400">Normas NTC e ISO 9001 en recubrimientos</p>
                  </div>
                </div>
                <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full font-bold">
                  100% Calidad
                </span>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-stone-900/60 border border-stone-700/50">
                  <div className="text-xl font-black text-amber-400">+1,400</div>
                  <div className="text-[11px] text-stone-400 mt-0.5">Colores en Sistema Tintométrico</div>
                </div>
                <div className="p-3 rounded-xl bg-stone-900/60 border border-stone-700/50">
                  <div className="text-xl font-black text-amber-400">8 Años</div>
                  <div className="text-[11px] text-stone-400 mt-0.5">Garantía en Línea Hydro-Shield</div>
                </div>
                <div className="p-3 rounded-xl bg-stone-900/60 border border-stone-700/50">
                  <div className="text-xl font-black text-amber-400">100%</div>
                  <div className="text-[11px] text-stone-400 mt-0.5">Asesoría Técnica Especializada</div>
                </div>
              </div>

              {/* Solution highlight: Solving fragmentation */}
              <div className="bg-stone-900/70 p-4 rounded-xl border border-stone-700/40 text-xs space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Canal Único Centralizado</span>
                </div>
                <p className="text-stone-300 leading-relaxed">
                  ¿Tienes problemas de adherencia, humedad o requieres cotización por volumen? Radica tu solicitud técnica y nuestro laboratorio te asigna la fórmula exacta con seguimiento en tiempo real.
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-stone-400 pt-1">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-amber-400" />
                  Entrega local el mismo día en pedidos antes de las 11 AM
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
