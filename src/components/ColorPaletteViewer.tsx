import React, { useState } from 'react';
import { Palette, Copy, Check, Eye, X, Sparkles, SlidersHorizontal } from 'lucide-react';
import { PaintColor } from '../types';

interface ColorPaletteViewerProps {
  onClose?: () => void;
  onSelectColorForSearch?: (colorName: string) => void;
}

export const ColorPaletteViewer: React.FC<ColorPaletteViewerProps> = ({
  onClose,
  onSelectColorForSearch,
}) => {
  const [selectedFamily, setSelectedFamily] = useState<string>('todos');
  const [activeColor, setActiveColor] = useState<PaintColor>({
    name: 'Blanco Nieve Puro',
    hex: '#FAFAFA',
    code: 'KP-100',
    family: 'neutros',
  });
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const colors: PaintColor[] = [
    // Neutros
    { name: 'Blanco Nieve Puro', hex: '#FAFAFA', code: 'KP-100', family: 'neutros' },
    { name: 'Blanco Puro Brillante', hex: '#FFFFFF', code: 'KP-101', family: 'neutros' },
    { name: 'Gris Niebla Nórdico', hex: '#D8DCE0', code: 'KP-105', family: 'neutros' },
    { name: 'Gris Máquina Industrial', hex: '#6C757D', code: 'KP-125', family: 'neutros' },
    { name: 'Gris Grafito Profundo', hex: '#383E45', code: 'KP-140', family: 'neutros' },
    { name: 'Negro Mate Chasis', hex: '#1A1A1A', code: 'KP-900', family: 'neutros' },
    // Cálidos
    { name: 'Ocre Colonial Dorado', hex: '#CFA052', code: 'KP-220', family: 'calidos' },
    { name: 'Terracota Colonial', hex: '#C26D53', code: 'KP-510', family: 'calidos' },
    { name: 'Rojo Teja Colonial', hex: '#9E3D2A', code: 'KP-IMP2', family: 'calidos' },
    { name: 'Amarillo Mostaza Velvet', hex: '#E5A93C', code: 'KP-540', family: 'calidos' },
    // Fríos
    { name: 'Azul Cobalto Real', hex: '#274060', code: 'KP-415', family: 'frios' },
    { name: 'Azul Nórdico Calmo', hex: '#4A6B82', code: 'KP-430', family: 'frios' },
    { name: 'Verde Olivo Sereno', hex: '#808A74', code: 'KP-320', family: 'frios' },
    { name: 'Verde Quirófano Sanitario', hex: '#3E7B62', code: 'KP-EP3', family: 'frios' },
    { name: 'Verde Bosque Oscuro', hex: '#1E4620', code: 'KP-340', family: 'frios' },
    // Tierra
    { name: 'Arena Caliza Sahariana', hex: '#E3DAC9', code: 'KP-210', family: 'tierra' },
    { name: 'Marrón Moka Tierra', hex: '#5C4A3E', code: 'KP-240', family: 'tierra' },
    { name: 'Tono Teca Dorada', hex: '#936639', code: 'KP-BM4', family: 'tierra' },
    { name: 'Tono Nogal Oscuro', hex: '#432818', code: 'KP-BM3', family: 'tierra' },
    // Vibrantes
    { name: 'Azul Seguridad Brillante', hex: '#0D6EFD', code: 'KP-450', family: 'vibrantes' },
    { name: 'Rojo Fuego Carmesí', hex: '#DC3545', code: 'KP-580', family: 'vibrantes' },
    { name: 'Amarillo Tráfico Señalización', hex: '#FFC107', code: 'KP-610', family: 'vibrantes' },
  ];

  const filteredColors = selectedFamily === 'todos' 
    ? colors 
    : colors.filter((c) => c.family === selectedFamily);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-2xl overflow-hidden max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-stone-900 text-white p-5 sm:p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Carta Digital de Colores COLORLINK Studio
            </h2>
            <p className="text-xs text-stone-400">
              Sistema de alta fidelidad tintométrica con simulación ambiental y código estandarizado
            </p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-lg transition-colors"
            id="btn-close-palette-modal"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Swatches Grid */}
        <div className="lg:col-span-7 space-y-4">
          {/* Family Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-stone-100 rounded-xl border border-stone-200">
            {[
              { id: 'todos', label: 'Todos' },
              { id: 'neutros', label: 'Neutros' },
              { id: 'calidos', label: 'Cálidos' },
              { id: 'frios', label: 'Fríos & Azules' },
              { id: 'tierra', label: 'Tierra & Maderas' },
              { id: 'vibrantes', label: 'Vibrantes & Tráfico' },
            ].map((fam) => (
              <button
                key={fam.id}
                onClick={() => setSelectedFamily(fam.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedFamily === fam.id
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {fam.label}
              </button>
            ))}
          </div>

          {/* Color Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[380px] overflow-y-auto p-1 pr-2">
            {filteredColors.map((color) => {
              const isAct = activeColor.code === color.code;
              return (
                <button
                  key={color.code}
                  onClick={() => setActiveColor(color)}
                  className={`p-2.5 rounded-xl border text-left flex items-center gap-3 transition-all ${
                    isAct
                      ? 'border-stone-900 bg-stone-50 ring-2 ring-stone-900/10 shadow-xs'
                      : 'border-stone-200 hover:border-stone-300 bg-white hover:bg-stone-50/50'
                  }`}
                >
                  <span
                    className="w-8 h-8 rounded-lg border border-stone-300 shadow-inner shrink-0"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-stone-900 truncate">{color.name}</div>
                    <div className="text-[10px] text-stone-500 font-mono">{color.code}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Live Room / Wall Simulation Preview */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
            <div className="text-xs uppercase font-bold text-stone-700 tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Simulación de Muro en Espacio Interior
            </div>

            {/* Room simulator frame */}
            <div className="relative aspect-4/3 rounded-xl overflow-hidden shadow-inner border border-stone-300">
              {/* Back Wall with selected Color */}
              <div
                className="absolute inset-0 transition-colors duration-500"
                style={{ backgroundColor: activeColor.hex }}
              />

              {/* Realistic architectural shadows & floor layer */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-amber-900/30 border-t border-amber-950/20 backdrop-blur-xs flex items-center justify-center">
                <span className="text-[10px] text-white/90 font-medium tracking-widest uppercase">
                  Piso en Madera de Roble
                </span>
              </div>

              {/* Lighting ray effect */}
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/20 rounded-full blur-2xl pointer-events-none" />

              {/* Color Details Badge inside the Simulator */}
              <div className="absolute top-3 right-3 bg-stone-900/90 backdrop-blur-xs text-white p-2.5 rounded-xl text-left border border-white/20 shadow-lg">
                <div className="text-xs font-bold">{activeColor.name}</div>
                <div className="text-[10px] text-amber-400 font-mono">{activeColor.code} • {activeColor.hex}</div>
              </div>
            </div>

            {/* Color Data actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => copyCode(activeColor.code)}
                className="text-xs text-stone-700 hover:text-stone-900 flex items-center gap-1 font-semibold"
              >
                {copiedCode === activeColor.code ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>¡Código {activeColor.code} copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-stone-500" />
                    <span>Copiar Código Tintométrico</span>
                  </>
                )}
              </button>

              {onSelectColorForSearch && (
                <button
                  onClick={() => {
                    onSelectColorForSearch(activeColor.name);
                    if (onClose) onClose();
                  }}
                  className="text-xs font-bold text-amber-700 hover:text-amber-800 bg-amber-100/70 hover:bg-amber-100 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Ver pinturas en este tono
                </button>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
