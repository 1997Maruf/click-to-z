import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Check,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  ShieldCheck
} from 'lucide-react';

export default function ContactPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('United States (US)');
  const [subject, setSubject] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [msgSent, setMsgSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !msg.trim()) {
      setSubmitError('First name, email, and message content are required.');
      return;
    }

    setLoading(true);
    setSubmitError('');
    setMsgSent(false);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          country,
          subject,
          message: msg
        })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setMsgSent(true);
        setFirstName('');
        setLastName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMsg('');
        setTimeout(() => setMsgSent(false), 8000);
      } else {
        setSubmitError(data.error || 'Failed to transmit message.');
      }
    } catch (err: any) {
      console.error('Contact submit error:', err);
      setSubmitError('Failed to send. Please check your connection or try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans text-left animate-fade-in">
      
      {/* Title */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="heading-display text-2xl md:text-3xl font-black text-gray-900 uppercase">
          READY TO WORK WITH US
        </h1>
        <p className="text-xs text-gray-500 mt-1 font-semibold">
          Contact us for all your questions, opinions, bulk tech purchase quotes or device benchmark requests.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
        
        {/* Left: Contact Form */}
        <div className="lg:col-span-8 bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
          <h3 className="font-black text-xs text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-3 mb-6">
            SEND US A SERVICE MESSAGE
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* First / Last */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">First Name *</label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="John"
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#2fae4e]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Last Name *</label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Doe"
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#2fae4e]"
                />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john.doe@gmail.com"
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#2fae4e]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Phone Number (Optional)</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(123) 456-7890"
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#2fae4e]"
                />
              </div>
            </div>

            {/* Country / Subject */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Country/Region *</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white"
                >
                  <option>United States (US)</option>
                  <option>United Kingdom (UK)</option>
                  <option>Canada</option>
                  <option>Germany</option>
                  <option>Bangladesh</option>
                  <option>India</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Subject (Optional)</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Bulk Discount Quote"
                  className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#2fae4e]"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">Your Message *</label>
              <textarea
                required
                rows={5}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Write your tech questions or specific account query here..."
                className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#2fae4e]"
              />
            </div>

            {/* Newsletter and Terms check */}
            <label className="flex items-start gap-2 cursor-pointer py-1 text-xs text-gray-500 font-semibold leading-normal">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-[#2fae4e] focus:ring-[#2fae4e] rounded mt-0.5" />
              <span>
                I agree to the Swoo Tech <a href="#" className="text-[#2fae4e] hover:underline">Terms & Conditions</a> and consent to receiving newsletter flash deals.
              </span>
            </label>

            {/* Submit button */}
            <button
              id="contact-send-msg-btn"
              type="submit"
              disabled={loading}
              className="bg-[#2fae4e] hover:bg-[#228b3c] disabled:bg-gray-400 text-white text-xs font-bold uppercase py-3 px-6 rounded-xl flex items-center justify-center gap-1.5 shadow transition-colors cursor-pointer w-max self-start"
            >
              <Send className="w-3.5 h-3.5 animate-pulse" />
              {loading ? 'TRANSMITTING...' : 'SEND MESSAGE'}
            </button>

            {submitError && (
              <span className="text-xs text-red-600 font-bold flex items-center gap-1.5 mt-2 bg-red-50 p-3 rounded-lg border border-red-100 animate-fade-in">
                {submitError}
              </span>
            )}

            {msgSent && (
              <span className="text-xs text-[#2fae4e] font-bold flex items-center gap-1.5 mt-2 bg-green-50 p-3 rounded-lg border border-green-100 animate-fade-in">
                <Check className="w-4 h-4 stroke-[3]" />
                Message transmitted successfully! Notification sent directly to mdmarufmeze@gmail.com and stored securely.
              </span>
            )}
          </form>
        </div>

        {/* Right: Info Card */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 shadow-inner">
          <div className="flex flex-col gap-6 text-left">
            {/* US Headquarter */}
            <div>
              <span className="bg-zinc-900 text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded shadow-sm">
                UNITED STATES (HEADQUARTERS)
              </span>
              <div className="flex flex-col gap-2.5 mt-3 text-xs text-gray-600 font-semibold">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#2fae4e] flex-shrink-0" />
                  <span>456 Swoo Avenue, Manhattan West, Manhattan Beach, CA 90266</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#2fae4e] flex-shrink-0" />
                  <span>(025) 3886 25 16</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#2fae4e] flex-shrink-0" />
                  <span>support-us@swootechmart.com</span>
                </div>
              </div>
            </div>

            {/* UK branch */}
            <div>
              <span className="bg-[#2fae4e] text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded shadow-sm">
                UNITED KINGDOM (BRANCH)
              </span>
              <div className="flex flex-col gap-2.5 mt-3 text-xs text-gray-600 font-semibold">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#2fae4e] flex-shrink-0" />
                  <span>102 Tech Court, London Shoreditch, London EC1A 1BB</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#2fae4e] flex-shrink-0" />
                  <span>+44 20 7946 0912</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#2fae4e] flex-shrink-0" />
                  <span>london@swootechmart.com</span>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div>
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Connect Socially</h4>
              <div className="flex items-center gap-2.5">
                <a href="#" className="p-2 rounded-lg bg-white border border-gray-100 hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors">
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a href="#" className="p-2 rounded-lg bg-white border border-gray-100 hover:bg-sky-50 text-gray-400 hover:text-sky-500 transition-colors">
                  <Twitter className="w-3.5 h-3.5" />
                </a>
                <a href="#" className="p-2 rounded-lg bg-white border border-gray-100 hover:bg-pink-50 text-gray-400 hover:text-pink-600 transition-colors">
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a href="#" className="p-2 rounded-lg bg-white border border-gray-100 hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
                  <Youtube className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Photo */}
          <div className="rounded-xl overflow-hidden shadow-sm h-32 relative mt-6">
            <img
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80"
              alt="Workspace Typing"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
        </div>
      </div>

      {/* Bottom map mockup */}
      <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <h3 className="heading-display text-xs font-black uppercase tracking-widest text-gray-900 mb-4">
          FIND US ON GOOGLE MAP
        </h3>

        {/* Map mockup canvas */}
        <div className="bg-slate-100 rounded-xl h-72 relative overflow-hidden flex items-center justify-center border border-gray-200">
          {/* Schematic SVG Grid lines */}
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#ccc_1px,transparent_1px),linear-gradient(to_bottom,#ccc_1px,transparent_1px)] bg-[size:40px_40px]" />
          
          {/* Aesthetic map shapes */}
          <div className="w-20 h-20 bg-emerald-200/40 rounded-full blur-xl absolute top-10 left-1/4" />
          <div className="w-36 h-28 bg-emerald-300/20 rounded-full blur-2xl absolute bottom-5 right-1/4" />
          <div className="w-full h-4 bg-sky-200/50 absolute top-1/2 transform -translate-y-1/2 rotate-6 skew-y-3 shadow-inner border-y border-sky-300/30" />

          {/* Location Pin Card */}
          <div className="relative z-10 bg-white border border-gray-200 rounded-xl p-4 shadow-xl flex items-start gap-3 max-w-sm transform -translate-y-4 animate-bounce duration-1000">
            <div className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center flex-shrink-0 animate-pulse">
              <MapPin className="w-4 h-4 fill-red-500" />
            </div>
            <div className="text-left text-xs">
              <h5 className="font-extrabold text-gray-900 uppercase">SWOO MART HQ</h5>
              <p className="text-[10px] text-gray-500 mt-0.5">456 Swoo Ave, Manhattan Beach, CA</p>
              <span className="text-[10px] text-[#2fae4e] font-bold block mt-1">OPEN NOW · Closes 9:00 PM</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
