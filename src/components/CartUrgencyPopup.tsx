import { useEffect, useState } from 'react';
import { X, ShoppingBag, AlertTriangle, ChevronRight } from 'lucide-react';
import { CartItem, Page } from '../types';
import { useTranslation } from '../context/LanguageContext';

interface CartUrgencyPopupProps {
  cart: CartItem[];
  onNavigate: (page: Page) => void;
  currentPage: string;
}

export default function CartUrgencyPopup({ cart, onNavigate, currentPage }: CartUrgencyPopupProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const { language } = useTranslation();

  const isBangla = language === 'bn' || language === 'Bng';

  useEffect(() => {
    // If the cart is empty or the user is already on the checkout or cart page, don't trigger the urgency popups.
    if (cart.length === 0 || currentPage === 'checkout' || currentPage === 'cart') {
      setVisible(false);
      return;
    }

    // Interval to trigger popup every 60 seconds (1 minute)
    const interval = setInterval(() => {
      if (cart.length > 0 && currentPage !== 'checkout' && currentPage !== 'cart') {
        // Pick the next item in the cart sequentially
        setCurrentIndex((prevIndex) => (prevIndex + 1) % cart.length);
        setVisible(true);

        // Optional: play subtle browser notification sound (handled gracefully if blocked)
        try {
          const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-500.wav');
          audio.volume = 0.3;
          audio.play().catch(() => {});
        } catch (e) {
          // ignore audio failures due to user interaction policies
        }
      }
    }, 60000); // 1 minute (60,000 milliseconds)

    // Trigger initial popup after 10 seconds of adding items to cart as a warm welcome/alert
    const initialTimer = setTimeout(() => {
      if (cart.length > 0 && currentPage !== 'checkout' && currentPage !== 'cart') {
        setCurrentIndex(0);
        setVisible(true);
      }
    }, 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimer);
    };
  }, [cart.length, currentPage]);

  if (!visible || cart.length === 0) return null;

  const currentItem = cart[currentIndex];
  if (!currentItem || !currentItem.product) return null;

  const { product, selectedColor, selectedSize } = currentItem;

  return (
    <div 
      className="fixed bottom-6 right-6 z-[9999] w-[340px] max-w-[calc(100vw-32px)] bg-white dark:bg-[#111827] rounded-2xl shadow-2xl border-2 border-[#2fae4e] overflow-hidden animate-slide-up"
      style={{
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.25), 0 10px 10px -5px rgba(0, 0, 0, 0.2)'
      }}
    >
      {/* Header alert bar */}
      <div className="bg-gradient-to-r from-amber-500 to-red-500 dark:from-amber-600 dark:to-red-600 px-4 py-2.5 flex items-center justify-between text-white font-medium text-sm">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4.5 h-4.5 animate-bounce" />
          <span>
            {isBangla ? 'স্টক সীমিত! দ্রুত কিনুন!' : 'Limited Stock! Buy Quick!'}
          </span>
        </div>
        <button 
          onClick={() => setVisible(false)}
          className="text-white/80 hover:text-white hover:bg-white/10 p-1 rounded-full transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body content */}
      <div className="p-4 flex gap-3">
        <div className="w-16 h-16 rounded-lg bg-gray-50 dark:bg-gray-800 p-1 flex-shrink-0 flex items-center justify-center border border-gray-100 dark:border-gray-700">
          <img 
            src={product.image || undefined} 
            alt={product.name} 
            className="max-w-full max-h-full object-contain rounded"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 truncate">
            {product.name}
          </h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {product.category}
            {(selectedColor || selectedSize) && ' • '}
            {selectedColor && <span className="capitalize">{selectedColor}</span>}
            {selectedColor && selectedSize && ', '}
            {selectedSize && <span>{selectedSize}</span>}
          </p>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="font-bold text-[#2fae4e] text-sm">
              ৳{(product.price).toLocaleString()}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-gray-400 line-through">
                ৳{(product.originalPrice).toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer message and buttons */}
      <div className="bg-gray-50 dark:bg-[#1f2937] px-4 py-3 border-t border-gray-100 dark:border-gray-800">
        <p className="text-[11px] text-gray-600 dark:text-gray-300 mb-2 leading-relaxed font-medium">
          {isBangla 
            ? 'এই প্রোডাক্টটি আপনার কার্টে রয়েছে! স্টক ফুরিয়ে যাওয়ার আগে এখনই অর্ডার সম্পন্ন করুন!' 
            : 'This item is in your cart! Complete your purchase now before it sells out!'}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setVisible(false);
              onNavigate('cart');
            }}
            className="flex-1 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors cursor-pointer"
          >
            {isBangla ? 'কার্ট দেখুন' : 'View Cart'}
          </button>
          <button
            onClick={() => {
              setVisible(false);
              onNavigate('checkout');
            }}
            className="flex-1 px-3 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-[#2fae4e] to-[#258d3e] rounded-lg shadow-sm hover:from-[#258d3e] hover:to-[#1b6b2e] transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            {isBangla ? 'অর্ডার করুন' : 'Order Now'}
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
