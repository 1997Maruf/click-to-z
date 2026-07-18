import React, { useMemo } from 'react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { CartItem } from '../types';

interface CartPageProps {
  cart: CartItem[];
  onUpdateCartQty: (productId: string, qty: number, color?: string, size?: string) => void;
  onRemoveFromCart: (productId: string, color?: string, size?: string) => void;
  onClearCart: () => void;
  onNavigate: (page: string) => void;
}

export default function CartPage({
  cart,
  onUpdateCartQty,
  onRemoveFromCart,
  onClearCart,
  onNavigate,
}: CartPageProps) {

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const shippingCost = cartSubtotal > 199 || cartSubtotal === 0 ? 0 : 15.00;
  const orderTotal = cartSubtotal + shippingCost;

  const handleQtyChange = (item: CartItem, increment: boolean) => {
    const currentQty = item.quantity;
    const newQty = increment ? currentQty + 1 : currentQty - 1;
    if (newQty < 1) return;
    if (newQty > item.product.stock) return;
    onUpdateCartQty(item.product.id, newQty, item.selectedColor, item.selectedSize);
  };

  return (
    <div id="cart_page_container" className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb path */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-6 font-medium">
        <button onClick={() => onNavigate('home')} className="hover:text-[#2fae4e] transition-colors">Home</button>
        <span>/</span>
        <button onClick={() => onNavigate('shop')} className="hover:text-[#2fae4e] transition-colors">Shop</button>
        <span>/</span>
        <span className="text-gray-900 font-bold">Shopping Cart</span>
      </div>

      <h1 className="text-2xl font-black text-gray-900 mb-8 tracking-tight uppercase flex items-center gap-2">
        <ShoppingBag className="w-6 h-6 text-[#2fae4e]" />
        Your Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-3xl p-12 text-center shadow-sm max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-[#2fae4e]/10 text-[#2fae4e] rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 text-sm mb-8 max-w-sm mx-auto">
            Looks like you haven't added any products to your cart yet. Head back to our store and discover top gadgets and lifestyles!
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-2 bg-[#2fae4e] hover:bg-[#228b3c] text-white font-extrabold text-xs uppercase px-8 py-4 rounded-xl shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            Go Shopping
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Cart items list - left 8 cols */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-xs font-black text-gray-400 uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Subtotal</div>
              </div>

              <div className="divide-y divide-gray-100">
                {cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedColor || ''}-${item.selectedSize || ''}-${idx}`}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-6 text-left"
                  >
                    {/* Product details */}
                    <div className="col-span-1 md:col-span-6 flex gap-4 items-center">
                      <div className="w-20 h-20 bg-gray-50 border border-gray-100 rounded-xl p-2 flex items-center justify-center flex-shrink-0">
                        <img
                          src={item.product.image || undefined}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4
                          onClick={() => onNavigate(`detail?id=${item.product.id}`)}
                          className="font-bold text-sm text-gray-900 hover:text-[#2fae4e] transition-colors cursor-pointer truncate"
                        >
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-gray-400 font-semibold mt-0.5 uppercase tracking-wide">
                          Category: {item.product.category}
                        </p>
                        
                        {/* Selected options */}
                        <div className="flex flex-wrap gap-2 mt-2">
                          {item.selectedColor && (
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-gray-100 text-[10px] font-bold text-gray-600">
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-white"
                                style={{ backgroundColor: item.selectedColor }}
                              />
                              Color: {item.selectedColor}
                            </span>
                          )}
                          {item.selectedSize && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-gray-100 text-[10px] font-bold text-gray-600">
                              Size: {item.selectedSize}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-1 md:col-span-2 text-left md:text-center">
                      <span className="md:hidden text-xs font-bold text-gray-400 mr-2">Price:</span>
                      <span className="font-bold text-sm text-gray-900">${item.product.price.toFixed(2)}</span>
                    </div>

                    {/* Quantity controls */}
                    <div className="col-span-1 md:col-span-2 flex justify-start md:justify-center">
                      <div className="inline-flex items-center border border-gray-200 rounded-lg bg-gray-50 p-1">
                        <button
                          onClick={() => handleQtyChange(item, false)}
                          disabled={item.quantity <= 1}
                          className="p-1 rounded hover:bg-white text-gray-500 disabled:opacity-35 disabled:hover:bg-transparent cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => handleQtyChange(item, true)}
                          disabled={item.quantity >= item.product.stock}
                          className="p-1 rounded hover:bg-white text-gray-500 disabled:opacity-35 disabled:hover:bg-transparent cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Subtotal & Delete */}
                    <div className="col-span-1 md:col-span-2 flex items-center justify-between md:justify-end gap-4">
                      <div className="text-right">
                        <span className="md:hidden text-xs font-bold text-gray-400 mr-2">Total:</span>
                        <span className="font-black text-sm text-[#2fae4e]">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <button
                        onClick={() => onRemoveFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                        className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                        title="Remove product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Actions inside the card */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex flex-wrap gap-4 items-center justify-between">
                <button
                  onClick={() => onNavigate('shop')}
                  className="text-xs font-black text-[#2fae4e] hover:text-[#228b3c] uppercase tracking-wider cursor-pointer"
                >
                  ← Continue Shopping
                </button>
                <button
                  onClick={onClearCart}
                  className="text-xs font-bold text-red-500 hover:text-red-600 uppercase tracking-wider cursor-pointer"
                >
                  Clear Shopping Cart
                </button>
              </div>
            </div>

            {/* Guarantees row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
              <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-3 shadow-sm">
                <Truck className="w-5 h-5 text-[#2fae4e] shrink-0" />
                <div className="text-left">
                  <h5 className="font-bold text-xs text-gray-900">Free Delivery</h5>
                  <p className="text-[10px] text-gray-400 font-medium">On orders over $199</p>
                </div>
              </div>
              <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-3 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-[#2fae4e] shrink-0" />
                <div className="text-left">
                  <h5 className="font-bold text-xs text-gray-900">Secure Payment</h5>
                  <p className="text-[10px] text-gray-400 font-medium">100% Secure Checkout</p>
                </div>
              </div>
              <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-3 shadow-sm">
                <RefreshCcw className="w-5 h-5 text-[#2fae4e] shrink-0" />
                <div className="text-left">
                  <h5 className="font-bold text-xs text-gray-900">Easy Returns</h5>
                  <p className="text-[10px] text-gray-400 font-medium">30 Days Return Policy</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cart Summary Panel - right 4 cols */}
          <div className="lg:col-span-4">
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm text-left">
              <h3 className="font-black text-sm text-gray-900 uppercase tracking-wider mb-6 pb-3 border-b border-gray-100">
                Cart Summary
              </h3>

              <div className="flex flex-col gap-4 mb-6">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500 font-medium">Subtotal</span>
                  <span className="font-bold text-gray-900">${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500 font-medium">Shipping</span>
                  <span className="font-bold text-gray-900">
                    {shippingCost === 0 ? (
                      <span className="text-[#2fae4e] font-extrabold">FREE</span>
                    ) : (
                      `$${shippingCost.toFixed(2)}`
                    )}
                  </span>
                </div>
                {shippingCost > 0 && (
                  <p className="text-[10px] text-gray-400 font-semibold leading-normal">
                    Add <span className="text-[#2fae4e]">${(199.01 - cartSubtotal).toFixed(2)}</span> more to qualify for <span className="text-[#2fae4e]">FREE Shipping</span>!
                  </p>
                )}
                <div className="border-t border-gray-100 pt-4 mt-2 flex justify-between items-center">
                  <span className="text-base font-black text-gray-900 uppercase">Grand Total</span>
                  <span className="text-lg font-black text-[#2fae4e]">${orderTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('checkout')}
                className="w-full bg-[#2fae4e] hover:bg-[#228b3c] text-white font-extrabold text-xs uppercase py-4 rounded-xl flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-4 text-center">
                <p className="text-[10px] text-gray-400 font-semibold">
                  Taxes and discounts are calculated during checkout.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
