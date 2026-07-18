import React, { useState, useEffect } from 'react';
import {
  Smartphone,
  Search,
  Heart,
  ShoppingCart,
  User,
  ChevronDown,
  Menu,
  X,
  PhoneCall,
  Laptop,
  Headphones,
  Camera,
  Trash2,
  Gamepad2,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sun,
  Moon
} from 'lucide-react';
import { CartItem, Page } from '../types';
import { useTranslation, LanguageCode, ALL_LANGUAGES } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
// @ts-ignore
import clickToZLogo from '../assets/images/click_to_z_logo_v2_1784067671889.jpg';

interface HeaderProps {
  page: Page;
  onNavigate: (page: Page) => void;
  cart: CartItem[];
  onRemoveFromCart: (id: string, color?: string, size?: string) => void;
  wishlistCount: number;
  onSearch: (query: string) => void;
  onSelectCategory: (category: string) => void;
  currentUser: { name: string; email: string; role?: 'user' | 'sub_admin' | 'admin' } | null;
  onLogout: () => void;
}

export default function Header({
  page,
  onNavigate,
  cart,
  onRemoveFromCart,
  wishlistCount,
  onSearch,
  onSelectCategory,
  currentUser,
  onLogout
}: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  const [searchVal, setSearchVal] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPagesDropdown, setShowPagesDropdown] = useState(false);
  const [showProductsDropdown, setShowProductsDropdown] = useState(false);
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/categories`)
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setCategories(data);
        }
      })
      .catch(err => console.error('Error fetching categories in Header:', err));
  }, []);

  const { language: selectedLanguage, setLanguage: setSelectedLanguage, t } = useTranslation();

  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [langSearch, setLangSearch] = useState('');

  const renderFlag = (lang: string) => {
    switch (lang) {
      case 'Bng':
        return (
          <span className="w-4 h-3 bg-emerald-600 rounded-sm inline-flex items-center justify-center flex-shrink-0 relative overflow-hidden">
            <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
          </span>
        );
      case 'Esp':
        return (
          <span className="w-4 h-3 bg-red-600 rounded-sm inline-block flex-shrink-0 relative overflow-hidden">
            <span className="absolute top-1/3 left-0 right-0 h-1/3 bg-yellow-400" />
          </span>
        );
      case 'Ger':
        return (
          <span className="w-4 h-3 bg-black rounded-sm inline-block flex-shrink-0 relative overflow-hidden">
            <span className="absolute top-1/3 left-0 w-full h-1/3 bg-red-600" />
            <span className="absolute bottom-0 left-0 w-full h-1/3 bg-yellow-500" />
          </span>
        );
      case 'Eng':
      default:
        return (
          <span className="w-4 h-3 bg-blue-600 rounded-sm inline-block flex-shrink-0 relative overflow-hidden">
            <span className="absolute top-0 left-0 w-full h-1/2 bg-red-600" />
            <span className="absolute bottom-0 left-0 w-full h-1/2 bg-white" />
          </span>
        );
    }
  };

  const getLanguageFlag = (code: string) => {
    const clean = code.toLowerCase();
    if (clean === 'eng' || clean === 'en') {
      return renderFlag('Eng');
    }
    if (clean === 'bng' || clean === 'bn') {
      return renderFlag('Bng');
    }
    if (clean === 'esp' || clean === 'es') {
      return renderFlag('Esp');
    }
    if (clean === 'ger' || clean === 'de') {
      return renderFlag('Ger');
    }

    const found = ALL_LANGUAGES.find(l => l.code.toLowerCase() === clean);
    return found ? <span className="text-sm leading-none flex-shrink-0">{found.flag}</span> : renderFlag('Eng');
  };

  const getLanguageName = (code: string) => {
    const clean = code.toLowerCase();
    if (clean === 'eng' || clean === 'en') return 'English';
    if (clean === 'bng' || clean === 'bn') return 'বাংলা';
    if (clean === 'esp' || clean === 'es') return 'Español';
    if (clean === 'ger' || clean === 'de') return 'Deutsch';

    const found = ALL_LANGUAGES.find(l => l.code.toLowerCase() === clean);
    return found ? found.name : code;
  };

  // Cart totals
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchVal);
    onNavigate('shop');
  };

  const selectCat = (cat: string) => {
    onSelectCategory(cat);
    onNavigate('shop');
    setShowCategoryMenu(false);
  };

  const navTo = (target: Page) => {
    onNavigate(target);
    setMobileMenuOpen(false);
    setShowPagesDropdown(false);
    setShowProductsDropdown(false);
  };

  return (
    <header className="w-full relative z-40 bg-white">
      {/* 1. Top Utility Bar */}
      <div className="bg-[#f7f7f7] border-b border-gray-100 text-[11px] text-gray-500 font-sans py-2.5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2">
          {/* Hotline */}
          <div className="flex items-center gap-2">
            <span className="bg-[#2fae4e] text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1">
              <PhoneCall className="w-2.5 h-2.5" />
              Hotline 24/7
            </span>
            <span className="font-bold text-gray-700">(025) 3886 25 16</span>
          </div>

          {/* Right Links */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-gray-500">
            <button className="hover:text-[#2fae4e] cursor-pointer whitespace-nowrap">{t('sellOnSwoo')}</button>
            <span className="text-gray-300">|</span>
            <button className="hover:text-[#2fae4e] cursor-pointer whitespace-nowrap">{t('orderTracking')}</button>
            <span className="text-gray-300">|</span>
            
            {/* Currency Selector */}
            <div className="relative whitespace-nowrap">
              <button 
                onClick={() => {
                  setShowCurrencyDropdown(!showCurrencyDropdown);
                  setShowLanguageDropdown(false);
                }}
                className="flex items-center gap-1 hover:text-[#2fae4e] text-gray-500 cursor-pointer focus:outline-none py-1 px-1.5 rounded-md hover:bg-gray-100 transition-colors"
              >
                <span className="font-semibold">{selectedCurrency}</span>
                <ChevronDown className="w-3 h-3 text-gray-400 transition-transform duration-200" style={{ transform: showCurrencyDropdown ? 'rotate(180deg)' : 'none' }} />
              </button>
              
              {showCurrencyDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowCurrencyDropdown(false)} />
                  <div className="absolute right-0 top-full mt-2 w-28 bg-white border border-gray-100 rounded-xl shadow-xl py-1.5 z-50 text-xs font-semibold text-gray-700 animate-slide-up">
                    {['USD', 'EUR', 'BDT', 'GBP'].map((cur) => (
                      <button
                        key={cur}
                        onClick={() => {
                          setSelectedCurrency(cur);
                          setShowCurrencyDropdown(false);
                        }}
                        className={`w-full text-left px-3 py-2 hover:bg-gray-50 hover:text-[#2fae4e] flex items-center justify-between ${
                          selectedCurrency === cur ? 'text-[#2fae4e] bg-green-50/50' : ''
                        }`}
                      >
                        <span>{cur}</span>
                        <span className="text-[10px] text-gray-400 font-mono">
                          {cur === 'USD' ? '$' : cur === 'EUR' ? '€' : cur === 'BDT' ? '৳' : '£'}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <span className="text-gray-300">|</span>

            {/* Language Selector */}
            <div className="relative whitespace-nowrap">
              <button 
                onClick={() => {
                  setShowLanguageDropdown(!showLanguageDropdown);
                  setShowCurrencyDropdown(false);
                  setLangSearch(''); // Reset search when opened
                }}
                className="flex items-center gap-1.5 hover:text-[#2fae4e] text-gray-500 cursor-pointer focus:outline-none py-1 px-1.5 rounded-md hover:bg-gray-100 transition-colors"
              >
                {getLanguageFlag(selectedLanguage)}
                <span className="font-semibold">{getLanguageName(selectedLanguage)}</span>
                <ChevronDown className="w-3 h-3 text-gray-400 transition-transform duration-200" style={{ transform: showLanguageDropdown ? 'rotate(180deg)' : 'none' }} />
              </button>

              {showLanguageDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowLanguageDropdown(false)} />
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-1.5 z-50 text-xs font-semibold text-gray-700 animate-slide-up flex flex-col">
                    {/* Search box */}
                    <div className="px-2.5 py-1.5 border-b border-gray-100 sticky top-0 bg-white z-10">
                      <input
                        type="text"
                        placeholder="Search language..."
                        value={langSearch}
                        onChange={(e) => setLangSearch(e.target.value)}
                        className="w-full px-2 py-1 text-xs border border-gray-200 rounded-md focus:outline-none focus:border-[#2fae4e] font-normal"
                        onClick={(e) => e.stopPropagation()} // Prevent dropdown close when typing
                      />
                    </div>
                    {/* Scrollable List */}
                    <div className="max-h-60 overflow-y-auto py-1">
                      {ALL_LANGUAGES.filter(lang => 
                        lang.name.toLowerCase().includes(langSearch.toLowerCase()) ||
                        lang.code.toLowerCase().includes(langSearch.toLowerCase())
                      ).map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setSelectedLanguage(lang.code as LanguageCode);
                            setShowLanguageDropdown(false);
                          }}
                          className={`w-full text-left px-3 py-2 hover:bg-gray-50 hover:text-[#2fae4e] flex items-center gap-2.5 ${
                            selectedLanguage.toLowerCase() === lang.code.toLowerCase() ||
                            (selectedLanguage === 'Eng' && lang.code === 'en') ||
                            (selectedLanguage === 'Bng' && lang.code === 'bn') ||
                            (selectedLanguage === 'Esp' && lang.code === 'es') ||
                            (selectedLanguage === 'Ger' && lang.code === 'de')
                              ? 'text-[#2fae4e] bg-green-50/50' 
                              : ''
                          }`}
                        >
                          {getLanguageFlag(lang.code)}
                          <span>{lang.name}</span>
                        </button>
                      ))}
                      {ALL_LANGUAGES.filter(lang => 
                        lang.name.toLowerCase().includes(langSearch.toLowerCase()) ||
                        lang.code.toLowerCase().includes(langSearch.toLowerCase())
                      ).length === 0 && (
                        <div className="px-3 py-2 text-xs text-gray-400 text-center font-normal">
                          No language found
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Navbar */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer select-none" onClick={() => navTo('home')}>
            <img 
              src={clickToZLogo} 
              alt="Click To Z" 
              className="h-16 md:h-24 w-auto object-contain -my-4"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 font-sans text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
            <button
              onClick={() => navTo('home')}
              className={`hover:text-[#2fae4e] transition-colors cursor-pointer ${
                page === 'home' ? 'text-[#2fae4e]' : ''
              }`}
            >
              {t('home')}
            </button>

            {/* Pages dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowPagesDropdown(!showPagesDropdown);
                  setShowProductsDropdown(false);
                }}
                className="hover:text-[#2fae4e] transition-colors flex items-center gap-1 cursor-pointer"
              >
                {t('about')} ▾
              </button>
              {showPagesDropdown && (
                <div className="absolute top-full left-0 mt-3 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-50 animate-slide-up">
                  <button
                    onClick={() => navTo('about')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-gray-50 hover:text-[#2fae4e] block"
                  >
                    {t('about')}
                  </button>
                  <button
                    onClick={() => navTo('contact')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-gray-50 hover:text-[#2fae4e] block"
                  >
                    {t('contact')}
                  </button>
                  <button
                    onClick={() => navTo('checkout')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-gray-50 hover:text-[#2fae4e] block"
                  >
                    {t('checkout')}
                  </button>
                  <hr className="my-1 border-gray-100" />
                  {currentUser ? (
                    <button
                      onClick={onLogout}
                      className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-red-50 text-red-600 block"
                    >
                      {t('logout')} ({currentUser.name})
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => navTo('login')}
                        className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-gray-50 hover:text-[#2fae4e] block"
                      >
                        {t('login')}
                      </button>
                      <button
                        onClick={() => navTo('register')}
                        className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-gray-50 hover:text-[#2fae4e] block"
                      >
                        {t('register')}
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Products dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowProductsDropdown(!showProductsDropdown);
                  setShowPagesDropdown(false);
                }}
                className="hover:text-[#2fae4e] transition-colors flex items-center gap-1 cursor-pointer"
              >
                PRODUCTS ▾
              </button>
              {showProductsDropdown && (
                <div className="absolute top-full left-0 mt-3 w-56 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-50 animate-slide-up max-h-96 overflow-y-auto">
                  <button
                    onClick={() => {
                      onSelectCategory('');
                      navTo('shop');
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-gray-50 hover:text-[#2fae4e]"
                  >
                    VIEW ALL PRODUCTS
                  </button>
                  <hr className="my-1 border-gray-100" />
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => selectCat(cat.name)}
                      className="w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-gray-50 hover:text-[#2fae4e] flex items-center gap-2 uppercase"
                    >
                      <span className="text-gray-400">✨</span> {t(cat.name)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button onClick={() => navTo('contact')} className="hover:text-[#2fae4e] transition-colors cursor-pointer">
              {t('contact')}
            </button>
          </nav>

          {/* Right Area Icons & Status */}
          <div className="flex items-center gap-4">
            {/* Logged-in/Register welcome stack */}
            <div className="hidden md:flex items-center gap-2 relative group py-2">
              {currentUser ? (
                <>
                  <div className="flex items-center gap-2.5 hover:bg-gray-50 p-1.5 rounded-xl transition-all cursor-pointer group-hover:bg-gray-50">
                    <button 
                      onClick={() => navTo('dashboard')}
                      className="flex items-center gap-2.5 focus:outline-none cursor-pointer"
                      title="Go to Dashboard"
                    >
                      <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#2fae4e] flex items-center justify-center font-bold border border-emerald-200/50 shadow-sm group-hover:scale-105 transition-transform">
                        {currentUser.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{t('welcomeBack').toUpperCase()}</span>
                        <span className="text-[11px] font-bold text-[#1a1a1a] group-hover:text-[#2fae4e] transition-colors flex items-center gap-0.5">
                          {currentUser.name} <ChevronDown className="w-3 h-3 text-gray-400" />
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Dropdown Menu on Hover */}
                  <div className="absolute right-0 top-full mt-0.5 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl py-3 px-1 z-50 transition-all duration-200 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0">
                    <div className="px-3 pb-2.5 mb-2 border-b border-gray-100">
                      <p className="text-xs font-black text-gray-900 truncate">{currentUser.name}</p>
                      <p className="text-[10px] text-gray-400 truncate mt-0.5">{currentUser.email}</p>
                      <span className={`inline-block text-[8px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full mt-1.5 ${
                        currentUser.role === 'admin' 
                          ? 'bg-blue-50 text-blue-600 border border-blue-100'
                          : currentUser.role === 'sub_admin'
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          : 'bg-amber-50 text-amber-600 border border-amber-100'
                      }`}>
                        {currentUser.role || 'user'}
                      </span>
                    </div>
                    <button
                      onClick={() => navTo('dashboard')}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 hover:text-[#2fae4e] rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      📊 Dashboard
                    </button>
                    <button
                      onClick={onLogout}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2 mt-1 cursor-pointer"
                    >
                      🚪 Logout
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 border border-gray-200">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{t('welcomeBack').toUpperCase()}</span>
                    <div className="text-[11px] font-bold text-[#1a1a1a] flex gap-1">
                      <button onClick={() => navTo('login')} className="hover:text-[#2fae4e] cursor-pointer">{t('login')}</button>
                      <span>·</span>
                      <button onClick={() => navTo('register')} className="hover:text-[#2fae4e] cursor-pointer">{t('register')}</button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer group"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-gray-700 group-hover:scale-110 group-hover:text-[#2fae4e] transition-colors" />
              ) : (
                <Sun className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-colors" />
              )}
            </button>

            {/* Wishlist Icon */}
            <button
              onClick={() => {
                onSelectCategory('');
                navTo('shop');
              }}
              title="View Wishlist"
              className="relative p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer group"
            >
              <Heart className="w-5 h-5 text-gray-700 group-hover:scale-110 group-hover:text-red-500 transition-colors" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white font-mono text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Icon with Dropdown toggle */}
            <div className="relative">
              <button
                onClick={() => setShowCartDropdown(!showCartDropdown)}
                className="bg-[#f7f7f7] border border-gray-200 rounded-xl px-3 py-1.5 flex items-center gap-3 hover:bg-gray-100 transition-all cursor-pointer group"
              >
                <div className="relative p-1">
                  <ShoppingCart className="w-5 h-5 text-[#2fae4e] group-hover:scale-110 transition-transform" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#2fae4e] text-white font-mono text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                      {cartItemCount}
                    </span>
                  )}
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="text-[9px] font-bold text-gray-400 uppercase">CART</span>
                  <span className="text-xs font-bold text-[#1a1a1a]">${cartSubtotal.toFixed(2)}</span>
                </div>
              </button>

              {/* Cart Dropdown popup */}
              {showCartDropdown && (
                <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-100 rounded-2xl shadow-2xl p-4 z-50 animate-slide-up">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-3">
                    <span className="font-bold text-xs text-[#1a1a1a] uppercase">Shopping Cart ({cartItemCount})</span>
                    <button onClick={() => setShowCartDropdown(false)} className="text-gray-400 hover:text-gray-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {cart.length === 0 ? (
                    <div className="text-center py-6">
                      <ShoppingCart className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                      <p className="text-xs text-gray-400 font-medium">Your Swoo cart is currently empty.</p>
                      <button
                        onClick={() => {
                          setShowCartDropdown(false);
                          navTo('shop');
                        }}
                        className="mt-3 text-xs bg-[#2fae4e] hover:bg-[#228b3c] text-white font-bold px-4 py-2 rounded-lg"
                      >
                        Start Shopping
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Cart Item rows */}
                      <div className="flex flex-col gap-3 max-h-60 overflow-y-auto mb-3 pr-1">
                        {cart.map((item) => (
                          <div key={`${item.product.id}-${item.selectedColor || ''}`} className="flex items-center gap-3 text-left">
                            <img
                              src={item.product.image || undefined}
                              alt={item.product.name}
                              referrerPolicy="no-referrer"
                              className="w-10 h-10 object-contain bg-gray-50 border border-gray-100 rounded p-1"
                            />
                            <div className="flex-1 min-w-0">
                              <h5 className="text-[11px] font-bold text-gray-800 truncate">{item.product.name}</h5>
                              <p className="text-[10px] text-gray-400 mt-0.5">
                                Qty: {item.quantity} · {item.selectedColor || 'Default'}
                              </p>
                              <p className="text-xs font-bold text-red-600 mt-0.5">
                                ${item.product.price.toFixed(2)}
                              </p>
                            </div>
                            <button
                              onClick={() => onRemoveFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                              className="text-gray-400 hover:text-red-500 p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-gray-100 pt-3">
                        <div className="flex items-center justify-between mb-3 text-sm">
                          <span className="font-semibold text-gray-500">Subtotal:</span>
                          <span className="font-bold text-gray-900">${cartSubtotal.toFixed(2)}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => {
                              setShowCartDropdown(false);
                              navTo('cart');
                            }}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold py-2 rounded-lg"
                          >
                            VIEW CART
                          </button>
                          <button
                            onClick={() => {
                              setShowCartDropdown(false);
                              navTo('checkout');
                            }}
                            className="bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-bold py-2 rounded-lg"
                          >
                            CHECKOUT
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Green Promo Strip with Categories & Search */}
      <div className="bg-[#2fae4e] text-white py-3.5 shadow-md">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {/* Categories dropdown */}
            <div className="relative w-full sm:w-auto">
              <button
                onClick={() => setShowCategoryMenu(!showCategoryMenu)}
                className="w-full bg-black/15 hover:bg-black/25 transition-all text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg flex items-center justify-between sm:justify-start gap-2.5 cursor-pointer"
              >
                <Menu className="w-4 h-4" />
                <span>{t('allCategories')}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {showCategoryMenu && (
                <div className="absolute top-full left-0 mt-2 w-full sm:w-60 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-50 text-gray-800 animate-slide-up max-h-80 overflow-y-auto">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => selectCat(cat.name)}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold hover:bg-gray-50 hover:text-[#2fae4e] block capitalize border-b border-gray-50 last:border-0"
                    >
                      {t(cat.name)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Input bar */}
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-white rounded-lg overflow-hidden w-full sm:w-80 md:w-96 text-gray-800 shadow-inner">
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="px-4 py-2.5 text-xs focus:outline-none w-full bg-transparent placeholder-gray-400"
              />
              <button type="submit" className="bg-black text-white hover:bg-gray-900 px-4 py-2.5 cursor-pointer">
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Trust badges */}
          <div className="hidden md:flex items-center gap-5 text-[10px] font-extrabold tracking-widest text-emerald-50">
            <div className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-amber-300" />
              <span>FREE SHIPPING OVER $199</span>
            </div>
            <span className="text-emerald-700 font-normal">|</span>
            <div className="flex items-center gap-1.5">
              <RotateCcw className="w-4 h-4 text-amber-300" />
              <span>30 DAYS MONEY BACK</span>
            </div>
            <span className="text-emerald-700 font-normal">|</span>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              <span>100% SECURE PAYMENT</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/60 z-50 animate-fade-in flex">
          <div className="w-72 bg-white h-full shadow-2xl p-6 flex flex-col gap-6 animate-slide-right overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <span className="font-extrabold text-gray-900 tracking-tight">CLICK TO Z MENU</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-gray-500 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4 font-sans text-xs font-bold uppercase text-gray-800">
              <button onClick={() => navTo('home')} className="text-left hover:text-[#2fae4e] py-1">
                HOME
              </button>
              <button
                onClick={() => {
                  onSelectCategory('');
                  navTo('shop');
                }}
                className="text-left hover:text-[#2fae4e] py-1"
              >
                SHOP ALL PRODUCTS
              </button>
              <button onClick={() => navTo('about')} className="text-left hover:text-[#2fae4e] py-1">
                ABOUT SWOO
              </button>
              <button onClick={() => navTo('contact')} className="text-left hover:text-[#2fae4e] py-1">
                CONTACT
              </button>
              <button onClick={() => navTo('checkout')} className="text-left hover:text-[#2fae4e] py-1">
                CHECKOUT
              </button>

              <hr className="border-gray-100 my-2" />

              <span className="text-[10px] text-gray-400 tracking-wider">{t('SHOP CATEGORIES')}</span>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => selectCat(cat.name)}
                  className="text-left hover:text-[#2fae4e] py-1 pl-2 border-l-2 border-transparent hover:border-[#2fae4e] capitalize text-gray-600 text-xs"
                >
                  {t(cat.name)}
                </button>
              ))}

              <hr className="border-gray-100 my-2" />

              {currentUser ? (
                <div className="flex flex-col gap-3">
                  <span className="text-xs text-gray-500 font-medium">Active: {currentUser.email}</span>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navTo('dashboard');
                    }}
                    className="text-left bg-green-50 text-[#2fae4e] px-3 py-2 rounded-lg font-bold border border-green-200"
                  >
                    📊 DASHBOARD
                  </button>
                  <button onClick={onLogout} className="text-left text-red-600 hover:underline pl-3 py-1">
                    LOGOUT
                  </button>
                </div>
              ) : (
                <div className="flex gap-4">
                  <button onClick={() => navTo('login')} className="bg-[#2fae4e] text-white px-4 py-2 rounded-lg text-xs font-bold flex-1 text-center">
                    LOG IN
                  </button>
                  <button onClick={() => navTo('register')} className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-xs font-bold flex-1 text-center">
                    REGISTER
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </header>
  );
}
