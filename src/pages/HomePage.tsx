import React, { useState, useEffect } from 'react';
import {
  Laptop,
  Gamepad2,
  Headphones,
  Smartphone,
  Tablet,
  Tv,
  Wifi,
  Camera,
  Volume2,
  Printer,
  HardDrive,
  Cpu,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Star,
  Sparkles,
  Percent,
  TrendingUp,
  Award,
  Phone,
  Check,
  Heart,
  Watch
} from 'lucide-react';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import CountdownTimer from '../components/CountdownTimer';
import { useTranslation } from '../context/LanguageContext';

const renderCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Laptop': return <Laptop className="w-6 h-6 text-[#2fae4e]" />;
    case 'Gamepad2': return <Gamepad2 className="w-6 h-6 text-[#2fae4e]" />;
    case 'Headphones': return <Headphones className="w-6 h-6 text-[#2fae4e]" />;
    case 'Smartphone': return <Smartphone className="w-6 h-6 text-[#2fae4e]" />;
    case 'Tablet': return <Tablet className="w-6 h-6 text-[#2fae4e]" />;
    case 'Tv': return <Tv className="w-6 h-6 text-[#2fae4e]" />;
    case 'Wifi': return <Wifi className="w-6 h-6 text-[#2fae4e]" />;
    case 'Camera': return <Camera className="w-6 h-6 text-[#2fae4e]" />;
    case 'Volume2': return <Volume2 className="w-6 h-6 text-[#2fae4e]" />;
    case 'Printer': return <Printer className="w-6 h-6 text-[#2fae4e]" />;
    case 'HardDrive': return <HardDrive className="w-6 h-6 text-[#2fae4e]" />;
    case 'Cpu': return <Cpu className="w-6 h-6 text-[#2fae4e]" />;
    case 'Watch': return <Watch className="w-6 h-6 text-[#2fae4e]" />;
    case 'Heart': return <Heart className="w-6 h-6 text-[#2fae4e]" />;
    default: return <Sparkles className="w-6 h-6 text-[#2fae4e]" />;
  }
};

const HERO_SLIDES = [
  {
    id: 'prod_macbook_pro',
    tag: 'NEW ARRIVAL',
    title: 'MacBook Pro M3 Max',
    description: 'Unleash extreme workflow speeds with the new Apple Silicon M3 Max. Liquid Retina XDR display.',
    buttonText: 'BUY NOW',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    bgColor: 'bg-[#f4f4f5]'
  },
  {
    id: 'prod_iphone_15',
    tag: 'EXCLUSIVE OFFER',
    title: 'iPhone 15 Pro Titanium',
    description: 'Aerospace-grade titanium design. Powered by the groundbreaking A17 Pro chip.',
    buttonText: 'DISCOVER',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80',
    bgColor: 'bg-[#f0fdfa]'
  },
  {
    id: 'prod_sony_wh1000',
    tag: 'PREMIUM SOUND',
    title: 'Sony WH-1000XM5 ANC',
    description: 'Industry-leading noise cancellation. Exceptional sound quality and clear hands-free calls.',
    buttonText: 'GET POWERED',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    bgColor: 'bg-[#fafaf9]'
  }
];

interface HomePageProps {
  onNavigate: (page: string) => void;
  onSelectProduct: (id: string) => void;
  onAddToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: Product[];
  onSelectCategory: (category: string) => void;
  products?: Product[];
}

export default function HomePage({
  onNavigate,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlist,
  onSelectCategory,
  products
}: HomePageProps) {
  const { t } = useTranslation();
  const [activeHeroIdx, setActiveHeroIdx] = useState(0); // Set slide 1/3 active by default
  const [bestSellerTab, setBestSellerTab] = useState<'new' | 'popular'>('new');
  const [smsPhone, setSmsPhone] = useState('');
  const [smsSent, setSmsSent] = useState(false);

  const [categories, setCategories] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [categoryBanner3Col, setCategoryBanner3Col] = useState<any[]>([]);
  const [popularCategoryRow, setPopularCategoryRow] = useState<any[]>([]);
  const [heroBanners, setHeroBanners] = useState<any[]>([]);
  const [heroOffers, setHeroOffers] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/categories`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) setCategories(data);
      })
      .catch((err) => console.error("Error fetching categories in Home:", err));

    fetch(`${import.meta.env.VITE_API_URL}/api/brands`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) setBrands(data);
      })
      .catch((err) => console.error("Error fetching brands in Home:", err));

    fetch(`${import.meta.env.VITE_API_URL}/api/category-banners`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) setCategoryBanner3Col(data);
      })
      .catch((err) =>
        console.error("Error fetching banners in Home:", err),
      );

    fetch(`${import.meta.env.VITE_API_URL}/api/popular-categories`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) setPopularCategoryRow(data);
      })
      .catch((err) =>
        console.error("Error fetching popular categories in Home:", err),
      );

    fetch(`${import.meta.env.VITE_API_URL}/api/hero-banners`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) setHeroBanners(data);
      })
      .catch((err) =>
        console.error("Error fetching hero banners in Home:", err),
      );

    fetch(`${import.meta.env.VITE_API_URL}/api/hero-offers`)
      .then((res) => res.json())
      .then(data => { if (data && data.length > 0) setHeroOffers(data); })
      .catch(err => console.error('Error fetching hero offers in Home:', err));

    fetch(`${import.meta.env.VITE_API_URL}/api/blogs`)
      .then((res) => res.json())
      .then(data => { if (data && data.length > 0) setBlogs(data); })
      .catch(err => console.error('Error fetching blogs in Home:', err));
  }, []);

  const activeProducts = products || [];
  const slidesToRender = heroBanners.length > 0 ? heroBanners : HERO_SLIDES;

  const dealProducts = activeProducts.filter((p) => p.originalPrice && p.originalPrice > p.price);
  const [activeDealIdx, setActiveDealIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroIdx((prev) => (prev + 1) % slidesToRender.length);
    }, 6000); // Auto-slide every 6 seconds
    return () => clearInterval(timer);
  }, [slidesToRender.length]);

  useEffect(() => {
    if (dealProducts.length === 0) return;
    const timer = setInterval(() => {
      setActiveDealIdx((prev) => (prev + 1) % dealProducts.length);
    }, 7000); // Auto-slide deals every 7 seconds
    return () => clearInterval(timer);
  }, [dealProducts.length]);

  const bestSellers = activeProducts.filter((p) => {
    if (bestSellerTab === 'new') return p.isNew || p.price > 400;
    return p.isSale || p.reviewsCount > 100;
  }).slice(0, 5);

  // Dynamically group based on categories present in database
  const uniqueProductCategories = Array.from(new Set(activeProducts.map(p => p.category))).filter(Boolean);
  const firstCategory = uniqueProductCategories[0] || 'Smartphones';
  const secondCategory = uniqueProductCategories[1] || 'Laptops';

  const gadgetProducts = activeProducts.filter((p) => p.category === firstCategory).slice(0, 5);
  const lifestyleProducts = activeProducts.filter((p) => p.category === secondCategory).slice(0, 5);
  const recentlyViewed = activeProducts.slice(2, 6);

  const handleSendLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (smsPhone.trim()) {
      setSmsSent(true);
      setSmsPhone('');
      setTimeout(() => setSmsSent(false), 3000);
    }
  };

  const selectCat = (catName: string) => {
    onSelectCategory(catName);
    onNavigate('shop');
  };

  const getCatIcon = (iconName: string) => {
    switch (iconName) {
      case 'Laptop': return <Laptop className="w-4 h-4" />;
      case 'Gamepad2': return <Gamepad2 className="w-4 h-4" />;
      case 'Headphones': return <Headphones className="w-4 h-4" />;
      case 'Smartphone': return <Smartphone className="w-4 h-4" />;
      case 'Tablet': return <Tablet className="w-4 h-4" />;
      case 'Tv': return <Tv className="w-4 h-4" />;
      case 'Wifi': return <Wifi className="w-4 h-4" />;
      case 'Camera': return <Camera className="w-4 h-4" />;
      case 'Volume2': return <Volume2 className="w-4 h-4" />;
      case 'Printer': return <Printer className="w-4 h-4" />;
      case 'HardDrive': return <HardDrive className="w-4 h-4" />;
      default: return <Cpu className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-full bg-[#f7f7f7] pb-12 font-sans animate-fade-in">
      
      {/* 3.1 Hero Section */}
      <section className="max-w-7xl mx-auto px-4 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar Category Links */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-xl py-3 shadow-sm flex flex-col hidden lg:flex">
          {categories.map((cat, idx) => (
            <button
              key={cat.id}
              onClick={() => selectCat(cat.name)}
              className="flex items-center justify-between px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:text-[#2fae4e] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="text-gray-400 group-hover:text-[#2fae4e]">{getCatIcon(cat.icon)}</span>
                <span>{cat.name}</span>
              </div>
              <div className="flex items-center gap-1">
                {idx === 0 && (
                  <span className="bg-red-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase">
                    SALE 40% OFF
                  </span>
                )}
                <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
              </div>
            </button>
          ))}
        </div>

        {/* Center Carousel */}
        <div className="lg:col-span-6 bg-white rounded-2xl flex flex-col justify-between relative overflow-hidden min-h-[380px] group shadow-sm border border-gray-100">
          {slidesToRender.map((slide, sIdx) => {
            const isActive = sIdx === activeHeroIdx;
            const isImageOnly = !slide.title;

            return (
              <div
                key={slide._id || slide.id || sIdx}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                  isActive ? 'opacity-100 z-10 scale-100 pointer-events-auto' : 'opacity-0 z-0 scale-95 pointer-events-none'
                }`}
              >
                {isImageOnly ? (
                  /* Full-bleed clickable database designed image banner */
                  <div 
                    className="w-full h-full cursor-pointer relative overflow-hidden"
                    onClick={() => onNavigate('shop')}
                  >
                    <img
                      src={slide.image}
                      alt="EcoBazar Special Offer"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  /* Standard fallback HTML layout overlay */
                  <div className={`w-full h-full p-6 md:p-8 flex flex-col justify-between ${slide.bgColor || 'bg-[#fafaf9]'}`}>
                    <div className="absolute right-0 bottom-0 top-0 w-1/2 flex items-center justify-center p-4 md:p-6 pointer-events-none transition-transform duration-750 group-hover:scale-105">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        referrerPolicy="no-referrer"
                        className="max-w-full max-h-[85%] object-contain rounded-xl shadow-lg border-2 border-white/40 bg-white/20 backdrop-blur-xs"
                      />
                    </div>

                    <div className="relative z-10 max-w-[50%] md:max-w-[55%] text-left my-auto">
                      <span className="bg-[#2fae4e] text-white text-[9px] font-extrabold px-3 py-1.5 rounded-md uppercase tracking-wider shadow-sm">
                        {slide.tag}
                      </span>
                      <h1 className="heading-display text-2xl md:text-3.5xl font-extrabold text-[#1a1a1a] mt-4 leading-tight">
                        {slide.title}
                      </h1>
                      <p className="text-xs text-gray-600 font-semibold mt-3 leading-relaxed">
                        {slide.description}
                      </p>
                      <button
                        onClick={() => onSelectProduct(slide.id)}
                        className="mt-6 bg-[#2fae4e] hover:bg-[#228b3c] text-white font-bold text-xs uppercase px-6 py-3 rounded-lg shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
                      >
                        {slide.buttonText}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Left / Right Navigation Arrows */}
          <button
            onClick={() => setActiveHeroIdx((prev) => (prev - 1 + slidesToRender.length) % slidesToRender.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-gray-900 p-2.5 rounded-full shadow-md hover:scale-110 transition-all opacity-0 group-hover:opacity-100 cursor-pointer hidden sm:block"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActiveHeroIdx((prev) => (prev + 1) % slidesToRender.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-gray-900 p-2.5 rounded-full shadow-md hover:scale-110 transition-all opacity-0 group-hover:opacity-100 cursor-pointer hidden sm:block"
          >
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Carousel footer stats */}
          <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between pt-4 border-t border-gray-900/10">
            <div className="flex gap-2">
              {slidesToRender.map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${
                    activeHeroIdx === dotIdx ? 'bg-[#2fae4e] w-6' : 'bg-gray-400/40 w-1.5'
                  }`}
                  onClick={() => setActiveHeroIdx(dotIdx)}
                />
              ))}
            </div>
            <span className="text-xs font-mono font-bold text-gray-600">
              {activeHeroIdx + 1} / {slidesToRender.length}
            </span>
          </div>
        </div>

        {/* Right Promo Cards Column */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          {heroOffers.length >= 2 ? (
            heroOffers.slice(0, 2).map((offer, idx) => (
              <div
                key={offer._id || idx}
                onClick={() => onNavigate('shop')}
                className="flex-1 rounded-2xl overflow-hidden relative group cursor-pointer shadow-md min-h-[180px]"
              >
                <img
                  src={offer.image}
                  alt={`Promo Offer ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))
          ) : (
            <>
              {/* Fallback Promo Cards (Electronics) */}
              <div
                onClick={() => selectCat('Smartwatches')}
                className="flex-1 bg-zinc-950 text-white rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden group cursor-pointer shadow-md min-h-[180px]"
              >
                <div className="absolute right-0 bottom-0 w-2/5 h-4/5 pointer-events-none opacity-80 group-hover:scale-105 transition-transform">
                  <img
                    src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&auto=format&fit=crop&q=80"
                    alt="Smartwatch"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="relative z-10 text-left">
                  <span className="text-amber-300 text-[9px] font-extrabold uppercase">SMARTWATCHES</span>
                  <h3 className="font-bold text-sm text-white mt-1.5 leading-snug">
                    Active Pro <br />Smart Watch
                  </h3>
                </div>
                <div className="relative z-10 text-left">
                  <span className="text-[10px] font-bold text-[#2fae4e] group-hover:underline flex items-center gap-1">
                    SHOP NOW <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              <div
                onClick={() => selectCat('Headphones')}
                className="flex-1 bg-[#1a1a1a] text-white rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden group cursor-pointer shadow-md min-h-[180px]"
              >
                <div className="absolute right-0 bottom-0 w-2/5 h-4/5 pointer-events-none opacity-80 group-hover:scale-105 transition-transform">
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=80"
                    alt="Headphones"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="relative z-10 text-left">
                  <span className="text-red-500 text-[9px] font-extrabold uppercase">FLASH SALE 20%</span>
                  <h3 className="font-bold text-sm text-white mt-1.5 leading-snug">
                    SUPER BASS <br />WIRELESS HEADPHONES
                  </h3>
                </div>
                <div className="relative z-10 text-left">
                  <span className="text-[10px] font-bold text-white group-hover:underline flex items-center gap-1">
                    DISCOVER <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 3.1 Promo Tiles Below Hero */}
      <section className="max-w-7xl mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Tile 1 */}
        <div
          onClick={() => selectCat('Headphones')}
          className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between gap-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer text-left"
        >
          <div className="min-w-0">
            <h4 className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">PREMIUM SOUND</h4>
            <h3 className="text-xs font-bold text-gray-900 mt-0.5 truncate">Smart Noise Cancelling</h3>
            <span className="text-xs text-[#2fae4e] font-semibold block mt-1.5">FROM $150</span>
          </div>
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&auto=format&fit=crop&q=80"
            alt="Noise Cancelling Headphones"
            referrerPolicy="no-referrer"
            className="w-12 h-12 object-contain bg-gray-50 p-1 border border-gray-100 rounded"
          />
        </div>

        {/* Tile 2 */}
        <div
          onClick={() => selectCat('Smartwatches')}
          className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between gap-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer text-left"
        >
          <div className="min-w-0">
            <h4 className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">COMPACT & SLEEK</h4>
            <h3 className="text-xs font-bold text-gray-900 mt-0.5 truncate">Next Gen Smartwatch</h3>
            <span className="text-[10px] text-gray-400 font-medium block mt-1">LTE + GPS Enabled</span>
          </div>
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80"
            alt="Smartwatch"
            referrerPolicy="no-referrer"
            className="w-12 h-12 object-contain bg-gray-50 p-1 border border-gray-100 rounded"
          />
        </div>

        {/* Tile 3 */}
        <div
          onClick={() => selectCat('Accessories')}
          className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between gap-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer text-left"
        >
          <div className="min-w-0">
            <h4 className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">TECH UTILITIES</h4>
            <h3 className="text-xs font-bold text-gray-900 mt-0.5 truncate">USB-C Charging Hubs</h3>
            <span className="text-[10px] text-[#2fae4e] font-semibold block mt-1.5 hover:underline font-extrabold uppercase">SHOP ALL ACCESSORIES →</span>
          </div>
          <img
            src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=120&auto=format&fit=crop&q=80"
            alt="Tech Accessories"
            referrerPolicy="no-referrer"
            className="w-12 h-12 object-contain bg-gray-50 p-1 border border-gray-100 rounded"
          />
        </div>
      </section>

      {/* 3.2 Featured Brands */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-6">
          <h2 className="heading-display text-xs font-black uppercase tracking-widest text-[#1a1a1a] flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-[#2fae4e]" />
            FEATURED BRANDS
          </h2>
          <button onClick={() => selectCat('')} className="text-xs font-bold text-gray-400 hover:text-[#2fae4e] uppercase cursor-pointer">
            View All
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="grid grid-cols-5 md:grid-cols-10 gap-4 text-center justify-items-center">
            {brands.map((brand) => (
              <div
                key={brand.name}
                onClick={() => {
                  onSelectCategory('');
                  onNavigate('shop');
                }}
                className="flex flex-col items-center justify-center p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden border border-gray-100 group-hover:bg-white transition-colors">
                  {brand.logo && brand.logo.startsWith('http') ? (
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 object-contain filter grayscale group-hover:grayscale-0 transition-all"
                    />
                  ) : (
                    <span className="text-2xl">{brand.logo || '✨'}</span>
                  )}
                </div>
                <span className="text-[10px] font-bold text-gray-400 group-hover:text-gray-700 mt-2 uppercase">{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.3 Top Categories */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-6">
          <h2 className="heading-display text-xs font-black uppercase tracking-widest text-[#1a1a1a] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#2fae4e]" />
            TOP CATEGORIES
          </h2>
          <button onClick={() => selectCat('')} className="text-xs font-bold text-gray-400 hover:text-[#2fae4e] uppercase cursor-pointer">
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.slice(0, 4).map((cat) => {
            const count = activeProducts.filter(p => p.category === cat.name).length;
            return (
              <div
                key={cat.id || cat.name}
                onClick={() => selectCat(cat.name)}
                className="bg-white border border-gray-200 rounded-xl p-5 text-center flex flex-col items-center justify-center hover:shadow-md transition-shadow cursor-pointer group"
              >
                <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {renderCategoryIcon(cat.icon)}
                </div>
                <h3 className="font-bold text-xs text-gray-900 mt-3 uppercase tracking-wider">{cat.name}</h3>
                <span className="text-[10px] text-gray-400 font-semibold mt-1">{count} Products</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3.4 Deals of the Day */}
      <section className="max-w-7xl mx-auto px-4 mt-12 animate-fade-in">
        {(() => {
          const currentDeal = dealProducts[activeDealIdx] || activeProducts[0];
          if (!currentDeal) return null;
          const dealSavings = currentDeal.originalPrice ? currentDeal.originalPrice - currentDeal.price : 0;
          const dealSold = currentDeal.sold || 25;
          const dealStock = currentDeal.stock || 45;
          const dealTotal = dealSold + dealStock;
          const dealPercent = dealTotal > 0 ? Math.round((dealSold / dealTotal) * 100) : 35;

          return (
            <div className="bg-[#2fae4e] rounded-2xl p-6 md:p-8 text-white shadow-lg relative overflow-hidden">
              {/* Header Row */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/20 pb-4 mb-6">
                <h2 className="heading-display text-lg font-black tracking-widest uppercase flex items-center gap-2">
                  <Percent className="w-5 h-5 text-amber-300 animate-pulse" />
                  {t('dealsOfTheDay')}
                </h2>
                {/* Arrows and Slide counter */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold bg-black/20 px-2 py-1 rounded">
                    {activeDealIdx + 1} / {dealProducts.length}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveDealIdx((prev) => (prev - 1 + dealProducts.length) % dealProducts.length)}
                      className="bg-black/15 hover:bg-black/30 p-2 rounded-lg cursor-pointer transition-colors active:scale-95"
                      title="Previous Deal"
                    >
                      <ArrowLeft className="w-4 h-4 text-white" />
                    </button>
                    <button
                      onClick={() => setActiveDealIdx((prev) => (prev + 1) % dealProducts.length)}
                      className="bg-black/15 hover:bg-black/30 p-2 rounded-lg cursor-pointer transition-colors active:scale-95"
                      title="Next Deal"
                    >
                      <ArrowRight className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Left side Deal details with animation key */}
                <div 
                  key={currentDeal.id}
                  className="lg:col-span-8 bg-white text-gray-900 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-md text-left transition-all duration-300"
                >
                  {/* Product Thumbnail with SAVE Badge */}
                  <div className="relative bg-gray-50 rounded-xl p-4 w-full md:w-1/3 flex items-center justify-center min-h-[180px]">
                    {dealSavings > 0 && (
                      <span className="absolute top-2 left-2 bg-red-600 text-white text-[9px] font-bold uppercase px-2.5 py-1 rounded shadow-md animate-bounce">
                        SAVE ${dealSavings.toFixed(2)}
                      </span>
                    )}
                    <img
                      src={currentDeal.image}
                      alt={currentDeal.name}
                      referrerPolicy="no-referrer"
                      className="max-h-40 object-contain hover:scale-105 transition-transform duration-300 cursor-pointer"
                      onClick={() => onSelectProduct(currentDeal.id)}
                    />
                  </div>

                  {/* Deal Specs & Price */}
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5 mb-2">
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3.5 h-3.5 ${
                              i < Math.floor(currentDeal.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
                            }`} 
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-gray-400 font-bold">({currentDeal.reviewsCount} Reviews)</span>
                    </div>

                    <h3
                      onClick={() => onSelectProduct(currentDeal.id)}
                      className="font-bold text-sm md:text-base text-gray-900 leading-snug hover:text-[#2fae4e] transition-colors cursor-pointer"
                    >
                      {currentDeal.name}
                    </h3>

                    {currentDeal.specs && currentDeal.specs.length > 0 && (
                      <ul className="text-[11px] text-gray-500 flex flex-col gap-1 mt-3 pl-4 list-disc font-medium">
                        {currentDeal.specs.map((spec, sIdx) => (
                          <li key={sIdx}>{spec}</li>
                        ))}
                      </ul>
                    )}

                    <div className="flex items-baseline gap-2 mt-4">
                      <span className="text-xl font-black text-red-600">${currentDeal.price.toFixed(2)}</span>
                      {currentDeal.originalPrice && (
                        <span className="text-xs text-gray-400 line-through">${currentDeal.originalPrice.toFixed(2)}</span>
                      )}
                    </div>

                    <div className="flex gap-2 mt-3">
                      <span className="bg-green-50 text-[#2fae4e] border border-green-100 text-[9px] font-bold px-2 py-0.5 rounded">
                        FREE SHIPPING
                      </span>
                      <span className="bg-gray-100 text-gray-600 text-[9px] font-bold px-2 py-0.5 rounded">
                        FREE GIFT
                      </span>
                    </div>

                    {/* Live Countdown boxes */}
                    <div className="mt-5 border-t border-gray-100 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <CountdownTimer initialHours={24 + (activeDealIdx * 12)} />

                      {/* Stock progress bar */}
                      <div className="flex flex-col gap-1 sm:min-w-[150px]">
                        <div className="flex justify-between text-[10px] text-gray-500 font-bold">
                          <span>Sold: {dealSold}</span>
                          <span>Stock: {dealStock}</span>
                        </div>
                        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-[#2fae4e] h-full rounded-full transition-all duration-500" style={{ width: `${dealPercent}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Stacked graphics */}
                <div className="lg:col-span-4 flex flex-col gap-4">
                  <div className="bg-black/15 hover:bg-black/25 transition-all p-5 rounded-xl text-left border border-white/10 flex flex-col justify-between min-h-[110px] cursor-pointer" onClick={() => selectCat('PC Gaming')}>
                    <div>
                      <span className="text-amber-300 text-[8px] font-extrabold uppercase tracking-widest">PRO CONSOLE</span>
                      <h4 className="font-bold text-xs text-white uppercase mt-1 leading-snug">Gaming Controllers 50% Off</h4>
                    </div>
                    <span className="text-[10px] font-bold text-white hover:underline mt-2">SHOP DEALS →</span>
                  </div>

                  <div className="bg-black/15 hover:bg-black/25 transition-all p-5 rounded-xl text-left border border-white/10 flex flex-col justify-between min-h-[110px] cursor-pointer" onClick={() => selectCat('Tablets')}>
                    <div>
                      <span className="text-amber-300 text-[8px] font-extrabold uppercase tracking-widest">WORK & PLAY</span>
                      <h4 className="font-bold text-xs text-white uppercase mt-1 leading-snug">Elite Tablets & iPads Promo</h4>
                    </div>
                    <span className="text-[10px] font-bold text-white hover:underline mt-2">DISCOVER NOW →</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      {/* 3.5 Membership Banner */}
      <section className="max-w-7xl mx-auto px-4 mt-8">
        <div className="bg-emerald-800 text-white py-3 px-6 rounded-xl text-center text-xs font-semibold tracking-wide flex flex-col sm:flex-row items-center justify-center gap-2 shadow-sm">
          <span>⭐ Member gets <strong>FREE SHIPPING*</strong> with no order minimum! *Restrictions apply</span>
          <button onClick={() => onNavigate('register')} className="underline hover:text-amber-200 cursor-pointer">
            Try free 30-days trial!
          </button>
        </div>
      </section>

      {/* 3.6 Best Seller Grid */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 pb-3 mb-6 gap-3">
          <div className="flex items-center gap-3">
            <h2 className="heading-display text-xs font-black uppercase tracking-widest text-[#1a1a1a] flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#2fae4e]" />
              BEST SELLER
            </h2>
            <div className="flex gap-1">
              <button
                onClick={() => setBestSellerTab('new')}
                className={`text-[10px] font-bold uppercase px-3 py-1 rounded ${
                  bestSellerTab === 'new' ? 'bg-black text-white' : 'text-gray-400 hover:text-gray-900'
                }`}
              >
                NEW IN
              </button>
              <button
                onClick={() => setBestSellerTab('popular')}
                className={`text-[10px] font-bold uppercase px-3 py-1 rounded ${
                  bestSellerTab === 'popular' ? 'bg-black text-white' : 'text-gray-400 hover:text-gray-900'
                }`}
              >
                POPULAR
              </button>
            </div>
          </div>
          <button onClick={() => selectCat('')} className="text-xs font-bold text-gray-400 hover:text-[#2fae4e] uppercase cursor-pointer">
            View All
          </button>
        </div>

        {/* 5-Column Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={onSelectProduct}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlist.some((w) => w.id === product.id)}
            />
          ))}
        </div>
      </section>

      {/* 3.7 Brand New For You */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-6">
          <h2 className="heading-display text-xs font-black uppercase tracking-widest text-[#1a1a1a] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#2fae4e]" />
            BRAND NEW FOR YOU
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          {(() => {
            const brandNewProducts = activeProducts.slice(0, 4);
            const CARD_STYLES = [
              { bg: 'bg-rose-500', badgeBg: 'bg-black/20 text-white', badgeText: 'NEW ARRIVAL', btnHoverText: 'hover:text-rose-500' },
              { bg: 'bg-emerald-600', badgeBg: 'bg-amber-400 text-black', badgeText: 'EXCLUSIVE', btnHoverText: 'hover:text-emerald-600' },
              { bg: 'bg-blue-600', badgeBg: 'bg-black/20 text-white', badgeText: 'HOT SELL', btnHoverText: 'hover:text-blue-500' },
              { bg: 'bg-zinc-900', badgeBg: 'bg-[#2fae4e] text-white', badgeText: 'LUXURY GRADE', btnHoverText: 'hover:text-zinc-900' }
            ];

            if (brandNewProducts.length === 0) {
              return <p className="text-gray-500 text-xs italic col-span-4 text-center">No products found in database</p>;
            }

            return brandNewProducts.map((product, index) => {
              const style = CARD_STYLES[index % CARD_STYLES.length];
              return (
                <div
                  key={product.id || index}
                  className={`${style.bg} text-white rounded-2xl p-6 flex flex-col justify-between min-h-[220px] relative overflow-hidden shadow-sm group cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all`}
                  onClick={() => onSelectProduct(product.id)}
                >
                  <div className="absolute right-0 bottom-0 w-1/2 h-3/5 pointer-events-none group-hover:scale-105 transition-transform flex items-end justify-end p-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-full object-contain rounded-lg"
                    />
                  </div>
                  <div className="relative z-10 max-w-[55%]">
                    <span className={`${style.badgeBg} text-[9px] font-extrabold px-2 py-0.5 rounded uppercase`}>
                      {style.badgeText}
                    </span>
                    <h3 className="font-extrabold text-sm leading-tight mt-3 line-clamp-2" title={product.name}>
                      {product.name}
                    </h3>
                    <p className="text-[11px] opacity-90 mt-1 truncate">
                      {product.category}
                    </p>
                  </div>
                  <button className={`mt-4 border border-white hover:bg-white ${style.btnHoverText} text-white text-[10px] font-bold px-3 py-1.5 rounded-lg w-max z-10 uppercase transition-colors`}>
                    SHOP NOW
                  </button>
                </div>
              );
            });
          })()}
        </div>
      </section>

      {/* 3.8 Top Cellphones & Tablets */}
      <section className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        {/* Left Side Banner */}
        <div className="lg:col-span-3 bg-emerald-950 text-white rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden shadow-md min-h-[300px]">
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-900/60 to-transparent" />
          <div className="absolute bottom-0 right-0 w-4/5 h-[150px] flex items-end justify-end pointer-events-none p-2">
            <img src={gadgetProducts[0]?.image || "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300"} alt="Banner" referrerPolicy="no-referrer" className="max-h-full max-w-full object-contain object-bottom rounded" />
          </div>

          <div className="relative z-10">
            <span className="text-amber-400 text-[9px] font-extrabold uppercase tracking-widest">PREMIUM CHOICE</span>
            <h3 className="font-black text-lg text-white mt-1.5 leading-tight">
              Best Premium <br />{firstCategory}
            </h3>
            <p className="text-[10px] text-emerald-100 mt-1">Experience portability, comfort, and premium performance.</p>
          </div>

          <button onClick={() => selectCat(firstCategory)} className="relative z-10 bg-amber-400 hover:bg-amber-500 text-slate-900 text-[10px] font-bold uppercase py-2.5 px-4 rounded-lg w-max shadow transition-colors cursor-pointer">
            {t('discoverNow')}
          </button>
        </div>

        {/* Right Side 3x2 Grid and 5-Column Products Below */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 pb-3 gap-3">
            <h2 className="heading-display text-xs font-black uppercase tracking-widest text-gray-900">
              {firstCategory.toUpperCase()} COLLECTION
            </h2>
            <button onClick={() => selectCat(firstCategory)} className="text-xs font-bold text-[#2fae4e] hover:underline uppercase cursor-pointer">
              {t('VIEW ALL PRODUCTS')}
            </button>
          </div>

          {/* Mini-grid of categories */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {uniqueProductCategories.slice(0, 6).map((catName) => {
              const count = activeProducts.filter(p => p.category === catName).length;
              return (
                <div
                  key={catName}
                  onClick={() => selectCat(catName)}
                  className="bg-white border border-gray-100 rounded-xl p-3 text-center cursor-pointer hover:border-gray-300 shadow-sm"
                >
                  <h4 className="text-[11px] font-bold text-gray-800 uppercase tracking-tight truncate">{catName}</h4>
                  <span className="text-[9px] text-gray-400 font-semibold">{count} items</span>
                </div>
              );
            })}
          </div>

          {/* 5-Column Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {gadgetProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onProductClick={onSelectProduct}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlist.some((w) => w.id === p.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3.9 Best Laptops & Computers */}
      <section className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        {/* Left Side Banner */}
        <div className="lg:col-span-3 bg-zinc-950 text-white rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden shadow-md min-h-[300px]">
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/60 to-transparent" />
          <div className="absolute bottom-0 right-0 w-4/5 h-[150px] flex items-end justify-end pointer-events-none p-2">
            <img src={lifestyleProducts[0]?.image || "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300"} alt="Banner" referrerPolicy="no-referrer" className="max-h-full max-w-full object-contain object-bottom rounded" />
          </div>

          <div className="relative z-10">
            <span className="text-amber-400 text-[9px] font-extrabold uppercase tracking-widest">BEST SELLERS</span>
            <h3 className="font-black text-lg text-white mt-1.5 leading-tight">
              Exclusive <br />{secondCategory}
            </h3>
            <p className="text-[10px] text-zinc-100 mt-1">Boost your productivity with premium processors & crisp displays.</p>
          </div>

          <button onClick={() => selectCat(secondCategory)} className="relative z-10 bg-white hover:bg-zinc-100 text-zinc-950 text-[10px] font-bold uppercase py-2.5 px-4 rounded-lg w-max shadow transition-colors cursor-pointer">
            {t('discoverNow')}
          </button>
        </div>

        {/* Right Side Laptop Grid */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 pb-3 gap-3">
            <h2 className="heading-display text-xs font-black uppercase tracking-widest text-gray-900">
              {secondCategory.toUpperCase()} COLLECTION
            </h2>
            <button onClick={() => selectCat(secondCategory)} className="text-xs font-bold text-[#2fae4e] hover:underline uppercase cursor-pointer">
              {t('VIEW ALL PRODUCTS')}
            </button>
          </div>

          {/* Mini-grid of laptop categories */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {uniqueProductCategories.slice(0, 6).map((catName) => {
              const count = activeProducts.filter(p => p.category === catName).length;
              return (
                <div
                  key={catName}
                  onClick={() => selectCat(catName)}
                  className="bg-white border border-gray-100 rounded-xl p-3 text-center cursor-pointer hover:border-gray-300 shadow-sm"
                >
                  <h4 className="text-[11px] font-bold text-gray-800 uppercase tracking-tight truncate">{catName}</h4>
                  <span className="text-[9px] text-gray-400 font-semibold">{count} items</span>
                </div>
              );
            })}
          </div>

          {/* 5-Column Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {lifestyleProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onProductClick={onSelectProduct}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlist.some((w) => w.id === p.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3.10 Three-Column Category Banners */}
      <section className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        {categoryBanner3Col.map((col, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            {/* Banner block inside card */}
            <div className="relative bg-zinc-900 text-white rounded-xl p-5 min-h-[120px] overflow-hidden flex flex-col justify-between mb-4 group cursor-pointer" onClick={() => selectCat('')}>
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10" />
              <img
                src={col.banner || col.image}
                alt={col.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform"
              />
              <div className="relative z-20">
                <span className="text-[9px] font-black tracking-widest text-[#2fae4e] uppercase">DEPARTMENT</span>
                <h3 className="font-extrabold text-sm uppercase mt-1 leading-none text-white">{t(col.title)}</h3>
              </div>
              <span className="relative z-20 text-[10px] font-bold uppercase text-[#2fae4e] hover:underline">
                Explore More →
              </span>
            </div>

            {/* Subcategories 2-row grid inside card */}
            <div className="grid grid-cols-2 gap-3">
              {(col.subcategories || []).map((sub: any, sidx: number) => (
                <div
                  key={sidx}
                  onClick={() => selectCat('')}
                  className="bg-gray-50 border border-gray-100 rounded-xl p-3 flex items-center justify-between hover:bg-gray-100 cursor-pointer transition-colors"
                >
                  <div className="min-w-0">
                    <h4 className="text-[11px] font-bold text-gray-800 uppercase tracking-tight truncate">{t(sub.name)}</h4>
                    <span className="text-[9px] text-gray-400 font-semibold">{sub.count} items</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* 3.11 Cashback + App Download Strip */}
      <section className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {/* Left Green striped cash back banner */}
        <div className="bg-[#2fae4e] text-white rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-md flex flex-col justify-between min-h-[200px] border-l-4 border-amber-300">
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,#fff_25%,transparent_25%,transparent_50%,#fff_50%,#fff_75%,transparent_75%,transparent)] bg-[size:40px_40px]" />
          <div>
            <span className="bg-black/20 text-white text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
              EXCLUSIVE SAVINGS
            </span>
            <h3 className="font-black text-2xl mt-4 leading-tight">
              10% Back — Earn 10% <br />Cash back on Swootech
            </h3>
            <p className="text-xs text-green-50 mt-1">Get automatically credited directly into your Swoo Wallet.</p>
          </div>
          <button onClick={() => onNavigate('register')} className="text-xs font-bold text-white uppercase hover:underline text-left mt-4 cursor-pointer">
            Learn More & Sign Up →
          </button>
        </div>

        {/* Right Dark app download banner */}
        <div className="bg-[#1a1a1a] text-white rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-md flex flex-col md:flex-row items-center justify-between gap-6 min-h-[200px]">
          <div className="flex-1 text-left">
            <span className="text-amber-400 text-[9px] font-extrabold uppercase tracking-widest">SWOO MOBILE SYSTEM</span>
            <h3 className="font-black text-lg mt-2 leading-tight">Download our app</h3>
            <p className="text-xs text-gray-400 mt-1">Send a download link directly to your cellphone smartphone device.</p>

            {/* Input Send Link */}
            <form onSubmit={handleSendLink} className="flex gap-2 mt-4 max-w-sm">
              <input
                type="tel"
                placeholder="Enter phone number"
                required
                value={smsPhone}
                onChange={(e) => setSmsPhone(e.target.value)}
                className="bg-zinc-800 text-white text-xs px-3 py-2 rounded-lg focus:outline-none border border-transparent focus:border-[#2fae4e] flex-1"
              />
              <button type="submit" className="bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer">
                SEND LINK
              </button>
            </form>

            {smsSent && (
              <span className="text-[10px] text-[#2fae4e] font-semibold mt-1.5 block flex items-center gap-1">
                <Check className="w-3 h-3 stroke-[3]" />
                Link sent! Check your SMS inbox.
              </span>
            )}
          </div>

          <div className="w-24 h-32 md:w-32 md:h-40 relative flex-shrink-0 hidden sm:block">
            <div className="w-full h-full bg-[#333333] rounded-t-xl border-t-4 border-x-4 border-zinc-700 relative overflow-hidden flex flex-col justify-between p-2 shadow-2xl">
              <div className="w-6 h-1 bg-zinc-600 rounded-full mx-auto" />
              {/* Fake screen smiley logo */}
              <div className="flex flex-col items-center justify-center flex-1">
                <div className="w-8 h-8 bg-[#2fae4e] rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 border-b-2 border-r-2 border-white rounded-full -mt-1 -ml-1" />
                </div>
                <span className="text-[8px] font-bold text-gray-400 mt-1">SwooApp v4</span>
              </div>
              <div className="w-4 h-4 rounded-full bg-zinc-600 mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* 3.12 Recently Viewed */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-6">
          <h2 className="heading-display text-xs font-black uppercase tracking-widest text-[#1a1a1a] flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-[#2fae4e]" />
            YOUR RECENTLY VIEWED
          </h2>
          <button onClick={() => selectCat('')} className="text-xs font-bold text-gray-400 hover:text-[#2fae4e] uppercase cursor-pointer">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {recentlyViewed.map((product) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product.id)}
              className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer text-left"
            >
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-14 h-14 object-contain bg-gray-50 border border-gray-100 rounded p-1.5"
              />
              <div className="min-w-0">
                <span className="text-[10px] text-gray-400 font-bold uppercase">{product.category}</span>
                <h4 className="text-xs font-bold text-gray-900 truncate mt-0.5 leading-snug hover:text-[#2fae4e]">{product.name}</h4>
                <span className="text-xs font-bold text-red-600 block mt-1">${product.price.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
