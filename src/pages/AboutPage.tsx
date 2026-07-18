import React, { useState, useEffect } from 'react';
import { Award, ShieldAlert, Sparkles, Truck, Users, Landmark, LandmarkIcon } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const [teamMembers, setTeamMembers] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/team`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setTeamMembers(data);
        }
      })
      .catch((err) => console.error("Error fetching team members:", err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans text-left animate-fade-in">
      
      {/* About Hero banner */}
      <section className="bg-emerald-50/40 rounded-2xl p-6 md:p-12 grid grid-cols-1 md:grid-cols-2 items-center gap-8 mb-12 shadow-sm">
        <div>
          <span className="text-[#2fae4e] text-xs font-black uppercase tracking-wider">SWOO ENTERPRISE IDENTITY</span>
          <h1 className="heading-display text-3xl md:text-5xl font-black text-gray-900 mt-4 leading-tight">
            Best experience always wins.
          </h1>
          <p className="text-sm text-gray-500 mt-4 leading-relaxed font-semibold">
            #1 Online Marketplace for Electronic & Technology in Manhattan, California. Servicing elite retail enthusiasts worldwide since 1997.
          </p>
        </div>

        {/* Illustrated boxes/packages graphics */}
        <div className="flex items-center justify-center relative">
          <div className="w-56 h-56 bg-[#2fae4e]/10 rounded-full absolute animate-ping opacity-25" />
          <div className="relative bg-[#2fae4e] text-white p-6 rounded-2xl shadow-xl flex flex-col gap-3 max-w-xs z-10 transform hover:scale-105 transition-transform">
            <span className="bg-black/20 text-white text-[9px] font-extrabold px-2 py-0.5 rounded w-max uppercase">SWOO DELIVERY</span>
            <div className="flex gap-2">
              <div className="w-10 h-10 rounded bg-white/20 flex items-center justify-center text-xl">📦</div>
              <div className="w-10 h-10 rounded bg-white/20 flex items-center justify-center text-xl">🚚</div>
              <div className="w-10 h-10 rounded bg-white/20 flex items-center justify-center text-xl">📱</div>
            </div>
            <p className="text-[11px] font-bold text-green-100">725+ stores and offices synchronized around the world.</p>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 mb-12 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h3 className="heading-display text-sm md:text-base font-black text-gray-900 leading-snug">
              OUR PURPOSE IS TO <span className="text-[#2fae4e] underline">ENRICH</span> AND <span className="text-[#2fae4e] underline">ENHANCE</span> LIVES THROUGH STATE-OF-THE-ART <span className="text-[#2fae4e] underline">TECHNOLOGY</span>.
            </h3>
            <p className="text-xs text-gray-500 mt-3 leading-relaxed">
              We focus on delivering high speed, durable tech. We ensure every household, corporate setup, or portable gaming device runs smoothly and efficiently.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-3 gap-4 text-center">
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <span className="text-lg md:text-2xl font-black text-[#2fae4e]">$12.5M</span>
              <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Total Revenue</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <span className="text-lg md:text-2xl font-black text-[#2fae4e]">12K+</span>
              <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Orders Shipped</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <span className="text-lg md:text-2xl font-black text-[#2fae4e]">725+</span>
              <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Global Offices</p>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column delivery banner showcase */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 items-stretch">
        <div className="rounded-2xl overflow-hidden shadow relative min-h-[300px] flex items-end">
          <img
            src="https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80"
            alt="Delivery Person"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
          <div className="relative z-20 p-6 text-white text-left">
            <span className="bg-[#2fae4e] text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-sm">AUTHENTIC SHUTTLE</span>
            <h4 className="font-extrabold text-base mt-2">Guaranteed Swoo Premium Delivery Boxes</h4>
          </div>
        </div>

        <div className="bg-gray-100 border border-gray-200 rounded-2xl p-6 md:p-8 flex flex-col justify-between text-left shadow-sm">
          <div>
            <h3 className="font-extrabold text-lg md:text-xl text-gray-900 leading-tight">
              We connect millions of tech buyers and sellers worldwide...
            </h3>
            <p className="text-xs text-gray-500 mt-4 leading-relaxed">
              Our marketplace enables individual creators, large corporate tech giants, and starting design studios to exchange premium, certified products smoothly.
            </p>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              By maintaining a centralized quality auditing center in Manhattan, CA, we take away the anxiety of buying tech products online.
            </p>
          </div>

          <button className="bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-bold uppercase py-3 px-6 rounded-lg w-max shadow transition-colors cursor-pointer mt-6">
            OUR SHOWREEL VIDEO
          </button>
        </div>
      </section>

      {/* 3-Column Feature row with green circle icons */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 text-left shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0 text-[#2fae4e]">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider">100% AUTHENTIC PRODUCTS</h4>
            <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
              Every gadget is audited, benchmarked and certified by Swoo Laboratories before listing.
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 text-left shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0 text-[#2fae4e]">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider">FAST SECURE SHIPPING</h4>
            <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
              Distributed regional warehouses guarantee arrival at your doorstep within 48 hours.
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 text-left shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0 text-[#2fae4e]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider">AFFORDABLE PRICE MATCH</h4>
            <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
              Direct-from-manufacturer supplies bypass middlemen markup to pass maximum savings to you.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="bg-white border border-gray-200 rounded-2xl overflow-hidden mb-12 shadow-sm">
        <div className="p-6 md:p-8">
          <h3 className="heading-display text-sm font-black uppercase tracking-widest text-[#1a1a1a] mb-3">
            OUR MISSION AND VISION
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed max-w-2xl mb-6">
            We aim to build the world’s most transparent, convenient, and reliable online electronics retail network. By utilizing machine-learning logistics and rigid tech testing audits, we make sure quality isn’t a premium variable — it is the default standard.
          </p>
        </div>

        <div className="h-64 relative flex items-center justify-center text-white">
          <img
            src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=1200&auto=format&fit=crop&q=80"
            alt="Aerial City"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-emerald-950/40" />
          <div className="relative z-10 text-center max-w-md p-4">
            <h4 className="text-lg font-black tracking-wide">Synchronized across 725+ physical spaces.</h4>
            <p className="text-xs text-green-100 mt-2 font-medium">Headquartered in Manhattan with physical franchise pickup hubs on five continents.</p>
          </div>
        </div>
      </section>

      {/* Year-by-year timeline */}
      <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8">
        <h3 className="heading-display text-sm font-black uppercase tracking-widest text-[#1a1a1a] mb-6">
          FROM A RETAIL STORE TO THE GLOBAL CHAIN OF STORES
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { year: '1997', title: 'The Manhattan Garage', desc: 'Swoo founded by Jonathan Swoo in a small workshop repairing PC boards.' },
            { year: '2005', title: 'West Coast Expansion', desc: 'Opened 15 physical computer parts branches across California and Oregon.' },
            { year: '2012', title: 'The Online Marketplace launch', desc: 'Launched Swoo Tech Web version 1.0, connecting certified external tech sellers.' },
            { year: '2019', title: 'Worldwide Logistics Sync', desc: 'Constructed major automated fulfillment centers in New York, London, and Tokyo.' },
            { year: '2023', title: 'Avenue of Swoo Elite v4', desc: 'Completed multi-page web platform and premium delivery boxes upgrade.' }
          ].map((item, idx) => (
            <div key={idx} className="flex gap-4 border-l-2 border-[#2fae4e] pl-4">
              <span className="text-xl font-extrabold text-[#2fae4e] tracking-tight">{item.year}</span>
              <div>
                <h4 className="font-extrabold text-xs text-gray-900 uppercase">{item.title}</h4>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Team Grid */}
      <section className="mb-12">
        <h3 className="heading-display text-sm font-black uppercase tracking-widest text-[#1a1a1a] mb-6 text-center">
          SWOO CORPORATE LEADERSHIPS
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {teamMembers.map((member) => (
            <div key={member.name} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-100 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-3.5 text-center">
                <h4 className="font-extrabold text-xs text-gray-900">{member.name}</h4>
                <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">{member.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom green membership banner */}
      <section className="mt-8">
        <div className="bg-emerald-800 text-white py-4 px-6 rounded-xl text-center text-xs font-semibold tracking-wide flex flex-col sm:flex-row items-center justify-center gap-2 shadow-sm">
          <span>⭐ SWOO MEMBERS GET FREE SHIPPING ON EVERY GADGET WITH NO ORDER THRESHOLD!</span>
          <button onClick={() => onNavigate('register')} className="underline hover:text-amber-200 cursor-pointer">
            Activate Your Free Trial!
          </button>
        </div>
      </section>

    </div>
  );
}
