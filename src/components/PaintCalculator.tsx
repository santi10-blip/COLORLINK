import React, { useState } from 'react';
import { Calculator, Sparkles, Check, ArrowRight, X, Info } from 'lucide-react';
import { Product } from '../types';

interface PaintCalculatorProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onClose?: () => void;
}

export const PaintCalculator: React.FC<PaintCalculatorProps> = ({
  products,
  onSelectProduct,
  onClose,
}) => {
  const [width, setWidth] = useState<number>(5);
  const [height, setHeight] = useState<number>(2.5);
  const [wallsCount, setWallsCount] = useState<number>(4);
  const [doorsAndWindowsArea, setDoorsAndWindowsArea] = useState<number>(4); // m² to subtract
  const [coats, setCoats] = useState<number>(2);
  const [surfaceType, setSurfaceType] = useState<'liso' | 'poroso' | 'repintado' | 'exterior'>('liso');

  // Surface multiplier (absorption)
  const absorptionFactors = {
    liso: 1.0, // Standard smooth stucco
    repintado: 0.9, // Already painted, requires slightly less
    poroso: 1.25, // Unsealed block or dry stucco
    exterior: 1.35, // Rough brick or textured facade
  };

  const totalGrossArea = width * height * wallsCount;
  const netArea = Math.max(1, totalGrossArea - doorsAndWindowsArea);
  
  // Standard theoretical coverage ~ 11 m² / Liter / coat
  const baseCoveragePerLiter = 11;
  const adjustedCoverage = baseCoveragePerLiter / absorptionFactors[surfaceType];
  const litersNeeded = (netArea * coats) / adjustedCoverage;

  // Breakdown in commercial packaging
  const cubetas19L = Math.floor(litersNeeded / 18.9);
  const remainingAfterCubetas = litersNeeded % 18.9;
  const galones378L = Math.ceil(remainingAfterCubetas / 3.78);

  // Recommended products for the selected surface
  const recommendedProduct = products.find((p) => {
    if (surfaceType === 'exterior') return p.category === 'exterior' || p.category === 'impermeabilizantes';
    return p.category === 'interior';
  }) || products[0];

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-xl overflow-hidden max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-stone-900 text-white p-5 sm:p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Calculadora Profesional de Rendimiento y Litros
            </h2>
            <p className="text-xs text-stone-400">
              Calcula con precisión la cantidad exacta de pintura para evitar desperdicios y sobrecostos
            </p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-lg transition-colors"
            id="btn-close-calculator"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Inputs */}
        <div className="md:col-span-7 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                Ancho de pared (m)
              </label>
              <input
                type="number"
                min="0.5"
                step="0.1"
                value={width}
                onChange={(e) => setWidth(Math.max(0.1, parseFloat(e.target.value) || 0))}
                className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm font-semibold text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                Alto / Altura (m)
              </label>
              <input
                type="number"
                min="0.5"
                step="0.1"
                value={height}
                onChange={(e) => setHeight(Math.max(0.1, parseFloat(e.target.value) || 0))}
                className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm font-semibold text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                Número de Muros
              </label>
              <input
                type="number"
                min="1"
                max="20"
                value={wallsCount}
                onChange={(e) => setWallsCount(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm font-semibold text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                Restar Puertas/Ventanas (m²)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={doorsAndWindowsArea}
                onChange={(e) => setDoorsAndWindowsArea(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm font-semibold text-stone-800 focus:bg-white focus:border-amber-500 focus:outline-hidden"
              />
            </div>
          </div>

          {/* Surface Type & Coats */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
              Tipo de Superficie
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'liso', label: 'Estuco Liso', desc: 'Consumo normal' },
                { id: 'repintado', label: 'Repintado', desc: 'Baja absorción' },
                { id: 'poroso', label: 'Poroso / Yeso', desc: '+25% consumo' },
                { id: 'exterior', label: 'Fachada / Ladrillo', desc: '+35% consumo' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSurfaceType(s.id as any)}
                  className={`p-2.5 rounded-xl text-left border text-xs transition-all ${
                    surfaceType === s.id
                      ? 'border-amber-500 bg-amber-50/70 text-amber-950 font-bold shadow-xs'
                      : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <div>{s.label}</div>
                  <div className="text-[10px] text-stone-500 font-normal mt-0.5">{s.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                Manos de Pintura Recomendadas
              </label>
              <span className="text-xs font-bold text-amber-600">{coats} manos</span>
            </div>
            <div className="flex gap-2">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setCoats(num)}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${
                    coats === num
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                  }`}
                >
                  {num} {num === 1 ? 'Mano (Retoque)' : num === 2 ? 'Manos (Estándar)' : 'Manos (Cambio de color)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Result Card */}
        <div className="md:col-span-5 flex flex-col justify-between bg-stone-50 rounded-xl p-5 border border-stone-200">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <span className="text-xs text-stone-500 font-medium">Área total neta:</span>
              <span className="text-sm font-bold text-stone-800">{netArea.toFixed(1)} m²</span>
            </div>

            <div className="my-4 text-center py-4 bg-white rounded-xl border border-amber-200 shadow-xs">
              <span className="text-[11px] uppercase tracking-wider text-amber-700 font-bold">
                Volumen Total Estimado
              </span>
              <div className="text-3xl font-black text-stone-900 mt-1">
                {litersNeeded.toFixed(1)} <span className="text-lg font-bold text-amber-600">Litros</span>
              </div>
              <p className="text-xs text-stone-500 mt-1">
                Para cubrir {netArea.toFixed(1)} m² a {coats} manos
              </p>
            </div>

            {/* Packaging breakdown */}
            <div className="space-y-2 text-xs">
              <div className="font-bold text-stone-700 mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                Presentación sugerida de compra:
              </div>

              {cubetas19L > 0 && (
                <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-stone-200">
                  <span className="font-medium text-stone-800">Cubetas de 5 Galones (18.9L):</span>
                  <span className="font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                    {cubetas19L} {cubetas19L === 1 ? 'Cubeta' : 'Cubetas'}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-stone-200">
                <span className="font-medium text-stone-800">Galones (3.78L):</span>
                <span className="font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                  {galones378L} {galones378L === 1 ? 'Galón' : 'Galones'}
                </span>
              </div>
            </div>
          </div>

          {/* Recommended Product CTA */}
          {recommendedProduct && (
            <div className="mt-5 pt-4 border-t border-stone-200">
              <div className="text-[11px] text-stone-500 uppercase tracking-wider font-semibold mb-2">
                Pintura recomendada para este cálculo:
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200 mb-3 flex items-center gap-3">
                <img
                  src={recommendedProduct.images[0]}
                  alt={recommendedProduct.name}
                  className="w-12 h-12 object-cover rounded-lg shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-bold text-stone-900 truncate">{recommendedProduct.name}</h3>
                  <p className="text-[11px] text-stone-500 line-clamp-1">{recommendedProduct.tagline}</p>
                </div>
              </div>

              <button
                onClick={() => {
                  if (onClose) onClose();
                  onSelectProduct(recommendedProduct);
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors"
                id="btn-calc-select-product"
              >
                <span>Ver y Comprar este Producto</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
