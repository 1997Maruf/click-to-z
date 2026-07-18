import React, { useState, useMemo, useEffect } from 'react';
import {
  Star,
  Check,
  Heart,
  Plus,
  Share2,
  ChevronLeft,
  ChevronRight,
  Info,
  Clock,
  Phone,
  Truck,
  Eye,
  AlertTriangle,
  Send,
  Play,
  Video
} from 'lucide-react';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import CountdownTimer from '../components/CountdownTimer';
import { useTranslation } from '../context/LanguageContext';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (page: string) => void;
  onAddToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: Product[];
  onSelectProduct: (id: string) => void;
  products?: Product[];
}

interface UserReview {
  name: string;
  rating: number;
  date: string;
  comment: string;
}

export default function ProductDetailPage({
  productId,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlist,
  onSelectProduct,
  products
}: ProductDetailPageProps) {
  const activeProducts = products || [];

  const product = useMemo(() => {
    return activeProducts.find((p) => p.id === productId) || activeProducts[0];
  }, [productId, activeProducts]);

  const [activeImg, setActiveImg] = useState('');
  const { language } = useTranslation();
  const isBangla = language === 'bn' || language === 'Bng';

  const [viewMode, setViewMode] = useState<'image' | 'video'>('image');

  const imagesList = useMemo(() => {
    if (!product) return [];
    if (Array.isArray(product.images) && product.images.length > 0) {
      return product.images;
    }
    return [product.image];
  }, [product]);

  const videoUrl = useMemo(() => {
    if (!product) return 'https://assets.mixkit.co/videos/preview/mixkit-headphones-with-neon-details-on-a-dark-background-40748-large.mp4';
    const cat = (product.category || '').toLowerCase();
    if (cat.includes('phone') || cat.includes('tablet') || cat.includes('laptop')) {
      return 'https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-smartphone-with-a-vertical-screen-40715-large.mp4';
    }
    if (cat.includes('watch') || cat.includes('jewel') || cat.includes('ring') || cat.includes('neck')) {
      return 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-luxury-smartwatch-40742-large.mp4';
    }
    if (cat.includes('audio') || cat.includes('head') || cat.includes('sound') || cat.includes('speaker')) {
      return 'https://assets.mixkit.co/videos/preview/mixkit-headphones-with-neon-details-on-a-dark-background-40748-large.mp4';
    }
    return 'https://assets.mixkit.co/videos/preview/mixkit-keyboard-keys-lit-with-rgb-leds-close-up-40749-large.mp4';
  }, [product]);

  const handleNextImg = () => {
    if (viewMode === 'video') {
      setViewMode('image');
      setActiveImg(imagesList[0]);
    } else {
      const currentIndex = imagesList.indexOf(activeImg);
      if (currentIndex === -1 || currentIndex === imagesList.length - 1) {
        setViewMode('video');
      } else {
        setActiveImg(imagesList[currentIndex + 1]);
      }
    }
  };

  const handlePrevImg = () => {
    if (viewMode === 'video') {
      setViewMode('image');
      setActiveImg(imagesList[imagesList.length - 1]);
    } else {
      const currentIndex = imagesList.indexOf(activeImg);
      if (currentIndex === -1 || currentIndex === 0) {
        setViewMode('video');
      } else {
        setActiveImg(imagesList[currentIndex - 1]);
      }
    }
  };

  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({
    transformOrigin: 'center center',
    transform: 'scale(1)'
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2)'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: 'center center',
      transform: 'scale(1)'
    });
  };

  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string; priceModifier: number }>({ name: 'Default', hex: '#666', priceModifier: 0 });
  const [selectedSize, setSelectedSize] = useState('Standard');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'reviews' | 'additional'>('desc');

  useEffect(() => {
    if (product) {
      setActiveImg(product.images?.[0] || product.image);
      const rawColor = product.colors?.[0];
      const initialColor = rawColor ? {
        name: rawColor.name || rawColor.code || 'Default',
        hex: rawColor.hex || rawColor.code || '#666',
        priceModifier: typeof rawColor.priceModifier === 'number' ? rawColor.priceModifier : 0
      } : { name: 'Default', hex: '#666', priceModifier: 0 };
      setSelectedColor(initialColor);
      setSelectedSize(product.sizes?.[0] || 'Standard');
    }
  }, [product]);

  // Review states
  const [reviews, setReviews] = useState<UserReview[]>([
    { name: 'Marcus Sterling', rating: 5, date: '2026-06-28', comment: 'Extremely fast shipping! This device exceeded all expectations. Incredible battery life.' },
    { name: 'Sarah Jenkins', rating: 4, date: '2026-07-01', comment: 'Very high quality materials. Audio is deep, satisfying and crisp. Highly recommend.' },
    { name: 'Tariq Al-Fayed', rating: 5, date: '2026-07-04', comment: 'Premium tech look and feel. Absolutely perfect for my daily office coding workflow.' }
  ]);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [reviewPosted, setReviewPosted] = useState(false);

  // Frequently Bought Together Bundle states
  const bundleItems = useMemo(() => {
    if (!product) return [];
    return activeProducts.filter((p) => p.id !== product?.id).slice(0, 2);
  }, [product?.id, activeProducts]);
  const [bundleChecked, setBundleChecked] = useState<boolean[]>([true, true]);

  // Sync state when product changes
  useEffect(() => {
    if (product) {
      setActiveImg(product.images?.[0] || product.image);
      const rawColor = product.colors?.[0];
      const initialColor = rawColor ? {
        name: rawColor.name || rawColor.code || 'Default',
        hex: rawColor.hex || rawColor.code || '#666',
        priceModifier: typeof rawColor.priceModifier === 'number' ? rawColor.priceModifier : 0
      } : { name: 'Default', hex: '#666', priceModifier: 0 };
      setSelectedColor(initialColor);
      setSelectedSize(product.sizes?.[0] || 'Standard');
      setQuantity(1);
      setReviewPosted(false);
    }
  }, [product]);

  // Calculate prices based on selected option modifier
  const currentPrice = product ? product.price + (selectedColor?.priceModifier || 0) : 0;
  const totalPrice = currentPrice * quantity;

  // Bundle pricing
  const bundleTotal = useMemo(() => {
    let sum = currentPrice;
    if (bundleChecked[0] && bundleItems[0]) sum += bundleItems[0].price;
    if (bundleChecked[1] && bundleItems[1]) sum += bundleItems[1].price;
    return sum;
  }, [currentPrice, bundleItems, bundleChecked]);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] py-12">
        <div className="w-10 h-10 border-4 border-[#2fae4e] border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="mt-4 text-xs text-gray-500 font-extrabold tracking-wide uppercase">Loading Product Details...</p>
      </div>
    );
  }

  const handleAddBundle = () => {
    if (!product) return;
    onAddToCart(product, 1, selectedColor.name, selectedSize);
    if (bundleChecked[0] && bundleItems[0]) onAddToCart(bundleItems[0], 1, bundleItems[0].colors?.[0]?.name, bundleItems[0].sizes?.[0] || 'Standard');
    if (bundleChecked[1] && bundleItems[1]) onAddToCart(bundleItems[1], 1, bundleItems[1].colors?.[0]?.name, bundleItems[1].sizes?.[0] || 'Standard');
    alert('Bundle items added to your Swoo cart successfully!');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReviewComment.trim() && newReviewName.trim()) {
      const added: UserReview = {
        name: newReviewName,
        rating: newReviewRating,
        date: new Date().toISOString().split('T')[0],
        comment: newReviewComment
      };
      setReviews([added, ...reviews]);
      setNewReviewName('');
      setNewReviewComment('');
      setNewReviewRating(5);
      setReviewPosted(true);
    }
  };

  const isOutOfStock = product.stock === 0 || product.isOutOfStock;
  const isWishlisted = wishlist.some((w) => w.id === product.id);

  // Related products (same category)
  const relatedProducts = useMemo(() => {
    return activeProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 5);
  }, [product, activeProducts]);

  const recentlyViewed = activeProducts.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans animate-fade-in">
      
      {/* 2-Column Product Core Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
        
        {/* Left: Gallery Column (4-cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4 text-left">
          {/* Main big display stage with interactive zoom or video play */}
          <div 
            onMouseMove={viewMode === 'image' ? handleMouseMove : undefined}
            onMouseLeave={viewMode === 'image' ? handleMouseLeave : undefined}
            className="bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-800 rounded-2xl relative flex items-center justify-center min-h-[350px] overflow-hidden"
          >
            <span className="absolute top-3 left-3 bg-[#2fae4e] text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded shadow-sm z-10 pointer-events-none tracking-wider">
              {isBangla ? 'প্রিমিয়াম প্রোডাক্ট' : 'PREMIUM QUALITY'}
            </span>

            {viewMode === 'image' ? (
              <div className="p-6 w-full h-full flex items-center justify-center cursor-zoom-in">
                <img
                  src={activeImg || undefined}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="max-h-80 max-w-full object-contain transition-transform duration-100 ease-out pointer-events-none"
                  style={zoomStyle}
                />
              </div>
            ) : (
              <div className="w-full h-full min-h-[350px] bg-black relative flex items-center justify-center">
                <video 
                  src={videoUrl}
                  controls
                  autoPlay
                  loop
                  muted
                  className="w-full h-full max-h-[350px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            {/* Floating view mode toggle buttons */}
            <div className="absolute bottom-3 right-3 flex gap-1 bg-white/90 dark:bg-[#1f2937]/90 px-2 py-1 rounded-full shadow-md border border-gray-100 dark:border-gray-800 backdrop-blur-sm z-20">
              <button
                type="button"
                onClick={() => setViewMode('image')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all ${
                  viewMode === 'image'
                    ? 'bg-[#2fae4e] text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Eye className="w-3 h-3" />
                {isBangla ? 'ছবি' : 'Image'}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('video')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all ${
                  viewMode === 'video'
                    ? 'bg-red-500 text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Play className="w-3 h-3 fill-current" />
                {isBangla ? 'ভিডিও' : 'Video'}
              </button>
            </div>
          </div>

          {/* Thumbnail list row with carousel & video triggers */}
          <div className="flex items-center gap-2">
            <button 
              type="button"
              onClick={handlePrevImg}
              className="border border-gray-200 dark:border-gray-800 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-all flex-shrink-0"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <div className="flex-1 flex gap-2 overflow-x-auto py-1 scrollbar-thin">
              {/* Image thumbnails */}
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setActiveImg(img);
                    setViewMode('image');
                  }}
                  className={`w-16 h-16 rounded-xl border-2 p-1 bg-white dark:bg-gray-900 flex items-center justify-center overflow-hidden cursor-pointer transition-all flex-shrink-0 ${
                    viewMode === 'image' && activeImg === img ? 'border-[#2fae4e] scale-105 shadow-sm' : 'border-gray-200 dark:border-gray-800 hover:border-gray-400'
                  }`}
                >
                  <img src={img || undefined} alt={`Thumbnail ${idx + 1}`} referrerPolicy="no-referrer" className="max-h-full max-w-full object-contain" />
                </button>
              ))}

              {/* Video play thumbnail indicator */}
              <button
                type="button"
                onClick={() => setViewMode('video')}
                className={`w-16 h-16 rounded-xl border-2 p-1 bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden cursor-pointer transition-all relative flex-shrink-0 ${
                  viewMode === 'video' ? 'border-red-500 scale-105 shadow-sm' : 'border-gray-200 dark:border-gray-800 hover:border-red-400'
                }`}
              >
                <img 
                  src={product.image || undefined} 
                  alt="Video playback background" 
                  referrerPolicy="no-referrer" 
                  className="max-h-full max-w-full object-contain opacity-50 filter blur-[0.5px]" 
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Play className="w-6 h-6 text-white drop-shadow-md fill-current" />
                </div>
              </button>
            </div>

            <button 
              type="button"
              onClick={handleNextImg}
              className="border border-gray-200 dark:border-gray-800 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-all flex-shrink-0"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Middle: Details Column (5-cols) */}
        <div className="lg:col-span-5 flex flex-col gap-5 text-left">
          <div className="border-b border-gray-100 pb-4">
            <h1 className="heading-display text-lg md:text-xl font-black text-gray-900 leading-snug">
              {product.name}
            </h1>

            {/* Ratings summary */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-gray-200'}`} />
                ))}
              </div>
              <span className="text-xs font-semibold text-gray-500">{product.rating} Rating</span>
              <span className="text-gray-300">·</span>
              <span className="text-xs text-[#2fae4e] font-semibold">{reviews.length} Verified Customer Reviews</span>
            </div>
          </div>

          {/* Pricing range or single price */}
          <div className="flex items-baseline gap-3">
            <span className="text-2xl font-black text-red-600">${currentPrice.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${(product.originalPrice + (selectedColor?.priceModifier || 0)).toFixed(2)}
              </span>
            )}
            <span className="bg-red-50 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded border border-red-100">
              SALE PRICE ACTIVE
            </span>
          </div>

          {/* Bullet specifications list */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">QUICK SPECIFICATION</h4>
            <ul className="text-xs text-gray-600 flex flex-col gap-1.5 pl-4 list-disc font-medium">
              {(product.specs || []).map((spec, i) => (
                <li key={i}>{spec}</li>
              ))}
            </ul>
          </div>

          <div className="flex gap-2.5">
            <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-3 py-1 rounded">
              FREE SHIPPING
            </span>
            <span className="bg-emerald-50 text-[#2fae4e] border border-green-100 text-[10px] font-bold px-3 py-1 rounded">
              🎁 FREE GIFT BUNDLE ELIGIBLE
            </span>
          </div>

          {/* Color swatches with radio-style description and price modifications */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5">SELECT OPTIONAL COLOR</h4>
            <div className="flex flex-col gap-2">
              {(product.colors || []).map((color) => {
                const hexColor = color.hex || color.code || '#666';
                let colorName = color.name;
                if (!colorName) {
                  const h = hexColor.toLowerCase();
                  if (h === '#000000' || h === 'black') colorName = 'Black';
                  else if (h === '#ffffff' || h === 'white') colorName = 'White';
                  else if (h === '#0f766e' || h === 'teal') colorName = 'Teal';
                  else if (h === '#ff0000' || h === 'red') colorName = 'Red';
                  else if (h === '#0000ff' || h === 'blue') colorName = 'Blue';
                  else if (h === '#00ff00' || h === 'green') colorName = 'Green';
                  else if (h === '#ffff00' || h === 'yellow') colorName = 'Yellow';
                  else colorName = hexColor;
                }
                const priceMod = typeof color.priceModifier === 'number' ? color.priceModifier : 0;
                return (
                  <button
                    key={colorName}
                    onClick={() => setSelectedColor({ name: colorName, hex: hexColor, priceModifier: priceMod })}
                    className={`flex items-center justify-between border-2 p-3 rounded-xl transition-all text-xs font-semibold text-[#1a1a1a] text-left cursor-pointer ${
                      selectedColor.name === colorName
                        ? 'border-[#2fae4e] bg-green-50/10'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span style={{ backgroundColor: hexColor }} className="w-4.5 h-4.5 rounded-full border border-gray-300 shadow-inner" />
                      <span>{colorName}</span>
                    </div>
                    <span className="text-gray-500 font-bold">
                      {priceMod === 0 ? 'No Charge' : `+$${priceMod.toFixed(2)}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Memory / Size options */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5">SELECT MEMORY / CONFIGURATION</h4>
            <div className="flex flex-wrap gap-2">
              {(product.sizes || []).map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`text-xs font-bold px-4 py-2.5 rounded-xl border transition-all cursor-pointer ${
                    selectedSize === size
                      ? 'bg-black text-white border-black shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Promotional Gift Timer box */}
          <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="min-w-0">
              <h5 className="font-bold text-xs text-amber-800 uppercase flex items-center gap-1">
                🎁 PROMO GIFT ACCRUED!
              </h5>
              <p className="text-[11px] text-amber-700 mt-1 leading-snug">
                Buy 02 boxes get a <strong>Snack Tray</strong> / Buy 04 boxes get a free <strong>Block Toys</strong>.
              </p>
            </div>
            <CountdownTimer initialHours={18} label="OFFER WILL EXPIRE IN" />
          </div>

          {/* Meta rows */}
          <div className="border-t border-gray-100 pt-4 flex flex-col gap-1.5 text-xs text-gray-500 font-semibold">
            <div>SKU: <span className="text-gray-800">SWOO-{product.id.toUpperCase()}-X9</span></div>
            <div>CATEGORY: <span className="text-gray-800 capitalize">{product.category}</span></div>
            <div>BRAND: <span className="text-gray-800 uppercase">{product.brand}</span></div>
          </div>

          {/* Social share icons */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-2">Share:</span>
            <button className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-800 transition-colors cursor-pointer">
              <Share2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Sticky Order Box (3-cols) */}
        <div className="lg:col-span-3 lg:sticky lg:top-6 bg-white border border-gray-200 rounded-2xl p-5 shadow-lg text-left flex flex-col gap-4 font-sans">
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">TOTAL PRICE</span>
            <div className="text-2xl font-black text-gray-900 mt-0.5">${totalPrice.toFixed(2)}</div>
            <p className="text-[10px] text-gray-400 mt-1 leading-normal font-semibold">
              Or as low as <strong className="text-gray-700">${(totalPrice / 6).toFixed(2)}/mo</strong> with Affirm.
            </p>
          </div>

          {/* Stock status indicator */}
          <div className="border-t border-b border-gray-100 py-3 flex items-center justify-between text-xs font-bold">
            <span className="text-gray-500 uppercase tracking-wider">STOCK STATUS:</span>
            {!isOutOfStock ? (
              <span className="text-[#2fae4e] flex items-center gap-1">
                <Check className="w-4 h-4 stroke-[3]" />
                In Stock ({product.stock} left)
              </span>
            ) : (
              <span className="text-gray-400">Out of Stock</span>
            )}
          </div>

          {/* Quantity stepper */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">SELECT QUANTITY</span>
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden w-full bg-gray-50/50">
              <button
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2.5 hover:bg-gray-100 text-gray-500 font-bold disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                -
              </button>
              <span className="flex-1 text-center text-xs font-extrabold text-gray-800">{quantity}</span>
              <button
                disabled={quantity >= product.stock}
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="px-3.5 py-2.5 hover:bg-gray-100 text-gray-500 font-bold disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* Order Actions */}
          <div className="flex flex-col gap-2 mt-2">
            <button
              id="detail-add-to-cart-btn"
              disabled={isOutOfStock}
              onClick={() => {
                onAddToCart(product, quantity, selectedColor.name, selectedSize);
                alert(`${quantity}x ${product.name} (${selectedColor.name}) successfully added to Swoo cart!`);
              }}
              className={`w-full py-3 text-xs font-extrabold uppercase rounded-xl shadow transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                isOutOfStock
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-[#2fae4e] text-white hover:bg-[#228b3c]'
              }`}
            >
              ADD TO CART
            </button>

            <button
              id="detail-buy-paypal-btn"
              disabled={isOutOfStock}
              onClick={() => {
                onAddToCart(product, quantity, selectedColor.name, selectedSize);
                onNavigate('checkout');
              }}
              className="w-full py-3 text-xs font-extrabold uppercase rounded-xl bg-amber-400 text-amber-950 hover:bg-amber-500 transition-colors cursor-pointer shadow-sm"
            >
              BUY WITH PayPal
            </button>
          </div>

          {/* Wishlist / Compare links */}
          <div className="flex items-center justify-between text-xs font-bold text-gray-500 border-t border-gray-100 pt-3">
            <button
              onClick={() => onToggleWishlist(product)}
              className="flex items-center gap-1 hover:text-red-500 transition-colors cursor-pointer"
            >
              <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
              {isWishlisted ? 'Wishlisted!' : 'Add to Wishlist'}
            </button>
            <span className="text-gray-300">|</span>
            <button className="hover:text-gray-800 cursor-pointer">Compare Gear</button>
          </div>

          {/* Credit Cards and trust */}
          <div className="flex flex-col gap-2 bg-gray-50 p-3 rounded-xl text-[10px] font-semibold text-gray-400">
            <div className="flex justify-between">
              <span>Secure Checkout SSL</span>
              <span className="text-gray-700">100% Encrypted</span>
            </div>
            <div className="flex gap-1.5 mt-1.5 justify-center opacity-60">
              <span className="bg-gray-200 px-1.5 py-0.5 rounded font-mono font-bold">VISA</span>
              <span className="bg-gray-200 px-1.5 py-0.5 rounded font-mono font-bold">MC</span>
              <span className="bg-gray-200 px-1.5 py-0.5 rounded font-mono font-bold">AMEX</span>
              <span className="bg-gray-200 px-1.5 py-0.5 rounded font-mono font-bold">PP</span>
            </div>
          </div>

          {/* Quick order helpline */}
          <div className="bg-[#1a1a1a] text-white rounded-xl p-3 flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-[#2fae4e] flex items-center justify-center">
              <Phone className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-[9px] text-gray-400 font-bold uppercase">Quick Order 24/7</p>
              <p className="text-[11px] font-bold text-[#2fae4e]">(025) 3886 25 16</p>
            </div>
          </div>

          <p className="text-[9.5px] text-center text-gray-400 font-semibold flex items-center justify-center gap-1 mt-1">
            <Truck className="w-3.5 h-3.5 text-[#2fae4e]" />
            Ships from United States Warehouse.
          </p>
        </div>
      </div>

      {/* Frequently Bought Together section */}
      <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 text-left shadow-sm mb-12">
        <h3 className="font-bold text-xs text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-4 mb-6">
          FREQUENTLY BOUGHT TOGETHER
        </h3>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Photos row */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Active Product */}
            <div className="flex flex-col items-center bg-gray-50 border border-gray-100 rounded-xl p-3 w-28 text-center">
              <img src={product.image} alt="Self" referrerPolicy="no-referrer" className="h-16 object-contain" />
              <span className="text-[10px] font-bold text-gray-800 line-clamp-1 mt-2">{product.name}</span>
              <span className="text-xs font-bold text-[#e02020] mt-0.5">${currentPrice.toFixed(2)}</span>
            </div>

            <Plus className="w-4 h-4 text-gray-300" />

            {/* Bundle item 1 */}
            <div className={`flex flex-col items-center bg-gray-50 border rounded-xl p-3 w-28 text-center transition-all ${bundleChecked[0] ? 'border-[#2fae4e] bg-green-50/10' : 'border-gray-100 opacity-50'}`}>
              <img src={bundleItems[0].image} alt="Bundle 1" referrerPolicy="no-referrer" className="h-16 object-contain" />
              <span className="text-[10px] font-bold text-gray-800 line-clamp-1 mt-2">{bundleItems[0].name}</span>
              <span className="text-xs font-bold text-gray-900 mt-0.5">${bundleItems[0].price.toFixed(2)}</span>
            </div>

            <Plus className="w-4 h-4 text-gray-300" />

            {/* Bundle item 2 */}
            <div className={`flex flex-col items-center bg-gray-50 border rounded-xl p-3 w-28 text-center transition-all ${bundleChecked[1] ? 'border-[#2fae4e] bg-green-50/10' : 'border-gray-100 opacity-50'}`}>
              <img src={bundleItems[1].image} alt="Bundle 2" referrerPolicy="no-referrer" className="h-16 object-contain" />
              <span className="text-[10px] font-bold text-gray-800 line-clamp-1 mt-2">{bundleItems[1].name}</span>
              <span className="text-xs font-bold text-gray-900 mt-0.5">${bundleItems[1].price.toFixed(2)}</span>
            </div>
          </div>

          {/* Pricing block & action */}
          <div className="flex flex-col gap-3 min-w-[220px]">
            <div>
              <span className="text-[10px] text-gray-400 font-bold uppercase">BUNDLE DISCOUNT PRICE</span>
              <div className="text-2xl font-black text-red-600 mt-0.5">${bundleTotal.toFixed(2)}</div>
            </div>

            <button
              onClick={handleAddBundle}
              className="bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-bold uppercase py-2.5 px-6 rounded-lg shadow-sm transition-colors cursor-pointer text-center"
            >
              ADD BUNDLE TO CART
            </button>

            {/* Checklists */}
            <div className="flex flex-col gap-1.5 text-xs text-gray-600 font-semibold">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={true} disabled className="w-3.5 h-3.5 text-[#2fae4e] focus:ring-[#2fae4e] rounded" />
                <span>This item: <strong>{product.name}</strong> <span className="text-red-500">${currentPrice.toFixed(2)}</span></span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={bundleChecked[0]}
                  onChange={() => setBundleChecked([!bundleChecked[0], bundleChecked[1]])}
                  className="w-3.5 h-3.5 text-[#2fae4e] focus:ring-[#2fae4e] rounded"
                />
                <span>Add <strong>{bundleItems[0].name}</strong> <span className="text-gray-800">${bundleItems[0].price.toFixed(2)}</span></span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={bundleChecked[1]}
                  onChange={() => setBundleChecked([bundleChecked[0], !bundleChecked[1]])}
                  className="w-3.5 h-3.5 text-[#2fae4e] focus:ring-[#2fae4e] rounded"
                />
                <span>Add <strong>{bundleItems[1].name}</strong> <span className="text-gray-800">${bundleItems[1].price.toFixed(2)}</span></span>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs description reviews */}
      <section className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm text-left mb-12">
        {/* Tab triggers */}
        <div className="flex border-b border-gray-100 bg-gray-50/50">
          <button
            onClick={() => setActiveTab('desc')}
            className={`px-6 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === 'desc' ? 'border-[#2fae4e] text-[#2fae4e] bg-white font-black' : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            DESCRIPTION
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === 'reviews' ? 'border-[#2fae4e] text-[#2fae4e] bg-white font-black' : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            REVIEWS ({reviews.length})
          </button>
          <button
            onClick={() => setActiveTab('additional')}
            className={`px-6 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === 'additional' ? 'border-[#2fae4e] text-[#2fae4e] bg-white font-black' : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            ADDITIONAL INFORMATION
          </button>
        </div>

        {/* Tab content */}
        <div className="p-6 md:p-8 font-sans">
          {activeTab === 'desc' && (
            <div className="flex flex-col gap-6">
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                {product.description}
              </p>

              {/* Full width lifestyle image with italic caption */}
              <div className="rounded-xl overflow-hidden shadow-sm relative min-h-[250px] flex items-center justify-center bg-gray-950 text-white">
                <img
                  src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1200&auto=format&fit=crop&q=80"
                  alt="Lifestyle Gear"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                />
                <div className="relative z-10 p-6 text-center max-w-lg">
                  <p className="italic text-base md:text-lg text-amber-200 font-semibold leading-relaxed">
                    "Experience complete, wall-to-wall acoustic detail. Tuning out static and capturing crystal-clear waves of high-fidelity auditory soundscapes."
                  </p>
                  <span className="text-[10px] font-bold tracking-wider text-gray-300 mt-2 block uppercase">— SWOO ACOUSTIC DESIGN LAB, CA</span>
                </div>
              </div>

              {/* From the manufacturer section */}
              <div className="border-t border-gray-100 pt-6">
                <h4 className="font-extrabold text-sm text-gray-900 uppercase tracking-wider mb-3">From the manufacturer</h4>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">
                  Every Swoo tech item is engineered under strict specifications. We pair raw material grade shells with modern high-capacity microchips to guarantee longevity and speed.
                </p>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">
                  Each purchase undergoes quality control checks before shipment from our primary California distribution warehouse. Experience our commitment to excellence first hand.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <img src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=80" alt="Mfg 1" referrerPolicy="no-referrer" className="rounded-lg h-44 w-full object-cover" />
                  <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80" alt="Mfg 2" referrerPolicy="no-referrer" className="rounded-lg h-44 w-full object-cover" />
                </div>

                <div className="mt-4 text-xs font-bold text-gray-800">
                  {product.name} has been certified for 5.0 Star Energy and Audio metrics. <a href="#" className="text-[#2fae4e] hover:underline ml-1">SHOW MORE INFO</a>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Existing Reviews List */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <h4 className="font-bold text-sm text-[#1a1a1a] uppercase tracking-wide border-b border-gray-50 pb-2">
                  Verified Customer Reviews ({reviews.length})
                </h4>
                {reviews.map((rev, idx) => (
                  <div key={idx} className="bg-gray-50/50 p-4 border border-gray-100 rounded-xl text-left">
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <span className="font-bold text-xs text-gray-900">{rev.name}</span>
                      <span className="text-[10px] text-gray-400 font-bold">{rev.date}</span>
                    </div>
                    <div className="flex text-amber-400 mb-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-amber-400' : 'text-gray-200'}`} />
                      ))}
                    </div>
                    <p className="text-xs text-gray-600 font-medium leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>

              {/* Post custom review form */}
              <div className="lg:col-span-5 bg-gray-50 border border-gray-100 rounded-xl p-5 text-left">
                <h4 className="font-bold text-sm text-[#1a1a1a] uppercase tracking-wider mb-4">
                  Write a Customer Review
                </h4>

                <form onSubmit={handleAddReview} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={newReviewName}
                      onChange={(e) => setNewReviewName(e.target.value)}
                      placeholder="e.g. Douglas C."
                      className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#2fae4e]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Star Rating</label>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReviewRating(star)}
                          className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star className={`w-5 h-5 ${star <= newReviewRating ? 'fill-amber-400' : 'text-gray-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Review Description *</label>
                    <textarea
                      required
                      rows={3}
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      placeholder="Write your honest comments about build quality, speed, or audio performance..."
                      className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#2fae4e]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-bold uppercase py-2 px-4 rounded-lg flex items-center justify-center gap-1.5 shadow cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    POST REVIEW
                  </button>
                </form>

                {reviewPosted && (
                  <span className="text-[10px] text-[#2fae4e] font-semibold mt-3 block flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    Review published! Thank you for sharing your feedback.
                  </span>
                )}
              </div>
            </div>
          )}

          {activeTab === 'additional' && (
            <div className="flex flex-col gap-4 text-xs font-semibold text-gray-600">
              <h4 className="font-extrabold text-sm text-gray-900 uppercase mb-2">Technical Specifications</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 border-t border-gray-100 pt-3">
                <div className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-gray-400 uppercase">Product Weight:</span>
                  <span className="text-gray-900">0.85 lbs / 380 grams</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-gray-400 uppercase">Battery Capacity:</span>
                  <span className="text-gray-900">Lithium-Polymer 4500mAh</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-gray-400 uppercase">Wireless Connectivity:</span>
                  <span className="text-gray-900">Bluetooth 5.3 aptX HD, Wi-Fi 6</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-gray-400 uppercase">Warranty Coverage:</span>
                  <span className="text-gray-900">1 Year Swoo Elite Warranty</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Products 5-Column Grid */}
      <section className="mt-12">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-6">
          <h2 className="heading-display text-xs font-black uppercase tracking-widest text-[#1a1a1a]">
            RELATED PRODUCTS
          </h2>
          <button onClick={() => onNavigate('shop')} className="text-xs font-bold text-gray-400 hover:text-[#2fae4e] uppercase cursor-pointer">
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {relatedProducts.map((p) => (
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
      </section>

      {/* Recently Viewed Grid */}
      <section className="mt-12">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-6">
          <h2 className="heading-display text-xs font-black uppercase tracking-widest text-[#1a1a1a]">
            YOUR RECENTLY VIEWED
          </h2>
          <button onClick={() => onNavigate('shop')} className="text-xs font-bold text-gray-400 hover:text-[#2fae4e] uppercase cursor-pointer">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {recentlyViewed.map((p) => (
            <div
              key={p.id}
              onClick={() => onSelectProduct(p.id)}
              className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer text-left"
            >
              <img
                src={p.image}
                alt={p.name}
                referrerPolicy="no-referrer"
                className="w-14 h-14 object-contain bg-gray-50 border border-gray-100 rounded p-1.5"
              />
              <div className="min-w-0">
                <span className="text-[10px] text-gray-400 font-bold uppercase">{p.category}</span>
                <h4 className="text-xs font-bold text-gray-900 truncate mt-0.5 leading-snug hover:text-[#2fae4e]">{p.name}</h4>
                <span className="text-xs font-bold text-red-600 block mt-1">${p.price.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
