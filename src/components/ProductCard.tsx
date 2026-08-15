import React from 'react';
import { Star, ShieldCheck, Eye, Plus, Check } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetail }) => {
  const { addToCart } = useCart();
  const [addedAnimation, setAddedAnimation] = React.useState(false);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Default size is size[0] or 1 galon if available
    const defaultSize = product.sizes.length > 1 ? product.sizes[1] : product.sizes[0];
    const defaultColor = product.colors.length > 0 ? product.colors[0] : undefined;
    const defaultFinish = product.finishes.length > 0 ? product.finishes[0] : undefined;

    addToCart(product, defaultSize, defaultColor, defaultFinish, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  return (
    <div
      onClick={() => onOpenDetail(product)}
      className="group bg-white rounded-2xl border border-stone-200 hover:border-amber-400 hover:shadow-xl transition-all duration-200 overflow-hidden flex flex-col justify-between cursor-pointer"
      id={`product-card-${product.id}`}
    >
      <div>
        {/* Image Container */}
        <div className="relative aspect-4/3 bg-stone-100 overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Badge */}
          {product.badge && (
            <span className="absolute top-3 left-3 bg-stone-900/90 text-amber-400 text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-xs border border-amber-400/30 shadow-xs">
              {product.badge}
            </span>
          )}

          {/* Quick View Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(product);
            }}
            className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:scale-110"
            title="Ver ficha técnica completa"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 space-y-2.5">
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs">
            <span className="uppercase tracking-wider font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded text-[10px]">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-stone-600">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-stone-800">{product.rating}</span>
              <span className="text-stone-400">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-bold text-stone-900 text-sm sm:text-base leading-snug group-hover:text-amber-700 transition-colors line-clamp-2">
            {product.name}
          </h3>

          <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>

          {/* Color preview swatches (if available) */}
          {product.colors.length > 0 && (
            <div className="pt-1">
              <div className="flex items-center gap-1.5">
                <div className="flex -space-x-1 overflow-hidden">
                  {product.colors.slice(0, 5).map((color, i) => (
                    <span
                      key={i}
                      className="inline-block w-4 h-4 rounded-full border border-white shadow-xs"
                      style={{ backgroundColor: color.hex }}
                      title={`${color.name} (${color.code})`}
                    />
                  ))}
                </div>
                {product.colors.length > 5 && (
                  <span className="text-[11px] text-stone-500 font-medium pl-1">
                    +{product.colors.length - 5} tonos
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Technical feature chip */}
          <div className="flex items-center gap-1.5 text-[11px] text-stone-600 bg-stone-50 px-2 py-1 rounded-md border border-stone-100">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">{product.specs.rendimientoM2PorLitro}</span>
          </div>
        </div>
      </div>

      {/* Bottom Price & Action */}
      <div className="p-4 sm:p-5 pt-0 border-t border-stone-100 flex items-center justify-between mt-2">
        <div>
          <div className="text-[10px] text-stone-400 uppercase font-semibold">Desde</div>
          <div className="text-base sm:text-lg font-black text-stone-900">
            {formatCurrency(product.basePrice)}
          </div>
        </div>

        <button
          onClick={handleQuickAdd}
          disabled={addedAnimation}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs ${
            addedAnimation
              ? 'bg-emerald-600 text-white'
              : 'bg-stone-900 hover:bg-stone-800 text-white hover:scale-105'
          }`}
          id={`btn-add-product-${product.id}`}
        >
          {addedAnimation ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Agregado</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>Agregar</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
