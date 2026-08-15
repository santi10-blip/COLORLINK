import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShieldCheck, 
  Droplet, 
  Clock, 
  Sparkles, 
  Plus, 
  Minus, 
  Check, 
  FileText,
  Truck,
  Layers,
  ChevronRight
} from 'lucide-react';
import { Product, ProductSize, PaintColor, PaintFinish } from '../types';
import { useCart } from '../context/CartContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenTechnicalRequest: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onOpenTechnicalRequest,
}) => {
  if (!product) return null;

  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    product.sizes.length > 1 ? product.sizes[1] : product.sizes[0]
  );
  const [selectedColor, setSelectedColor] = useState<PaintColor | undefined>(
    product.colors.length > 0 ? product.colors[0] : undefined
  );
  const [selectedFinish, setSelectedFinish] = useState<PaintFinish | undefined>(
    product.finishes.length > 0 ? product.finishes[0] : undefined
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'descripcion' | 'ficha' | 'aplicacion'>('descripcion');
  const [addedAnimation, setAddedAnimation] = useState(false);

  const unitPrice = Math.round(product.basePrice * selectedSize.priceMultiplier);
  const totalPrice = unitPrice * quantity;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, selectedFinish, quantity);
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden relative max-h-[92vh] flex flex-col">
        {/* Modal Header bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-200 bg-stone-50/70">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-bold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded">
              {product.category}
            </span>
            <span className="text-xs text-stone-600">Código Ref: {product.slug}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-600 hover:text-stone-900 rounded-lg hover:bg-stone-200 transition-colors"
            id="btn-close-product-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-7 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Product Images & Color preview simulation */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-inner">
                <img
                  src={product.images[activeImageIndex] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {/* Live color simulation circle overlay */}
                {selectedColor && (
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs px-3 py-2 rounded-xl shadow-md border border-stone-200 flex items-center gap-2.5">
                    <span
                      className="w-6 h-6 rounded-full border border-stone-300 shadow-inner shrink-0"
                      style={{ backgroundColor: selectedColor.hex }}
                    />
                    <div className="text-[11px] leading-tight">
                      <div className="font-bold text-stone-900">{selectedColor.name}</div>
                      <div className="text-stone-600">{selectedColor.code}</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Multiple images thumbnail row */}
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImageIndex(i)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        activeImageIndex === i ? 'border-amber-500 scale-105' : 'border-stone-200 opacity-70'
                      }`}
                    >
                      <img src={img} alt="Miniatura" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Warranty & Delivery Badges */}
              <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 space-y-2 text-xs text-stone-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Garantía de fábrica: {product.specs.garantiaAnos ? `${product.specs.garantiaAnos} Años` : '100% Certificada'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-amber-600" />
                  <span>Despacho a nivel nacional con empaque de seguridad</span>
                </div>
              </div>
            </div>

            {/* Right: Product Details & Selectors */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex items-center gap-1 text-xs text-stone-500 mb-1">
                  <div className="flex items-center text-amber-500">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-stone-900 ml-1">{product.rating}</span>
                  </div>
                  <span>• {product.reviewsCount} evaluaciones verificadas</span>
                  <span className="text-emerald-700 font-bold ml-auto bg-emerald-50 px-2 py-0.5 rounded">
                    En Stock ({product.stock} disp.)
                  </span>
                </div>

                <h1 className="text-xl sm:text-2xl font-black text-stone-900 leading-tight">
                  {product.name}
                </h1>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">
                  {product.tagline}
                </p>
              </div>

              {/* 1. Size / Presentation Selector */}
              {product.sizes.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    1. Selecciona Presentación / Formato:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {product.sizes.map((size) => {
                      const isSel = selectedSize.id === size.id;
                      const calculatedPrice = Math.round(product.basePrice * size.priceMultiplier);
                      return (
                        <button
                          key={size.id}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`p-2.5 rounded-xl border text-left transition-all ${
                            isSel
                              ? 'border-amber-500 bg-amber-500/10 text-amber-950 font-bold shadow-xs'
                              : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                          }`}
                        >
                          <div className="text-xs">{size.label}</div>
                          <div className="text-xs font-bold text-stone-900 mt-0.5">
                            {formatCurrency(calculatedPrice)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2. Color Palette Selector (if applicable) */}
              {product.colors.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                      2. Selecciona Tono / Carta de Color:
                    </label>
                    {selectedColor && (
                      <span className="text-xs font-semibold text-amber-700">
                        {selectedColor.name} ({selectedColor.code})
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto p-1.5 rounded-xl bg-stone-50 border border-stone-200">
                    {product.colors.map((color, idx) => {
                      const isSel = selectedColor?.code === color.code;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedColor(color)}
                          className={`group relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-all ${
                            isSel
                              ? 'border-stone-900 bg-white shadow-xs scale-105 font-bold'
                              : 'border-stone-200 bg-white/70 hover:bg-white text-stone-700'
                          }`}
                          title={`${color.name} - ${color.code}`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-stone-300 shadow-inner"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span className="text-xs text-stone-800">{color.name}</span>
                          {isSel && <Check className="w-3 h-3 text-stone-900" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. Finish Selector */}
              {product.finishes.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    3. Acabado:
                  </label>
                  <div className="flex gap-2">
                    {product.finishes.map((finish) => {
                      const isSel = selectedFinish === finish;
                      return (
                        <button
                          key={finish}
                          type="button"
                          onClick={() => setSelectedFinish(finish)}
                          className={`px-3.5 py-1.5 rounded-lg text-xs capitalize border transition-all ${
                            isSel
                              ? 'border-stone-900 bg-stone-900 text-white font-bold'
                              : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100'
                          }`}
                        >
                          {finish}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Pricing & Add to cart row */}
              <div className="p-4 rounded-xl bg-stone-100/70 border border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-stone-500 font-medium">Precio Total Unitario:</div>
                    <div className="text-2xl font-black text-stone-900">
                      {formatCurrency(totalPrice)}
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 bg-white border border-stone-200 rounded-xl p-1 shadow-xs">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-7 h-7 rounded-lg text-stone-700 hover:bg-stone-100 flex items-center justify-center"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-stone-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-7 h-7 rounded-lg text-stone-700 hover:bg-stone-100 flex items-center justify-center"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <button
                    onClick={handleAddToCart}
                    disabled={addedAnimation}
                    className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md ${
                      addedAnimation
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white'
                    }`}
                    id="btn-modal-add-to-cart"
                  >
                    {addedAnimation ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>¡Agregado al Carrito!</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Agregar al Carrito • {formatCurrency(totalPrice)}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      onClose();
                      onOpenTechnicalRequest();
                    }}
                    className="px-3 py-3 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-xs font-semibold"
                    title="Solicitar cotización técnica para contratistas u obras"
                  >
                    Cotizar Obra
                  </button>
                </div>
              </div>

              {/* Technical Specifications Tabs */}
              <div className="pt-2 border-t border-stone-200">
                <div className="flex border-b border-stone-200 gap-4 text-xs font-bold text-stone-600">
                  <button
                    onClick={() => setActiveTab('descripcion')}
                    className={`pb-2 border-b-2 transition-colors ${
                      activeTab === 'descripcion' ? 'border-amber-600 text-amber-700' : 'border-transparent hover:text-stone-900'
                    }`}
                  >
                    Descripción
                  </button>
                  <button
                    onClick={() => setActiveTab('ficha')}
                    className={`pb-2 border-b-2 transition-colors ${
                      activeTab === 'ficha' ? 'border-amber-600 text-amber-700' : 'border-transparent hover:text-stone-900'
                    }`}
                  >
                    Ficha Técnica
                  </button>
                  <button
                    onClick={() => setActiveTab('aplicacion')}
                    className={`pb-2 border-b-2 transition-colors ${
                      activeTab === 'aplicacion' ? 'border-amber-600 text-amber-700' : 'border-transparent hover:text-stone-900'
                    }`}
                  >
                    Método de Aplicación
                  </button>
                </div>

                <div className="py-3 text-xs text-stone-600 leading-relaxed">
                  {activeTab === 'descripcion' && (
                    <p>{product.description}</p>
                  )}

                  {activeTab === 'ficha' && (
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="p-2 bg-stone-50 rounded">
                        <span className="font-bold text-stone-800">Rendimiento:</span> {product.specs.rendimientoM2PorLitro}
                      </div>
                      <div className="p-2 bg-stone-50 rounded">
                        <span className="font-bold text-stone-800">Secado al tacto:</span> {product.specs.tiempoSecadoAlTacto}
                      </div>
                      <div className="p-2 bg-stone-50 rounded">
                        <span className="font-bold text-stone-800">Segunda mano:</span> {product.specs.tiempoSegundaMano}
                      </div>
                      <div className="p-2 bg-stone-50 rounded">
                        <span className="font-bold text-stone-800">Diluyente:</span> {product.specs.diluyente}
                      </div>
                    </div>
                  )}

                  {activeTab === 'aplicacion' && (
                    <div className="space-y-1.5 text-[11px]">
                      <div>
                        <span className="font-bold text-stone-800">Herramientas:</span> {product.specs.metodoAplicacion.join(', ')}
                      </div>
                      <div>
                        <span className="font-bold text-stone-800">Superficies:</span> {product.specs.superficiesRecomendadas.join(', ')}
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
