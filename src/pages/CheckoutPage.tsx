import React, { useState, useMemo, useEffect } from 'react';
import { CheckCircle, CreditCard, ShieldCheck, ShoppingCart, Ticket } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutPageProps {
  cart: CartItem[];
  onClearCart: () => void;
  onNavigate: (page: string) => void;
  currentUser: { name: string; email: string; role?: 'user' | 'sub_admin' | 'admin' } | null;
}

export default function CheckoutPage({ cart, onClearCart, onNavigate, currentUser }: CheckoutPageProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bank' | 'cod' | 'paypal'>('bank');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(false);
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);

  // Autofill fields from current user if logged in
  useEffect(() => {
    if (currentUser) {
      const parts = currentUser.name.split(' ');
      setFirstName(parts[0] || '');
      setLastName(parts.slice(1).join(' ') || '');
      setEmail(currentUser.email || '');
    }
  }, [currentUser]);

  // Cart pricing math
  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const shippingCost = cartSubtotal > 199 ? 0 : 15.00;
  const discountAmount = appliedCoupon ? cartSubtotal * 0.15 : 0; // 15% coupon discount
  const orderTotal = cartSubtotal + shippingCost - discountAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim()) {
      setAppliedCoupon(true);
      setShowCouponInput(false);
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !address || !city || !zip) {
      alert('Please fill out all required billing detail fields.');
      return;
    }

    if (cart.length === 0) return;

    setPlacingOrder(true);
    const generatedId = 'SWO-' + Math.floor(100000 + Math.random() * 900000);

    const firstItem = cart[0];
    const orderPayload = {
      id: generatedId,
      customerName: `${firstName} ${lastName}`,
      customerEmail: email,
      productName: cart.length > 1 ? `${firstItem.product.name} & ${cart.length - 1} other items` : firstItem.product.name,
      productImage: firstItem.product.image,
      price: orderTotal,
      quantity: cart.reduce((total, item) => total + item.quantity, 0),
      orderDate: new Date().toISOString().replace('T', ' ').substr(0, 16),
      status: 'Pending',
      trackingId: 'TRK-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      address: {
        city: city,
        street: address,
        phone: phone
      }
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderPayload)
      });
      const data = await response.json();
      if (data.success) {
        setOrderId(generatedId);
        setOrderPlaced(true);
      } else {
        alert('Failed to place order in database: ' + (data.error || 'unknown error'));
      }
    } catch (err) {
      console.error('Error placing order:', err);
      alert('An error occurred while communicating with the database.');
    } finally {
      setPlacingOrder(false);
    }
  };

  const handleFinishCheckout = () => {
    onClearCart();
    onNavigate('home');
  };

  if (orderPlaced) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center font-sans animate-fade-in">
        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-xl text-left flex flex-col gap-6">
          <div className="w-16 h-16 rounded-full bg-green-50 text-[#2fae4e] flex items-center justify-center mx-auto text-3xl shadow-md border border-green-100">
            ✓
          </div>

          <div className="text-center">
            <h2 className="heading-display text-xl md:text-2xl font-black text-gray-900 uppercase">ORDER PLACED SUCCESSFULLY!</h2>
            <p className="text-xs text-gray-500 mt-2 font-medium">Thank you for shopping with SWOO TECH MART. Your receipt and package details have been processed.</p>
          </div>

          {/* Ticket receipt info */}
          <div className="border-t border-b border-gray-100 py-4 flex flex-col gap-3 text-xs text-gray-600 font-semibold">
            <div className="flex justify-between">
              <span className="text-gray-400">ORDER NUMBER:</span>
              <span className="text-gray-900 font-extrabold font-mono">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">CUSTOMER NAME:</span>
              <span className="text-gray-900">{firstName} {lastName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">SHIPPING DESTINATION:</span>
              <span className="text-gray-900">{address}, {city}, {zip}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">DELIVERY METHOD:</span>
              <span className="text-[#2fae4e]">Swoo Express (48 Hours Arrive)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">PAYMENT SELECTION:</span>
              <span className="text-gray-900 capitalize font-bold">
                {paymentMethod === 'bank' ? 'Direct Bank Transfer' : paymentMethod === 'cod' ? 'Cash on Delivery' : 'PayPal Standard'}
              </span>
            </div>
            <hr className="border-gray-100" />
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 font-black">TOTAL AMOUNT PAID:</span>
              <span className="text-red-600 font-black">${orderTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-3.5 text-[10.5px] text-gray-400 leading-normal flex items-start gap-2">
            <ShieldCheck className="w-5 h-5 text-[#2fae4e] flex-shrink-0" />
            <span>A certified purchase code has been sent to <strong>{email}</strong>. Track your delivery stages live inside Swoo Order Tracking portal.</span>
          </div>

          <button
            onClick={handleFinishCheckout}
            className="bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-bold uppercase py-3 rounded-xl transition-all cursor-pointer text-center"
          >
            CONTINUE SHOPPING
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans animate-fade-in text-left">
      
      {/* Notice Bars */}
      <div className="flex flex-col gap-3 mb-8">
        <div className="bg-gray-100 border-l-4 border-gray-400 p-3.5 text-xs text-gray-600 font-semibold flex items-center justify-between">
          <span>Returning customer? <button onClick={() => onNavigate('login')} className="text-red-600 hover:underline cursor-pointer">Click here to log in</button></span>
        </div>

        <div className="bg-gray-100 border-l-4 border-gray-400 p-3.5 text-xs text-gray-600 font-semibold">
          <div className="flex justify-between items-center">
            <span>Have a coupon? <button onClick={() => setShowCouponInput(!showCouponInput)} className="text-red-600 hover:underline cursor-pointer">Click here to enter your code</button></span>
            {appliedCoupon && (
              <span className="text-[#2fae4e] text-[10px] font-extrabold uppercase">15% SAVINGS APPLIED!</span>
            )}
          </div>

          {showCouponInput && (
            <form onSubmit={handleApplyCoupon} className="flex gap-2 mt-3 max-w-sm">
              <input
                type="text"
                placeholder="Enter coupon code (e.g. SWOO15)"
                required
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="bg-white border border-gray-200 text-xs px-3 py-1.5 rounded-lg focus:outline-none focus:border-[#2fae4e] flex-1"
              />
              <button type="submit" className="bg-black text-white hover:bg-gray-900 text-xs font-bold px-4 py-1.5 rounded-lg cursor-pointer">
                APPLY
              </button>
            </form>
          )}
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center shadow-sm">
          <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="font-extrabold text-gray-900 uppercase">Cart is Empty</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto mt-2 leading-relaxed">
            Please add electronics or accessories into your cart before proceeding to the Swoo Checkout portal.
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="mt-6 bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-bold uppercase px-6 py-2.5 rounded-lg shadow cursor-pointer"
          >
            Browse Tech Catalog
          </button>
        </div>
      ) : (
        /* Checkout Billing Form and sticky summary column */
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Billing Detail Form */}
          <div className="lg:col-span-8 bg-white border border-gray-200 rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-sm">
            <h2 className="font-black text-xs text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-3">
              BILLING DETAILS
            </h2>

            {/* Name Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">First Name *</label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#2fae4e]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Last Name *</label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#2fae4e]"
                />
              </div>
            </div>

            {/* Company */}
            <div>
              <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Company Name (Optional)</label>
              <input
                type="text"
                className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#2fae4e]"
              />
            </div>

            {/* Country */}
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Country / Region *</label>
              <select className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white">
                <option>United States (US)</option>
                <option>Canada</option>
                <option>United Kingdom (UK)</option>
                <option>Germany</option>
              </select>
            </div>

            {/* Street Address */}
            <div className="flex flex-col gap-2">
              <label className="block text-[11px] font-bold text-gray-500 uppercase">Street Address *</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House number and street name"
                className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#2fae4e]"
              />
              <input
                type="text"
                placeholder="Apartment, suite, unit, etc. (optional)"
                className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#2fae4e]"
              />
            </div>

            {/* City, State, Zip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Town / City *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#2fae4e]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">State / County *</label>
                <select className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white">
                  <option>California</option>
                  <option>New York</option>
                  <option>Washington</option>
                  <option>Texas</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Postcode / ZIP *</label>
                <input
                  type="text"
                  required
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#2fae4e]"
                />
              </div>
            </div>

            {/* Contact details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#2fae4e]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#2fae4e]"
                />
              </div>
            </div>

            {/* Checkbox account */}
            <label className="flex items-center gap-2 cursor-pointer py-1 text-xs text-gray-600 font-bold">
              <input type="checkbox" className="w-3.5 h-3.5 text-[#2fae4e] focus:ring-[#2fae4e] rounded" />
              <span>Create an account with SWOO Tech Mart?</span>
            </label>

            {/* Additional info */}
            <div className="border-t border-gray-100 pt-5">
              <h3 className="font-extrabold text-xs text-gray-900 uppercase tracking-widest mb-3">ADDITIONAL INFORMATION</h3>
              <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Order Notes (Optional)</label>
              <textarea
                rows={3}
                placeholder="Notes about your delivery request e.g. door access codes or package drop-off coordinates..."
                className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#2fae4e]"
              />
            </div>
          </div>

          {/* Right: Your Order sticky summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-6 bg-white border border-gray-200 rounded-2xl p-5 shadow-lg flex flex-col gap-4 font-sans">
            <h3 className="font-black text-xs text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-3">
              YOUR ORDER
            </h3>

            {/* Product list inside receipt */}
            <div className="flex flex-col gap-3.5 max-h-56 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={`${item.product.id}-${item.selectedColor || ''}`} className="flex items-center gap-3">
                  <img
                    src={item.product.image || undefined}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 object-contain bg-gray-50 border border-gray-100 rounded p-1"
                  />
                  <div className="flex-1 min-w-0">
                    <h5 className="text-[11px] font-bold text-gray-800 truncate">{item.product.name}</h5>
                    <p className="text-[9px] text-gray-400 font-bold mt-0.5">
                      QTY: {item.quantity} · {item.selectedColor || 'Default'}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-gray-900 flex-shrink-0">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Math lines */}
            <div className="border-t border-gray-100 pt-3.5 flex flex-col gap-2.5 text-xs font-semibold text-gray-600">
              <div className="flex justify-between">
                <span>Cart Subtotal:</span>
                <span className="text-gray-900 font-bold">${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span className="text-gray-900 font-bold">
                  {shippingCost === 0 ? 'FREE SHIPPING' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-red-600">
                  <span>Coupon Discount (15%):</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <hr className="border-gray-100" />
              <div className="flex justify-between text-sm">
                <span className="text-gray-900 font-black">ORDER TOTAL:</span>
                <span className="text-red-600 font-black">${orderTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment methods list */}
            <div className="border-t border-gray-100 pt-3 flex flex-col gap-3">
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">PAYMENT METHOD</span>
              
              {/* Option 1 */}
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'bank'}
                  onChange={() => setPaymentMethod('bank')}
                  className="w-4 h-4 text-[#2fae4e] focus:ring-[#2fae4e] mt-0.5"
                />
                <div className="text-xs font-semibold">
                  <span className="text-gray-900 font-bold">Direct Bank Transfer</span>
                  {paymentMethod === 'bank' && (
                    <p className="text-[10px] text-gray-400 font-normal leading-normal mt-1">
                      Make your payment directly into our bank account. Your order will not be shipped until funds have cleared in our account.
                    </p>
                  )}
                </div>
              </label>

              {/* Option 2 */}
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="w-4 h-4 text-[#2fae4e] focus:ring-[#2fae4e]"
                />
                <span className="text-xs font-bold text-gray-900">Cash on Delivery (COD)</span>
              </label>

              {/* Option 3 */}
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'paypal'}
                  onChange={() => setPaymentMethod('paypal')}
                  className="w-4 h-4 text-[#2fae4e] focus:ring-[#2fae4e] mt-0.5"
                />
                <div className="text-xs font-semibold">
                  <span className="text-gray-900 font-bold flex items-center gap-1.5">
                    PayPal <strong className="text-blue-600 font-mono italic font-bold">Pay-Pal</strong>
                  </span>
                  {paymentMethod === 'paypal' && (
                    <p className="text-[10px] text-gray-400 font-normal leading-normal mt-1">
                      Redirect securely to PayPal gateway to make a credit card checkout.
                    </p>
                  )}
                </div>
              </label>
            </div>

            {/* Submit place order button */}
            <button
              id="checkout-place-order-btn"
              type="submit"
              disabled={placingOrder}
              className={`w-full bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-extrabold uppercase py-3 rounded-xl shadow transition-colors cursor-pointer text-center mt-2 ${placingOrder ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              {placingOrder ? 'PLACING ORDER...' : 'PLACE ORDER'}
            </button>
          </div>

        </form>
      )}
    </div>
  );
}
