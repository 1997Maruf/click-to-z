import { useState, useEffect } from 'react';
import { Search, Star, Trash2, X } from 'lucide-react';
import { FilterState, Product } from '../types';

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  products: Product[];
  onResetAll: () => void;
  onSelectPromo: () => void;
}

export default function FilterSidebar({
  filters,
  onFilterChange,
  products,
  onResetAll,
  onSelectPromo
}: FilterSidebarProps) {
  const [brandSearch, setBrandSearch] = useState('');
  const [minPrice, setMinPrice] = useState(filters.priceRange[0].toString());
  const [maxPrice, setMaxPrice] = useState(filters.priceRange[1].toString());

  // Sync min/max price state when parent filters change
  useEffect(() => {
    setMinPrice(filters.priceRange[0].toString());
    setMaxPrice(filters.priceRange[1].toString());
  }, [filters.priceRange]);

  // Calculate product counts per brand
  const getBrandCount = (brand: string) => {
    return products.filter((p) => p.brand.toLowerCase() === brand.toLowerCase()).length;
  };

  // Calculate product counts per category
  const getCategoryCount = (category: string) => {
    return products.filter((p) => p.category.toLowerCase() === category.toLowerCase()).length;
  };

  // Dynamic lists derived from active products in catalog
  const derivedCategories = Array.from(new Set(products.map((p) => p.category))).filter(Boolean);
  const CATEGORIES_LIST = derivedCategories.length > 0 
    ? derivedCategories.sort() 
    : ['Cell Phones', 'Laptops', 'Headphones', 'Cameras', 'Sounds', 'Monitors', 'Accessories'];

  const derivedBrands = Array.from(new Set(products.map((p) => p.brand))).filter(Boolean);
  const BRANDS_LIST = derivedBrands.length > 0
    ? derivedBrands.sort()
    : ['Silver-Tone', 'Luxury', 'Cute Kitty', 'Floral Pearl', 'Kids Choice'];
  const COLORS_LIST = [
    { name: 'Pink Crystal', hex: '#ffb6c1' },
    { name: 'Emerald Green', hex: '#0f766e' },
    { name: 'Blue Sapphire', hex: '#1d4ed8' },
    { name: 'Glowing Pink', hex: '#f472b6' },
    { name: 'Obsidian Black', hex: '#111111' },
    { name: 'Kitty Pink', hex: '#fda4af' },
    { name: 'Floral Pearl', hex: '#fbcfe8' },
    { name: 'Blue Butterfly', hex: '#60a5fa' }
  ];
  const SCREEN_SIZES: string[] = [];
  const MEMORIES_LIST: string[] = [];

  const toggleCategory = (cat: string) => {
    const isSelected = filters.categories.includes(cat);
    const updated = isSelected
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    onFilterChange({ ...filters, categories: updated });
  };

  const toggleBrand = (brand: string) => {
    const isSelected = filters.brands.includes(brand);
    const updated = isSelected
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onFilterChange({ ...filters, brands: updated });
  };

  const handlePriceGo = () => {
    const min = parseFloat(minPrice) || 0;
    const max = parseFloat(maxPrice) || 100000000;
    onFilterChange({ ...filters, priceRange: [min, max] });
  };

  const toggleRating = (rating: number) => {
    onFilterChange({ ...filters, rating: filters.rating === rating ? null : rating });
  };

  const toggleScreenSize = (size: string) => {
    const isSelected = filters.screenSizes.includes(size);
    const updated = isSelected
      ? filters.screenSizes.filter((s) => s !== size)
      : [...filters.screenSizes, size];
    onFilterChange({ ...filters, screenSizes: updated });
  };

  const toggleColor = (colorName: string) => {
    const isSelected = filters.colors.includes(colorName);
    const updated = isSelected
      ? filters.colors.filter((c) => c !== colorName)
      : [...filters.colors, colorName];
    onFilterChange({ ...filters, colors: updated });
  };

  const toggleMemory = (mem: string) => {
    const isSelected = filters.memories.includes(mem);
    const updated = isSelected
      ? filters.memories.filter((m) => m !== mem)
      : [...filters.memories, mem];
    onFilterChange({ ...filters, memories: updated });
  };

  const toggleCondition = (cond: string) => {
    const isSelected = filters.conditions.includes(cond);
    const updated = isSelected
      ? filters.conditions.filter((c) => c !== cond)
      : [...filters.conditions, cond];
    onFilterChange({ ...filters, conditions: updated });
  };

  // Check if any filter is active
  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.brands.length > 0 ||
    filters.priceRange[0] !== 0 ||
    filters.priceRange[1] !== 100000000 ||
    filters.rating !== null ||
    filters.screenSizes.length > 0 ||
    filters.colors.length > 0 ||
    filters.memories.length > 0 ||
    filters.conditions.length > 0;

  return (
    <div className="w-full flex flex-col gap-6 font-sans">
      {/* Reset Filter Box */}
      {hasActiveFilters && (
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-3">
            <h4 className="font-bold text-xs text-gray-900 uppercase">Active Filters</h4>
            <button
              onClick={onResetAll}
              className="text-[11px] text-red-600 font-semibold flex items-center gap-1 hover:underline cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset All
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {filters.categories.map((c) => (
              <span key={c} className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-[10px] font-semibold px-2 py-1 rounded">
                Category: {c}
                <X className="w-3 h-3 text-gray-400 hover:text-red-600 cursor-pointer" onClick={() => toggleCategory(c)} />
              </span>
            ))}
            {filters.brands.map((b) => (
              <span key={b} className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-[10px] font-semibold px-2 py-1 rounded">
                Brand: {b}
                <X className="w-3 h-3 text-gray-400 hover:text-red-600 cursor-pointer" onClick={() => toggleBrand(b)} />
              </span>
            ))}
            {(filters.priceRange[0] > 0 || filters.priceRange[1] < 100000000) && (
              <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-[10px] font-semibold px-2 py-1 rounded">
                Price: ${filters.priceRange[0]} - ${filters.priceRange[1]}
                <X className="w-3 h-3 text-gray-400 hover:text-red-600 cursor-pointer" onClick={() => onFilterChange({ ...filters, priceRange: [0, 100000000] })} />
              </span>
            )}
            {filters.rating !== null && (
              <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-[10px] font-semibold px-2 py-1 rounded">
                Rating: {filters.rating}★+
                <X className="w-3 h-3 text-gray-400 hover:text-red-600 cursor-pointer" onClick={() => onFilterChange({ ...filters, rating: null })} />
              </span>
            )}
            {filters.screenSizes.map((s) => (
              <span key={s} className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-[10px] font-semibold px-2 py-1 rounded">
                Size: {s}
                <X className="w-3 h-3 text-gray-400 hover:text-red-600 cursor-pointer" onClick={() => toggleScreenSize(s)} />
              </span>
            ))}
            {filters.colors.map((c) => (
              <span key={c} className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-[10px] font-semibold px-2 py-1 rounded">
                Color: {c}
                <X className="w-3 h-3 text-gray-400 hover:text-red-600 cursor-pointer" onClick={() => toggleColor(c)} />
              </span>
            ))}
            {filters.memories.map((m) => (
              <span key={m} className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-[10px] font-semibold px-2 py-1 rounded">
                Memory: {m}
                <X className="w-3 h-3 text-gray-400 hover:text-red-600 cursor-pointer" onClick={() => toggleMemory(m)} />
              </span>
            ))}
            {filters.conditions.map((c) => (
              <span key={c} className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-[10px] font-semibold px-2 py-1 rounded">
                Condition: {c}
                <X className="w-3 h-3 text-gray-400 hover:text-red-600 cursor-pointer" onClick={() => toggleCondition(c)} />
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Categories Accordion Card */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wide border-b border-gray-100 pb-3 mb-3">
          CATEGORIES
        </h4>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => onFilterChange({ ...filters, categories: [] })}
            className={`text-left text-xs font-semibold py-1 hover:text-[#2fae4e] transition-colors cursor-pointer ${
              filters.categories.length === 0 ? 'text-[#2fae4e]' : 'text-gray-700'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES_LIST.map((cat) => {
            const count = getCategoryCount(cat);
            return (
              <label key={cat} className="flex items-center justify-between text-xs text-gray-600 cursor-pointer hover:text-gray-900 py-1">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="w-3.5 h-3.5 border-gray-300 text-[#2fae4e] focus:ring-[#2fae4e] rounded"
                  />
                  <span className={filters.categories.includes(cat) ? 'text-[#2fae4e] font-semibold' : ''}>{cat}</span>
                </div>
                <span className="bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded text-[10px] font-medium">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Brands Filter */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wide border-b border-gray-100 pb-3 mb-3">
          BY BRANDS
        </h4>
        <div className="relative mb-3">
          <input
            type="text"
            placeholder="Search brand..."
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            className="w-full text-xs border border-gray-200 rounded-lg pl-8 pr-3 py-2 focus:outline-none focus:border-[#2fae4e]"
          />
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
        </div>
        <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-1">
          {BRANDS_LIST.filter((b) => b.toLowerCase().includes(brandSearch.toLowerCase())).map((brand) => {
            const count = getBrandCount(brand);
            return (
              <label key={brand} className="flex items-center justify-between text-xs text-gray-600 cursor-pointer hover:text-gray-900 py-1">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="w-3.5 h-3.5 border-gray-300 text-[#2fae4e] focus:ring-[#2fae4e] rounded"
                  />
                  <span className={filters.brands.includes(brand) ? 'text-[#2fae4e] font-semibold' : ''}>{brand}</span>
                </div>
                <span className="bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded text-[10px] font-medium">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Slider/Range */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wide border-b border-gray-100 pb-3 mb-3">
          BY PRICE
        </h4>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <span className="text-gray-400 absolute left-2 top-1.5 text-xs">$</span>
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-lg pl-5 pr-2 py-1.5 focus:outline-none focus:border-[#2fae4e]"
              />
            </div>
            <span className="text-gray-400 text-xs">-</span>
            <div className="relative flex-1">
              <span className="text-gray-400 absolute left-2 top-1.5 text-xs">$</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-lg pl-5 pr-2 py-1.5 focus:outline-none focus:border-[#2fae4e]"
              />
            </div>
            <button
              onClick={handlePriceGo}
              className="bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
            >
              GO
            </button>
          </div>
          <div className="text-[10px] text-gray-400">
            Current filter: <strong className="text-gray-700">${filters.priceRange[0]}</strong> to <strong className="text-gray-700">${filters.priceRange[1]}</strong>
          </div>
        </div>
      </div>

      {/* Ratings Filter */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wide border-b border-gray-100 pb-3 mb-3">
          BY RATING
        </h4>
        <div className="flex flex-col gap-2">
          {[5, 4, 3].map((stars) => (
            <button
              key={stars}
              onClick={() => toggleRating(stars)}
              className={`flex items-center justify-between text-xs py-1 text-left w-full hover:text-[#2fae4e] transition-colors cursor-pointer ${
                filters.rating === stars ? 'text-[#2fae4e] font-bold' : 'text-gray-600'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <input
                  type="radio"
                  checked={filters.rating === stars}
                  readOnly
                  className="w-3.5 h-3.5 border-gray-300 text-[#2fae4e] focus:ring-[#2fae4e]"
                />
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < stars ? 'fill-amber-400' : 'text-gray-200'}`} />
                  ))}
                </div>
                <span>& Up</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wide border-b border-gray-100 pb-3 mb-3">
          BY COLOR
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {COLORS_LIST.map((color) => {
            const isSelected = filters.colors.includes(color.name);
            return (
              <button
                key={color.name}
                onClick={() => toggleColor(color.name)}
                title={color.name}
                className={`flex flex-col items-center gap-1 p-1.5 rounded-lg border transition-all cursor-pointer ${
                  isSelected ? 'border-[#2fae4e] bg-green-50/20' : 'border-gray-100 hover:border-gray-300'
                }`}
              >
                <span
                  style={{ backgroundColor: color.hex }}
                  className={`w-4 h-4 rounded-full border border-gray-300 shadow-inner ${
                    isSelected ? 'ring-2 ring-[#2fae4e]' : ''
                  }`}
                />
                <span className="text-[9px] text-gray-500 font-medium">{color.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Promo Banner Card */}
      <div
        onClick={onSelectPromo}
        className="bg-black text-white rounded-2xl overflow-hidden shadow-md cursor-pointer relative group p-6 min-h-[220px] flex flex-col justify-between hover:shadow-lg transition-shadow"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/80 to-transparent z-0" />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-60 group-hover:opacity-85 transition-opacity z-0">
          <img
            src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&auto=format&fit=crop&q=80"
            alt="Promo Sapphire"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-right"
          />
        </div>

        <div className="relative z-10">
          <span className="bg-amber-400 text-black text-[9px] font-extrabold uppercase px-2 py-0.5 rounded shadow-sm">
            LIMITED PROMO
          </span>
          <h5 className="font-bold text-lg leading-tight mt-3 text-white">
            Blue Sapphire <br />
            Heart Double Pendant
          </h5>
          <p className="text-gray-400 text-xs mt-1">Stunning diamond-cut deep sapphire style heart set.</p>
        </div>

        <div className="relative z-10 flex items-baseline gap-2 mt-4">
          <span className="text-xs text-gray-300">FROM</span>
          <span className="text-xl font-black text-[#2fae4e] animate-pulse">$200.00</span>
        </div>
      </div>
    </div>
  );
}
