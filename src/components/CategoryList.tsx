import React from 'react';
import { 
  Home, 
  Building2, 
  ShieldAlert, 
  Layers, 
  Factory, 
  Hammer, 
  Wrench,
  Sparkles
} from 'lucide-react';
import { ProductCategory } from '../types';

interface CategoryListProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const categories: { id: string; label: string; icon: React.ComponentType<{ className?: string }>; desc: string }[] = [
    { id: 'todos', label: 'Todos los Productos', icon: Sparkles, desc: 'Catálogo Completo' },
    { id: 'interior', label: 'Pintura Interior', icon: Home, desc: 'Lavable & Antibacterial' },
    { id: 'exterior', label: 'Fachadas & Exterior', icon: Building2, desc: 'Hydro-Shield Solar' },
    { id: 'esmaltes', label: 'Esmaltes & Anticorrosivo', icon: ShieldAlert, desc: 'Metales & Herrería' },
    { id: 'impermeabilizantes', label: 'Impermeabilizantes', icon: Layers, desc: 'Techos & Terrazas 8 Años' },
    { id: 'industriales', label: 'Línea Industrial Epóxica', icon: Factory, desc: 'Pisos Alto Tráfico' },
    { id: 'maderas-metales', label: 'Barnices & Maderas', icon: Hammer, desc: 'Filtro UV Marino' },
    { id: 'accesorios', label: 'Herramientas & Brochas', icon: Wrench, desc: 'Rodillos & Kits Pro' },
  ];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
            Líneas de Producto Especializadas
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
            Formulaciones químicas certificadas para cada tipo de sustrato y requerimiento de obra
          </p>
        </div>
      </div>

      {/* Horizontal scrollable / grid category pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex flex-col items-center text-center p-3 rounded-xl border transition-all ${
                isSelected
                  ? 'bg-amber-500/10 border-amber-500 text-amber-950 font-bold shadow-xs scale-[1.02]'
                  : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300 hover:bg-stone-50'
              }`}
              id={`cat-btn-${cat.id}`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center mb-1.5 transition-colors ${
                  isSelected ? 'bg-amber-600 text-white' : 'bg-stone-100 text-stone-600'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold leading-tight line-clamp-1">{cat.label}</span>
              <span className="text-[10px] text-stone-600 line-clamp-1 mt-0.5">{cat.desc}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
