import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Send, Check } from 'lucide-react';
import { Page } from '../types';
// @ts-ignore
import clickToZLogo from '../assets/images/click_to_z_logo_v2_1784067671889.jpg';

interface FooterProps {
  onNavigate: (page: Page) => void;
  onSelectCategory: (cat: string) => void;
}

export default function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const selectCat = (cat: string) => {
    onSelectCategory(cat);
    onNavigate('shop');
  };

  return (
    <footer className="bg-white border-t border-gray-200 pt-12 pb-6 font-sans">
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10 text-left">
        {/* Blurb Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <img 
              src={clickToZLogo} 
              alt="Click To Z" 
              className="h-16 md:h-20 w-auto object-contain -ml-2 -my-2"
              referrerPolicy="no-referrer"
            />
          </div>

          <h4 className="font-bold text-sm text-gray-800 uppercase tracking-wider mt-2">
            Click To Z – #1 Online Marketplace for technology
          </h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            CLICK TO Z is the premier retail technology experience. We unite state-of-the-art consumer electronics with affordable, competitive pricing.
          </p>
          <p className="text-xs text-gray-500 leading-relaxed">
            Explore premium laptops, cellphones, audio gear, and gaming equipment under a single high-performance roof. Rest assured with our 100% money-back guarantee.
          </p>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="font-bold text-xs text-gray-900 uppercase tracking-widest mb-4">Quick Links</h4>
          <ul className="flex flex-col gap-2.5 text-xs text-gray-600">
            <li>
              <button onClick={() => onNavigate('home')} className="hover:text-[#2fae4e] cursor-pointer">
                Home Dashboard
              </button>
            </li>
            <li>
              <button onClick={() => selectCat('')} className="hover:text-[#2fae4e] cursor-pointer">
                Shop Catalog
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('about')} className="hover:text-[#2fae4e] cursor-pointer">
                About Swoo Mart
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('contact')} className="hover:text-[#2fae4e] cursor-pointer">
                Contact & Support
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('checkout')} className="hover:text-[#2fae4e] cursor-pointer">
                Checkout Page
              </button>
            </li>
          </ul>
        </div>

        {/* Popular Categories Column */}
        <div>
          <h4 className="font-bold text-xs text-gray-900 uppercase tracking-widest mb-4">Categories</h4>
          <ul className="flex flex-col gap-2.5 text-xs text-gray-600">
            <li>
              <button onClick={() => selectCat('Laptops')} className="hover:text-[#2fae4e] cursor-pointer">
                Laptops & Computers
              </button>
            </li>
            <li>
              <button onClick={() => selectCat('Cell Phones')} className="hover:text-[#2fae4e] cursor-pointer">
                Cell Phones & Tablets
              </button>
            </li>
            <li>
              <button onClick={() => selectCat('Headphones')} className="hover:text-[#2fae4e] cursor-pointer">
                Wireless Headphones
              </button>
            </li>
            <li>
              <button onClick={() => selectCat('Cameras')} className="hover:text-[#2fae4e] cursor-pointer">
                DSLR & Action Cameras
              </button>
            </li>
            <li>
              <button onClick={() => selectCat('Sounds')} className="hover:text-[#2fae4e] cursor-pointer">
                Smart Home Sound Speakers
              </button>
            </li>
          </ul>
        </div>

        {/* Newsletter column */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-xs text-gray-900 uppercase tracking-widest">Stay Connected</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Subscribe to receive $20 off your first purchase plus regular access to flash tech deals.
          </p>

          <form onSubmit={handleSubscribe} className="relative mt-2">
            <input
              type="email"
              placeholder="Your email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-xs border border-gray-200 rounded-lg pl-3 pr-10 py-2.5 focus:outline-none focus:border-[#2fae4e]"
            />
            <button
              type="submit"
              className="absolute right-1 top-1 bg-[#2fae4e] hover:bg-[#228b3c] text-white p-1.5 rounded-md transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {subscribed && (
            <span className="text-[10px] text-[#2fae4e] font-semibold flex items-center gap-1">
              <Check className="w-3 h-3 stroke-[3]" />
              Welcome to Swoo Club! Check your inbox.
            </span>
          )}

          {/* Social icons */}
          <div className="flex items-center gap-3.5 mt-2">
            <a href="#" className="p-2 rounded-lg bg-gray-50 hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-gray-50 hover:bg-sky-50 text-gray-400 hover:text-sky-500 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-gray-50 hover:bg-pink-50 text-gray-400 hover:text-pink-600 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom credits and payment methods */}
      <div className="max-w-7xl mx-auto px-4 border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[11px] text-gray-400">
          © 2026 <strong>CLICK TO Z</strong>. Designed with premium tech retail standards. All rights reserved.
        </p>

        {/* View All link */}
        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-gray-500">
          <button onClick={() => selectCat('')} className="hover:text-[#2fae4e] cursor-pointer">
            View All Products
          </button>
          <span className="text-gray-200">|</span>
          <button onClick={() => onNavigate('about')} className="hover:text-[#2fae4e] cursor-pointer">
            Corporate About
          </button>
        </div>

        {/* Payment Icons */}
        <div className="flex items-center gap-1.5 opacity-60">
          <span className="bg-gray-100 px-2 py-0.5 rounded text-[9px] font-mono font-bold text-gray-500">VISA</span>
          <span className="bg-gray-100 px-2 py-0.5 rounded text-[9px] font-mono font-bold text-gray-500">MC</span>
          <span className="bg-gray-100 px-2 py-0.5 rounded text-[9px] font-mono font-bold text-gray-500">AMEX</span>
          <span className="bg-gray-100 px-2 py-0.5 rounded text-[9px] font-mono font-bold text-gray-500">PAYPAL</span>
        </div>
      </div>
    </footer>
  );
}
