import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Filter, 
  Sparkles, 
  Calculator, 
  Palette, 
  Wrench, 
  CheckCircle2, 
  RefreshCw, 
  Package, 
  Layers, 
  ArrowRight,
  ShieldAlert,
  ChevronDown
} from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { Product, Order, TechnicalRequest } from './types';

// Components
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryList } from './components/CategoryList';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { PaintCalculator } from './components/PaintCalculator';
import { ColorPaletteViewer } from './components/ColorPaletteViewer';
import { AuthModal } from './components/AuthModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { TechnicalRequestModal } from './components/TechnicalRequestModal';
import { UserDashboardModal } from './components/UserDashboardModal';
import { ArchitectureInfoModal } from './components/ArchitectureInfoModal';
import { Footer } from './components/Footer';

function MainAppContent() {
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const { items } = useCart();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFinish, setSelectedFinish] = useState<string>('todos');
  const [sortBy, setSortBy] = useState<string>('featured');

  // Modals state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [calculatorOpen, setCalculatorOpen] = useState<boolean>(false);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [checkoutOpen, setCheckoutOpen] = useState<boolean>(false);
  const [technicalRequestOpen, setTechnicalRequestOpen] = useState<boolean>(false);
  const [dashboardOpen, setDashboardOpen] = useState<boolean>(false);
  const [dashboardInitialTab, setDashboardInitialTab] = useState<'orders' | 'tickets'>('orders');
  const [architectureModalOpen, setArchitectureModalOpen] = useState<boolean>(false);
  
  // Successful order state
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [completedGatewayInfo, setCompletedGatewayInfo] = useState<any>(null);

  const catalogRef = useRef<HTMLDivElement>(null);

  // Fetch products from backend
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory && selectedCategory !== 'todos') {
        params.append('category', selectedCategory);
      }
      if (searchQuery.trim()) {
        params.append('search', searchQuery.trim());
      }
      if (selectedFinish && selectedFinish !== 'todos') {
        params.append('finish', selectedFinish);
      }
      if (sortBy) {
        params.append('sort', sortBy);
      }

      const res = await fetch(`/api/products?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          setProducts(json.data || []);
        }
      }
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchQuery, selectedFinish, sortBy]);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenDashboard = (tab: 'orders' | 'tickets' = 'orders') => {
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }
    setDashboardInitialTab(tab);
    setDashboardOpen(true);
  };

  const handleOrderCompleted = (order: Order, gatewayInfo: any) => {
    setCompletedOrder(order);
    setCompletedGatewayInfo(gatewayInfo);
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-100/60 font-sans text-stone-900 selection:bg-amber-500 selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        onOpenCalculator={() => setCalculatorOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenTechnicalRequest={() => setTechnicalRequestOpen(true)}
        onOpenDashboard={handleOpenDashboard}
        onOpenArchitectureModal={() => setArchitectureModalOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          scrollToCatalog();
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onScrollToCatalog={scrollToCatalog}
      />

      {/* Hero Presentation Banner */}
      <HeroBanner
        onExploreCatalog={scrollToCatalog}
        onOpenCalculator={() => setCalculatorOpen(true)}
        onOpenTechnicalRequest={() => setTechnicalRequestOpen(true)}
      />

      {/* Unified Request Solution Banner (Addresses fragmentation problem) */}
      <div className="bg-amber-50 border-y border-amber-200/80 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-xs sm:text-sm text-stone-900">
                ¿Requieres formulación técnica o cotización por volumen para contratistas?
              </span>
              <p className="text-[11px] text-stone-600">
                Ingresa tus metros cuadrados y patología de superficie para generar una orden técnica unificada.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTechnicalRequestOpen(true)}
              className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
              id="btn-banner-tech"
            >
              <Wrench className="w-3.5 h-3.5 text-amber-400" />
              <span>Radicar Solicitud en Obra</span>
            </button>
            <button
              onClick={() => setArchitectureModalOpen(true)}
              className="px-3 py-2 bg-white hover:bg-stone-50 border border-stone-300 text-stone-700 rounded-lg text-xs font-semibold transition-colors"
            >
              Docs Stack
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        
        {/* Categories Pills */}
        <section>
          <CategoryList
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
          />
        </section>

        {/* Catalog Header & Filters Bar */}
        <section ref={catalogRef} className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight flex items-center gap-2">
                <span>Catálogo de Productos</span>
                <span className="text-xs bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-full">
                  {products.length} {products.length === 1 ? 'disponible' : 'disponibles'}
                </span>
              </h2>
              {searchQuery && (
                <p className="text-xs text-stone-500 mt-1">
                  Resultados para la búsqueda: <strong className="text-stone-900">"{searchQuery}"</strong>
                </p>
              )}
            </div>

            {/* Filter selectors */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              {/* Finish selector */}
              <div className="flex items-center gap-1.5 bg-white border border-stone-200 px-3 py-1.5 rounded-xl shadow-xs">
                <span className="text-stone-500 font-semibold">Acabado:</span>
                <select
                  value={selectedFinish}
                  onChange={(e) => setSelectedFinish(e.target.value)}
                  className="bg-transparent font-bold text-stone-800 focus:outline-hidden cursor-pointer"
                >
                  <option value="todos">Todos los acabados</option>
                  <option value="mate">Mate</option>
                  <option value="satinado">Satinado</option>
                  <option value="brillante">Brillante</option>
                </select>
              </div>

              {/* Sort selector */}
              <div className="flex items-center gap-1.5 bg-white border border-stone-200 px-3 py-1.5 rounded-xl shadow-xs">
                <span className="text-stone-500 font-semibold">Ordenar:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent font-bold text-stone-800 focus:outline-hidden cursor-pointer"
                >
                  <option value="featured">Destacados</option>
                  <option value="price-asc">Precio: Menor a Mayor</option>
                  <option value="price-desc">Precio: Mayor a Menor</option>
                  <option value="rating">Mayor Calificación</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-3">
              <RefreshCw className="w-8 h-8 text-amber-600 animate-spin" />
              <p className="text-xs text-stone-500 font-medium">Cargando catálogo técnico de pinturas...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-stone-900 text-sm">No se encontraron productos con estos criterios</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Intenta cambiando la categoría o eliminando los filtros de búsqueda.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('todos');
                  setSearchQuery('');
                  setSelectedFinish('todos');
                }}
                className="mt-2 px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800"
              >
                Limpiar Filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenDetail={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Feature Banner: Interactive Color Studio & Paint Calculator Preview */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          
          {/* Card 1: Calculadora */}
          <div className="bg-gradient-to-br from-stone-900 to-stone-850 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-xl border border-stone-800">
            <div className="space-y-3 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-black">
                Calculadora Profesional de Litros por m²
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed max-w-md">
                Evita comprar de más o quedarte sin material a mitad de obra. Ingresa el largo, alto y tipo de muro para calcular galones y cubetas con precisión.
              </p>
            </div>

            <div className="pt-6 relative z-10">
              <button
                onClick={() => setCalculatorOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-amber-500/20 transition-all"
                id="btn-card-calc"
              >
                <span>Calcular Rendimiento de mi Proyecto</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: Carta de Color */}
          <div className="bg-gradient-to-br from-stone-900 to-stone-850 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-xl border border-stone-800">
            <div className="space-y-3 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Palette className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-black">
                Carta Digital de Color COLORLINK
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed max-w-md">
                Explora más de 20 tonos clasificados en Neutros, Cálidos, Fríos y Tendencia con visualizador de muro en tiempo real y códigos de tinte oficial.
              </p>
            </div>

            <div className="pt-6 relative z-10">
              <button
                onClick={() => setPaletteOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold flex items-center gap-2 transition-all"
                id="btn-card-palette"
              >
                <span>Abrir Simulador de Tonos</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </section>

      </main>

      {/* Global Modals & Drawers */}
      
      {/* 1. Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onOpenTechnicalRequest={() => setTechnicalRequestOpen(true)}
        />
      )}

      {/* 2. Paint Calculator Modal */}
      {calculatorOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
          <PaintCalculator
            products={products}
            onSelectProduct={(p) => {
              setCalculatorOpen(false);
              setSelectedProduct(p);
            }}
            onClose={() => setCalculatorOpen(false)}
          />
        </div>
      )}

      {/* 3. Color Palette Modal */}
      {paletteOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
          <ColorPaletteViewer
            onClose={() => setPaletteOpen(false)}
            onSelectColorForSearch={(colorName) => {
              setSearchQuery(colorName);
              setPaletteOpen(false);
              scrollToCatalog();
            }}
          />
        </div>
      )}

      {/* 4. Cart Slide-over Drawer */}
      <CartDrawer
        onProceedToCheckout={() => {
          if (!isAuthenticated) {
            openAuthModal('login');
          } else {
            setCheckoutOpen(true);
          }
        }}
      />

      {/* 5. Checkout Modal (Payment Gateways integration) */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onOrderCompleted={handleOrderCompleted}
      />

      {/* 6. Order Success Confirmation Modal */}
      <OrderSuccessModal
        order={completedOrder}
        gatewayInfo={completedGatewayInfo}
        onClose={() => setCompletedOrder(null)}
        onViewOrders={() => {
          setCompletedOrder(null);
          handleOpenDashboard('orders');
        }}
      />

      {/* 7. Technical Request & Quote Modal */}
      <TechnicalRequestModal
        isOpen={technicalRequestOpen}
        onClose={() => setTechnicalRequestOpen(false)}
        onRequestSubmitted={() => {
          // Can refresh dashboard or show alert
        }}
      />

      {/* 8. User Dashboard Modal */}
      <UserDashboardModal
        isOpen={dashboardOpen}
        onClose={() => setDashboardOpen(false)}
        initialTab={dashboardInitialTab}
      />

      {/* 9. Architecture Docs Modal */}
      <ArchitectureInfoModal
        isOpen={architectureModalOpen}
        onClose={() => setArchitectureModalOpen(false)}
      />

      {/* 10. Auth Modal */}
      <AuthModal />

      {/* Global Footer */}
      <Footer
        onOpenCalculator={() => setCalculatorOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenTechnicalRequest={() => setTechnicalRequestOpen(true)}
        onOpenArchitectureModal={() => setArchitectureModalOpen(true)}
      />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <MainAppContent />
      </CartProvider>
    </AuthProvider>
  );
}
