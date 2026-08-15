import React, { useState } from 'react';
import { 
  Paintbrush, 
  ShoppingCart, 
  User as UserIcon, 
  Search, 
  PhoneCall, 
  Calculator, 
  Palette, 
  FileText, 
  LogOut, 
  Package, 
  HelpCircle,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  onOpenCalculator: () => void;
  onOpenPalette: () => void;
  onOpenTechnicalRequest: () => void;
  onOpenDashboard: (tab?: 'orders' | 'tickets') => void;
  onOpenArchitectureModal: () => void;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onScrollToCatalog: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCalculator,
  onOpenPalette,
  onOpenTechnicalRequest,
  onOpenDashboard,
  onOpenArchitectureModal,
  onSelectCategory,
  searchQuery,
  setSearchQuery,
  onScrollToCatalog,
}) => {
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();
  const { itemCount, setIsCartOpen } = useCart();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200 shadow-xs">
      {/* Top utility bar */}
      <div className="bg-stone-900 text-stone-300 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Despacho express a nivel nacional | Envío gratis desde $150.000 COP
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={onOpenArchitectureModal}
              className="text-amber-400 hover:text-amber-300 flex items-center gap-1 font-medium transition-colors"
              id="btn-nav-architecture-docs"
            >
              <FileText className="w-3.5 h-3.5" />
              Arquitectura & Docs API
            </button>
            <button 
              onClick={onOpenTechnicalRequest}
              className="text-stone-300 hover:text-white flex items-center gap-1 transition-colors"
              id="btn-nav-tech-contact"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Línea Asistencia Técnica: (601) 745-8900
            </button>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-2.5 group"
              id="logo-brand"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-orange-500 flex items-center justify-center text-white shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
                <Paintbrush className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-stone-900 leading-none">
                  COLOR<span className="text-amber-600 font-black">LINK</span>
                </span>
                <span className="text-[10px] uppercase font-semibold tracking-wider text-stone-600">
                  Pinturas & Recubrimientos
                </span>
              </div>
            </a>
          </div>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar vinilos, esmaltes, impermeabilizantes, color..."
                className="w-full bg-stone-100/80 hover:bg-stone-100 focus:bg-white text-stone-800 text-sm pl-10 pr-4 py-2.5 rounded-lg border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-hidden transition-all"
                id="input-global-search"
              />
              <Search className="w-4 h-4 text-stone-600 absolute left-3.5 top-3" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-xs text-stone-600 hover:text-stone-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Quick Action Tools */}
          <div className="hidden lg:flex items-center space-x-1">
            <button
              onClick={onOpenCalculator}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-stone-700 hover:text-amber-600 hover:bg-amber-50/70 rounded-lg transition-colors"
              id="btn-nav-calculator"
            >
              <Calculator className="w-4 h-4 text-amber-600" />
              Calculadora m²
            </button>
            <button
              onClick={onOpenPalette}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-stone-700 hover:text-amber-600 hover:bg-amber-50/70 rounded-lg transition-colors"
              id="btn-nav-palette"
            >
              <Palette className="w-4 h-4 text-amber-600" />
              Carta de Colores
            </button>
            <button
              onClick={onOpenTechnicalRequest}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100/80 border border-amber-200/80 rounded-lg transition-colors"
              id="btn-nav-tech-request"
            >
              <HelpCircle className="w-4 h-4 text-amber-600" />
              Asesoría en Obra
            </button>
          </div>

          {/* User & Cart Controls */}
          <div className="flex items-center space-x-2.5">
            {/* User account dropdown or login trigger */}
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 py-1.5 px-3 rounded-lg hover:bg-stone-100 border border-stone-200 transition-colors text-left"
                  id="btn-user-profile-menu"
                >
                  <div className="w-7 h-7 rounded-full bg-stone-900 text-white text-xs font-bold flex items-center justify-center">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden sm:flex flex-col">
                    <span className="text-xs font-bold text-stone-900 line-clamp-1 max-w-[110px]">
                      {user.name.split(' ')[0]}
                    </span>
                    <span className="text-[10px] text-amber-700 uppercase font-bold tracking-tight">
                      {user.userType === 'contratista' ? 'Contratista' : 'Particular'}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-600" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-stone-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                    <div className="px-4 py-2 border-b border-stone-100">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-stone-900">{user.name}</p>
                        <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                          {user.userType === 'contratista' ? 'Contratista' : 'Particular'}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 truncate">{user.email}</p>
                      {(user.documentNumber || user.taxId) && (
                        <p className="text-[11px] font-mono text-stone-500 mt-0.5">
                          {user.documentType || (user.userType === 'contratista' ? 'NIT' : 'CC')}: {user.documentNumber || user.taxId}
                        </p>
                      )}
                      {user.companyName && (
                        <p className="text-[11px] text-amber-700 font-semibold mt-0.5">{user.companyName}</p>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        onOpenDashboard('orders');
                      }}
                      className="w-full px-4 py-2.5 text-left text-xs text-stone-700 hover:bg-stone-50 flex items-center gap-2.5"
                      id="menu-user-orders"
                    >
                      <Package className="w-4 h-4 text-stone-600" />
                      Mis Pedidos & Comprobantes
                    </button>

                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        onOpenDashboard('tickets');
                      }}
                      className="w-full px-4 py-2.5 text-left text-xs text-stone-700 hover:bg-stone-50 flex items-center gap-2.5"
                      id="menu-user-tickets"
                    >
                      <FileText className="w-4 h-4 text-stone-600" />
                      Mis Solicitudes Técnicas
                    </button>

                    <div className="border-t border-stone-100 my-1"></div>

                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        logout();
                      }}
                      className="w-full px-4 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2.5"
                      id="btn-logout"
                    >
                      <LogOut className="w-4 h-4 text-rose-500" />
                      Cerrar Sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openAuthModal('login')}
                  className="px-3 py-2 text-xs font-semibold text-stone-700 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors flex items-center gap-1.5"
                  id="btn-header-login"
                >
                  <UserIcon className="w-4 h-4 text-stone-600" />
                  <span className="hidden sm:inline">Ingresar</span>
                </button>
                <button
                  onClick={() => openAuthModal('register')}
                  className="hidden sm:flex px-3.5 py-2 text-xs font-bold text-white bg-stone-900 hover:bg-stone-800 rounded-lg shadow-xs transition-colors"
                  id="btn-header-register"
                >
                  Registrarse
                </button>
              </div>
            )}

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 text-stone-700 hover:text-stone-950 hover:bg-stone-100 rounded-lg transition-colors"
              aria-label="Ver carrito"
              id="btn-open-cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-600 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-600 hover:text-stone-900 rounded-lg"
              id="btn-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="mt-3 md:hidden">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar productos, colores o acabados..."
              className="w-full bg-stone-100 text-stone-800 text-sm pl-9 pr-4 py-2 rounded-lg border border-stone-200"
            />
            <Search className="w-4 h-4 text-stone-600 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-stone-200 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCalculator();
              }}
              className="flex items-center gap-2 px-3 py-2 text-sm text-stone-700 font-medium rounded-lg hover:bg-stone-100"
            >
              <Calculator className="w-4 h-4 text-amber-600" />
              Calculadora de Pintura por m²
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPalette();
              }}
              className="flex items-center gap-2 px-3 py-2 text-sm text-stone-700 font-medium rounded-lg hover:bg-stone-100"
            >
              <Palette className="w-4 h-4 text-amber-600" />
              Carta de Colores COLORLINK
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTechnicalRequest();
              }}
              className="flex items-center gap-2 px-3 py-2 text-sm text-amber-700 font-medium rounded-lg bg-amber-50"
            >
              <HelpCircle className="w-4 h-4 text-amber-600" />
              Solicitar Asesoría Técnica en Obra
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenArchitectureModal();
              }}
              className="flex items-center gap-2 px-3 py-2 text-sm text-stone-700 font-medium rounded-lg hover:bg-stone-100"
            >
              <FileText className="w-4 h-4 text-stone-600" />
              Ver Arquitectura del Sistema
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
