import React, { createContext, useContext, useState, useEffect } from 'react';

export type LanguageCode = string;

export const translations: Record<string, Record<string, string>> = {
  Eng: {
    // Top Bar
    sellOnSwoo: "Sell on Swoo",
    orderTracking: "Order Tracking",
    currency: "USD",
    language: "Eng",
    
    // Header
    searchPlaceholder: "Search for products...",
    allCategories: "All Categories",
    signIn: "Sign In",
    myAccount: "My Account",
    myCart: "My Cart",
    subtotal: "Subtotal",
    viewCart: "View Cart",
    checkout: "Checkout",
    hotline: "Hotline",
    phone: "1-800-555-0199",
    
    // Navigation
    home: "Home",
    shop: "Shop",
    about: "About",
    contact: "Contact",
    trackOrder: "Track Order",
    
    // Homepage
    dealsOfTheDay: "DEALS OF THE DAY",
    topCellphonesTablets: "TOP GADGETS & FANS",
    bestLaptopsComputers: "LIFESTYLE & GIFTS",
    bestSellers: "Best Sellers",
    newArrivals: "New Arrivals",
    trending: "Trending",
    specialOffers: "Special Offers",
    freeShipping: "FREE SHIPPING",
    freeGift: "FREE GIFT",
    sold: "Sold",
    stock: "Stock",
    shopDeals: "SHOP DEALS",
    discoverNow: "DISCOVER NOW",
    addToCart: "Add to Cart",
    addedToCart: "Added",
    wishlist: "Wishlist",
    reviews: "Reviews",
    save: "SAVE",
    proConsole: "PREMIUM SELECTION",
    workPlay: "LIFESTYLE DECOR",
    
    // Sidebar & Filters
    filters: "Filters",
    clearAll: "Clear All",
    price: "Price",
    brand: "Brand",
    rating: "Rating",
    color: "Color",
    screenSize: "Screen Size",
    memory: "Memory",
    condition: "Condition",
    
    // Product detail & Cart
    availability: "Availability",
    inStock: "In Stock",
    outOfStock: "Out Of Stock",
    sku: "SKU",
    category: "Category",
    tags: "Tags",
    description: "Description",
    specifications: "Specifications",
    customerReviews: "Customer Reviews",
    writeReview: "Write a Review",
    relatedProducts: "Related Products",
    quantity: "Quantity",
    
    // Auth & Generic
    login: "Login",
    register: "Register",
    logout: "Logout",
    emailAddress: "Email Address",
    password: "Password",
    name: "Name",
    welcomeBack: "Welcome Back",
    createAccount: "Create Account",

    // Custom categories & brands
    "Mini Fan": "Mini Fan",
    "Jewelry Set": "Jewelry Set",
    "Earrings": "Earrings",
    "Jewelry Combo": "Jewelry Combo",
    "Finger Ring": "Finger Ring",
    "Bangles": "Bangles",
    "Earphones": "Earphones",
    "Gift Packs": "Gift Packs",
    "T-Shirt": "T-Shirt",
    "Unisex Attar": "Unisex Attar",
    "Love Pillow": "Love Pillow",
    "PREMIUM GADGETS": "PREMIUM GADGETS",
    "LUXURY JEWELRY": "LUXURY JEWELRY",
    "LIFESTYLE & GIFTS": "LIFESTYLE & GIFTS",
    "FEATURED BRANDS": "FEATURED BRANDS",
    "TOP CATEGORIES": "TOP CATEGORIES",
    "BRAND NEW FOR YOU": "BRAND NEW FOR YOU",
    "BEST SELLER": "BEST SELLER",
    "NEW IN": "NEW IN",
    "POPULAR": "POPULAR",
    "PRODUCTS": "PRODUCTS",
    "VIEW ALL PRODUCTS": "VIEW ALL PRODUCTS",
    "FREE SHIPPING OVER $199": "FREE SHIPPING OVER $199",
    "30 DAYS MONEY BACK": "30 DAYS MONEY BACK",
    "100% SECURE PAYMENT": "100% SECURE PAYMENT",
    "SWOO MENU": "SWOO MENU",
    "SHOP CATEGORIES": "SHOP CATEGORIES"
  },
  Bng: {
    // Top Bar
    sellOnSwoo: "Swoo-তে বিক্রি করুন",
    orderTracking: "অর্ডার ট্র্যাকিং",
    currency: "BDT",
    language: "বাংলা",
    
    // Header
    searchPlaceholder: "পণ্য খুঁজুন...",
    allCategories: "সব ক্যাটাগরি",
    signIn: "লগইন করুন",
    myAccount: "আমার অ্যাকাউন্ট",
    myCart: "আমার কার্ট",
    subtotal: "উপমোট",
    viewCart: "কার্ট দেখুন",
    checkout: "চেকআউট",
    hotline: "হটলাইন",
    phone: "১-৮০০-৫৫৫-০১৯৯",
    
    // Navigation
    home: "হোম",
    shop: "শপ",
    about: "আমাদের সম্পর্কে",
    contact: "যোগাযোগ",
    trackOrder: "অর্ডার ট্র্যাক",
    
    // Homepage
    dealsOfTheDay: "আজকের সেরা অফার",
    topCellphonesTablets: "সেরা গ্যাজেটস ও মিনি ফ্যান",
    bestLaptopsComputers: "লাইফস্টাইল ও উপহারসামগ্রী",
    bestSellers: "সবচেয়ে বেশি বিক্রিত",
    newArrivals: "নতুন পণ্য",
    trending: "চলতি ট্রেন্ড",
    specialOffers: "বিশেষ অফার",
    freeShipping: "ফ্রি ডেলিভারি",
    freeGift: "ফ্রি গিফট",
    sold: "বিক্রি হয়েছে",
    stock: "স্টকে আছে",
    shopDeals: "অফার দেখুন",
    discoverNow: "এখনই জানুন",
    addToCart: "কার্টে যোগ করুন",
    addedToCart: "যুক্ত করা হয়েছে",
    wishlist: "পছন্দের তালিকা",
    reviews: "রিভিউ",
    save: "সঞ্চয়",
    proConsole: "প্রিমিয়াম কালেকশন",
    workPlay: "লাইফস্টাইল ডেকোর",
    
    // Sidebar & Filters
    filters: "ফিল্টারসমূহ",
    clearAll: "সব মুছুন",
    price: "মূল্য",
    brand: "ব্র্যান্ড",
    rating: "রেটিং",
    color: "রঙ",
    screenSize: "স্ক্রিন সাইজ",
    memory: "মেমোরি",
    condition: "অবস্থা",
    
    // Product detail & Cart
    availability: "উপস্থিতি",
    inStock: "স্টকে আছে",
    outOfStock: "স্টকে নেই",
    sku: "এসকিউ (SKU)",
    category: "ক্যাটাগরি",
    tags: "ট্যাগসমূহ",
    description: "বিবরণ",
    specifications: "বৈশিষ্ট্যসমূহ",
    customerReviews: "গ্রাহক রিভিউ",
    writeReview: "রিভিউ লিখুন",
    relatedProducts: "সম্পর্কিত পণ্য",
    quantity: "পরিমাণ",
    
    // Auth & Generic
    login: "লগইন",
    register: "নিবন্ধন",
    logout: "লগআউট",
    emailAddress: "ইমেইল ঠিকানা",
    password: "পাসওয়ার্ড",
    name: "নাম",
    welcomeBack: "স্বাগতম",
    createAccount: "অ্যাকাউন্ট তৈরি করুন",

    // Custom categories & brands
    "Mini Fan": "মিনি ফ্যান",
    "Jewelry Set": "জুয়েলারি সেট",
    "Earrings": "কানের দুল",
    "Jewelry Combo": "জুয়েলারি কম্বো",
    "Finger Ring": "আংটি",
    "Bangles": "চুড়ি",
    "Earphones": "ইয়ারফোন",
    "Gift Packs": "গিফট প্যাক",
    "T-Shirt": "টি-শার্ট",
    "Unisex Attar": "আতর (Unisex)",
    "Love Pillow": "লাভ পিলো",
    "PREMIUM GADGETS": "প্রিমিয়াম গ্যাজেটস",
    "LUXURY JEWELRY": "লাক্সারি জুয়েলারি",
    "LIFESTYLE & GIFTS": "লাইফস্টাইল ও উপহার",
    "FEATURED BRANDS": "সেরা ব্র্যান্ডসমূহ",
    "TOP CATEGORIES": "শীর্ষ ক্যাটাগরি",
    "BRAND NEW FOR YOU": "আপনার জন্য নতুন পণ্য",
    "BEST SELLER": "সেরা বিক্রেতা",
    "NEW IN": "নতুন এসেছে",
    "POPULAR": "জনপ্রিয়",
    "PRODUCTS": "পণ্যসমূহ",
    "VIEW ALL PRODUCTS": "সব পণ্য দেখুন",
    "FREE SHIPPING OVER $199": "৳ ১৯৯ এর উপরে ফ্রি শিপিং",
    "30 DAYS MONEY BACK": "৩০ দিনের মানি ব্যাক গ্যারান্টি",
    "100% SECURE PAYMENT": "১০০% নিরাপদ পেমেন্ট",
    "SWOO MENU": "Swoo মেনু",
    "SHOP CATEGORIES": "শপ ক্যাটাগরি"
  },
  Esp: {
    // Top Bar
    sellOnSwoo: "Vender en Swoo",
    orderTracking: "Seguimiento de Pedido",
    currency: "EUR",
    language: "Esp",
    
    // Header
    searchPlaceholder: "Buscar productos...",
    allCategories: "Categorías",
    signIn: "Iniciar Sesión",
    myAccount: "Mi Cuenta",
    myCart: "Mi Carrito",
    subtotal: "Subtotal",
    viewCart: "Ver Carrito",
    checkout: "Pagar",
    hotline: "Línea Directa",
    phone: "1-800-555-0199",
    
    // Navigation
    home: "Inicio",
    shop: "Tienda",
    about: "Nosotros",
    contact: "Contacto",
    trackOrder: "Rastrear Pedido",
    
    // Homepage
    dealsOfTheDay: "OFERTAS DEL DÍA",
    topCellphonesTablets: "GADGETS Y MINI VENTILADORES",
    bestLaptopsComputers: "ESTILO DE VIDA Y REGALOS",
    bestSellers: "Más Vendidos",
    newArrivals: "Novedades",
    trending: "Tendencias",
    specialOffers: "Ofertas Especiales",
    freeShipping: "ENVÍO GRATIS",
    freeGift: "REGALO GRATIS",
    sold: "Vendidos",
    stock: "Disponibles",
    shopDeals: "VER OFERTAS",
    discoverNow: "DESCUBRIR",
    addToCart: "Añadir al Carrito",
    addedToCart: "Añadido",
    wishlist: "Favoritos",
    reviews: "Reseñas",
    save: "AHORRA",
    proConsole: "SELECCIÓN PREMIUM",
    workPlay: "DECORACIÓN DE ESTILO DE VIDA",
    
    // Sidebar & Filters
    filters: "Filtros",
    clearAll: "Limpiar Todo",
    price: "Precio",
    brand: "Marca",
    rating: "Valoración",
    color: "Color",
    screenSize: "Pantalla",
    memory: "Memoria",
    condition: "Estado",
    
    // Product detail & Cart
    availability: "Disponibilidad",
    inStock: "En Stock",
    outOfStock: "Agotado",
    sku: "SKU",
    category: "Categoría",
    tags: "Etiquetas",
    description: "Descripción",
    specifications: "Especificaciones",
    customerReviews: "Opiniones",
    writeReview: "Escribir Opinión",
    relatedProducts: "Productos Relacionados",
    quantity: "Cantidad",
    
    // Auth & Generic
    login: "Entrar",
    register: "Registrarse",
    logout: "Salir",
    emailAddress: "Correo Electrónico",
    password: "Contraseña",
    name: "Nombre",
    welcomeBack: "Bienvenido",
    createAccount: "Crear Cuenta",

    // Custom categories & brands
    "Mini Fan": "Mini Ventilador",
    "Jewelry Set": "Juego de Joyas",
    "Earrings": "Pendientes",
    "Jewelry Combo": "Combo de Joyas",
    "Finger Ring": "Anillo de Dedo",
    "Bangles": "Pulseras",
    "Earphones": "Auriculares",
    "Gift Packs": "Paquetes de Regalo",
    "T-Shirt": "Camiseta",
    "Unisex Attar": "Perfume Unisex",
    "Love Pillow": "Almohada de Amor",
    "PREMIUM GADGETS": "GADGETS PREMIUM",
    "LUXURY JEWELRY": "JOYERÍA DE LUJO",
    "LIFESTYLE & GIFTS": "ESTILO DE VIDA Y REGALOS",
    "FEATURED BRANDS": "MARCAS DESTACADAS",
    "TOP CATEGORIES": "MEJORES CATEGORÍAS",
    "BRAND NEW FOR YOU": "NUEVO PARA TI",
    "BEST SELLER": "MÁS VENDIDO",
    "NEW IN": "NUEVO IN",
    "POPULAR": "POPULAR",
    "PRODUCTS": "PRODUCTOS",
    "VIEW ALL PRODUCTS": "VER TODOS LOS PRODUCTOS",
    "FREE SHIPPING OVER $199": "ENVÍO GRATUITO SOBRE $199",
    "30 DAYS MONEY BACK": "30 DÍAS DE GARANTÍA",
    "100% SECURE PAYMENT": "PAGO 100% SEGURO",
    "SWOO MENU": "MENÚ SWOO",
    "SHOP CATEGORIES": "CATEGORÍAS DE TIENDA"
  },
  Ger: {
    // Top Bar
    sellOnSwoo: "Auf Swoo verkaufen",
    orderTracking: "Bestellverfolgung",
    currency: "EUR",
    language: "Ger",
    
    // Header
    searchPlaceholder: "Produkte suchen...",
    allCategories: "Kategorien",
    signIn: "Anmelden",
    myAccount: "Mein Konto",
    myCart: "Mein Warenkorb",
    subtotal: "Zwischensumme",
    viewCart: "Warenkorb anzeigen",
    checkout: "Kasse",
    hotline: "Hotline",
    phone: "1-800-555-0199",
    
    // Navigation
    home: "Startseite",
    shop: "Shop",
    about: "Über uns",
    contact: "Kontakt",
    trackOrder: "Bestellung verfolgen",
    
    // Homepage
    dealsOfTheDay: "ANGEBOTE DES TAGES",
    topCellphonesTablets: "GADGETS & MINI VENTILATOREN",
    bestLaptopsComputers: "LIFESTYLE & GESCHENKE",
    bestSellers: "Bestseller",
    newArrivals: "Neuheiten",
    trending: "Beliebt",
    specialOffers: "Sonderangebote",
    freeShipping: "GRATIS VERSAND",
    freeGift: "GRATIS GESCHENK",
    sold: "Verkauft",
    stock: "Lagerbestand",
    shopDeals: "DEALS ANSEHEN",
    discoverNow: "JETZT ENTDECKEN",
    addToCart: "In den Warenkorb",
    addedToCart: "Hinzugefügt",
    wishlist: "Wunschzettel",
    reviews: "Bewertungen",
    save: "SPAREN",
    proConsole: "PREMIUM AUSWAHL",
    workPlay: "LIFESTYLE DEKOR",
    
    // Sidebar & Filters
    filters: "Filter",
    clearAll: "Alle löschen",
    price: "Preis",
    brand: "Marke",
    rating: "Bewertung",
    color: "Farbe",
    screenSize: "Displaygröße",
    memory: "Speicher",
    condition: "Zustand",
    
    // Product detail & Cart
    availability: "Verfügbarkeit",
    inStock: "Auf Lager",
    outOfStock: "Nicht vorrätig",
    sku: "SKU",
    category: "Kategorie",
    tags: "Tags",
    description: "Beschreibung",
    specifications: "Spezifikationen",
    customerReviews: "Bewertungen",
    writeReview: "Bewertung schreiben",
    relatedProducts: "Ähnliche Produkte",
    quantity: "Menge",
    
    // Auth & Generic
    login: "Einloggen",
    register: "Registrieren",
    logout: "Ausloggen",
    emailAddress: "E-Mail-Adresse",
    password: "Passwort",
    name: "Name",
    welcomeBack: "Willkommen zurück",
    createAccount: "Konto erstellen",

    // Custom categories & brands
    "Mini Fan": "Mini-Ventilator",
    "Jewelry Set": "Schmuckset",
    "Earrings": "Ohrringe",
    "Jewelry Combo": "Schmuck-Kombi",
    "Finger Ring": "Fingerring",
    "Bangles": "Armreifen",
    "Earphones": "Kopfhörer",
    "Gift Packs": "Geschenkpackungen",
    "T-Shirt": "T-Shirt",
    "Unisex Attar": "Unisex-Attar",
    "Love Pillow": "Liebeskissen",
    "PREMIUM GADGETS": "PREMIUM-GADGETS",
    "LUXURY JEWELRY": "LUXUS-SCHMUCK",
    "LIFESTYLE & GIFTS": "LIFESTYLE & GESCHENKE",
    "FEATURED BRANDS": "BELIEBTE MARKEN",
    "TOP CATEGORIES": "TOP-KATEGORIEN",
    "BRAND NEW FOR YOU": "BRANDNEU FÜR DICH",
    "BEST SELLER": "BESTSELLER",
    "NEW IN": "NEU EINGETROFFEN",
    "POPULAR": "BELIEBT",
    "PRODUCTS": "PRODUKTE",
    "VIEW ALL PRODUCTS": "ALLE PRODUKTE ANSEHEN",
    "FREE SHIPPING OVER $199": "KOSTENLOSER VERSAND AB 199$",
    "30 DAYS MONEY BACK": "30 TAGE GELD-ZURÜCK",
    "100% SECURE PAYMENT": "100% SICHERE ZAHLUNG",
    "SWOO MENU": "SWOO-MENÜ",
    "SHOP CATEGORIES": "SHOP-KATEGORIEN"
  }
};

export interface LanguageOption {
  code: string;
  name: string;
  flag: string;
}

export const ALL_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  { code: 'pl', name: 'Polski', flag: '🇵🇱' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'sv', name: 'Svenska', flag: '🇸🇪' },
  { code: 'no', name: 'Norsk', flag: '🇳🇴' },
  { code: 'da', name: 'Dansk', flag: '🇩🇰' },
  { code: 'fi', name: 'Suomi', flag: '🇫🇮' },
  { code: 'el', name: 'Ελληνικά', flag: '🇬🇷' },
  { code: 'he', name: 'עברית', flag: '🇮🇱' },
  { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'ms', name: 'Bahasa Melayu', flag: '🇲🇾' },
  { code: 'th', name: 'ไทย', flag: '🇹🇭' },
  { code: 'uk', name: 'Українська', flag: '🇺🇦' },
  { code: 'cs', name: 'Čeština', flag: '🇨🇿' },
  { code: 'hu', name: 'Magyar', flag: '🇭🇺' },
  { code: 'ro', name: 'Română', flag: '🇷🇴' },
  { code: 'fa', name: 'فارسی', flag: '🇮🇷' },
  { code: 'ur', name: 'اردو', flag: '🇵🇰' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇵🇰' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'sw', name: 'Kiswahili', flag: '🇰🇪' },
  { code: 'tl', name: 'Tagalog', flag: '🇵🇭' },
  { code: 'bg', name: 'Български', flag: '🇧🇬' },
  { code: 'hr', name: 'Hrvatski', flag: '🇭🇷' },
  { code: 'sr', name: 'Српски', flag: '🇷🇸' },
  { code: 'sk', name: 'Slovenčina', flag: '🇸🇰' },
  { code: 'sl', name: 'Slovenščina', flag: '🇸🇮' },
  { code: 'lt', name: 'Lietuvių', flag: '🇱🇹' },
  { code: 'lv', name: 'Latviešu', flag: '🇱🇻' },
  { code: 'et', name: 'Eesti', flag: '🇪🇪' }
];

const mapToLegacyCode = (code: string): string => {
  const clean = code.toLowerCase();
  if (clean === 'en' || clean === 'eng') return 'Eng';
  if (clean === 'bn' || clean === 'bng') return 'Bng';
  if (clean === 'es' || clean === 'esp') return 'Esp';
  if (clean === 'de' || clean === 'ger') return 'Ger';
  return 'Eng'; // Fallback to English
};

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('swoo_language');
    if (saved) {
      if (saved === 'Eng') return 'en';
      if (saved === 'Bng') return 'bn';
      if (saved === 'Esp') return 'es';
      if (saved === 'Ger') return 'de';
      return saved;
    }
    return 'en';
  });

  // Inject Google Translate script dynamically and style override to hide Google Translate's banner
  useEffect(() => {
    // Inject Custom Styles to hide Google Translate Bar and Hover Tooltips completely
    const style = document.createElement('style');
    style.innerHTML = `
      /* Hide Google Translate top bar and banners */
      iframe.goog-te-banner-frame,
      .goog-te-banner-frame,
      .goog-te-banner,
      #goog-gt-tt,
      .goog-te-balloon-frame {
        display: none !important;
        visibility: hidden !important;
      }
      body {
        top: 0 !important;
      }
      /* Prevent google from highlighting translated elements on hover */
      font {
        background-color: transparent !important;
        box-shadow: none !important;
      }
    `;
    document.head.appendChild(style);

    // Set translation callback on window
    (window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement({
        pageLanguage: 'en',
        layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
      }, 'google_translate_element');
    };

    // Load google translate widget script
    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.type = 'text/javascript';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      document.body.appendChild(script);
    }
  }, []);

  // Periodically check and synchronize Google Translate dropdown with our react state
  useEffect(() => {
    if (!language) return;
    
    let attempts = 0;
    const maxAttempts = 100; // 10 seconds maximum
    
    const interval = setInterval(() => {
      attempts++;
      const selectEl = document.querySelector('.goog-te-combo') as HTMLSelectElement;
      if (selectEl) {
        const targetValue = language.toLowerCase();
        let optionToSelect = '';
        
        // Find best option matching targetValue (e.g., 'en' might be '' or 'en')
        const options = Array.from(selectEl.options);
        const match = options.find(opt => opt.value === targetValue);
        if (match) {
          optionToSelect = targetValue;
        } else if (targetValue === 'en') {
          // Fallback for English, often empty string in Google Translate
          const emptyOpt = options.find(opt => opt.value === '');
          if (emptyOpt) {
            optionToSelect = '';
          }
        }
        
        if (optionToSelect !== undefined && selectEl.value !== optionToSelect) {
          selectEl.value = optionToSelect;
          selectEl.dispatchEvent(new Event('change'));
          clearInterval(interval);
        } else if (selectEl.value === optionToSelect) {
          // Already synchronized
          clearInterval(interval);
        }
      }
      
      if (attempts >= maxAttempts) {
        clearInterval(interval);
      }
    }, 100);
    
    return () => clearInterval(interval);
  }, [language]);

  const setLanguage = (lang: LanguageCode) => {
    let normalized = lang;
    if (lang === 'Eng') normalized = 'en';
    else if (lang === 'Bng') normalized = 'bn';
    else if (lang === 'Esp') normalized = 'es';
    else if (lang === 'Ger') normalized = 'de';

    setLanguageState(normalized);
    localStorage.setItem('swoo_language', normalized);

    // Clear existing conflicting googtrans cookies
    const domains = [
      '',
      window.location.hostname,
      `.${window.location.hostname}`,
      `.${window.location.hostname.replace(/^www\./, '')}`
    ];
    
    domains.forEach(domain => {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/${domainAttr}; SameSite=None; Secure;`;
    });

    // Set cookie for Google Translate
    const cookieValue = `/en/${normalized.toLowerCase()}`;
    document.cookie = `googtrans=${cookieValue}; path=/; SameSite=None; Secure;`;
    document.cookie = `googtrans=${cookieValue}; path=/; domain=${window.location.hostname}; SameSite=None; Secure;`;
    document.cookie = `googtrans=${cookieValue}; path=/; domain=.${window.location.hostname.replace(/^www\./, '')}; SameSite=None; Secure;`;

    // Try programmatically triggering google translate dropdown combo immediately
    const selectEl = document.querySelector('.goog-te-combo') as HTMLSelectElement;
    if (selectEl) {
      let optionToSelect = normalized.toLowerCase();
      const options = Array.from(selectEl.options);
      const match = options.find(opt => opt.value === optionToSelect);
      if (!match && optionToSelect === 'en') {
        const emptyOpt = options.find(opt => opt.value === '');
        if (emptyOpt) {
          optionToSelect = '';
        }
      }
      selectEl.value = optionToSelect;
      selectEl.dispatchEvent(new Event('change'));
    }

    // Reload the page to ensure all React components and hardcoded text are translated cleanly from scratch
    setTimeout(() => {
      window.location.reload();
    }, 150);
  };

  const t = (key: string): string => {
    const legacyCode = mapToLegacyCode(language);
    const translated = translations[legacyCode]?.[key] || translations['Eng']?.[key] || key;
    return translated;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
      <div 
        id="google_translate_element" 
        style={{ 
          opacity: 0, 
          position: 'absolute', 
          top: '-9999px', 
          left: '-9999px', 
          width: '1px', 
          height: '1px', 
          overflow: 'hidden', 
          pointerEvents: 'none' 
        }} 
      />
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
}
