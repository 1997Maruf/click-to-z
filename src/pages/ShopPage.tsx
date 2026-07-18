import { useState, useMemo, useEffect } from 'react';
import { LayoutGrid, List, SlidersHorizontal, Star, Smartphone, Laptop, Headphones, Tv, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product, FilterState } from '../types';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';

interface ShopPageProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onSelectProduct: (id: string) => void;
  onAddToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: Product[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  products?: Product[];
}

export default function ShopPage({
  filters,
  onFilterChange,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlist,
  selectedCategory,
  onSelectCategory,
  products
}: ShopPageProps) {
  const [sortOption, setSortOption] = useState<'default' | 'price-asc' | 'price-desc' | 'rating' | 'reviews'>('default');
  const [itemsPerPage, setItemsPerPage] = useState<number>(12);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Reset page when filters, selected category or page limits change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, selectedCategory, itemsPerPage]);

  const [popularCategoryRow, setPopularCategoryRow] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/popular-categories`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setPopularCategoryRow(data);
        }
      })
      .catch((err) => console.error("Error fetching popular categories:", err));
  }, []);

  const activeProducts = products || [];

  // Synchronize category state with filter state
  const activeCategories = useMemo(() => {
    if (selectedCategory) {
      return [selectedCategory];
    }
    return filters.categories;
  }, [selectedCategory, filters.categories]);

  // Compute filtered products
  const filteredProducts = useMemo(() => {
    return activeProducts.filter((product) => {
      // 1. Search filter
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesBrand = product.brand.toLowerCase().includes(query);
        const matchesCat = product.category.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand && !matchesCat) return false;
      }

      // 2. Category filter
      if (activeCategories.length > 0) {
        if (!activeCategories.includes(product.category)) return false;
      }

      // 3. Brand filter
      if (filters.brands.length > 0) {
        if (!filters.brands.includes(product.brand)) return false;
      }

      // 4. Price range filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) return false;

      // 5. Rating filter
      if (filters.rating !== null) {
        if (product.rating < filters.rating) return false;
      }

      // 6. Screen Size filter
      if (filters.screenSizes.length > 0) {
        const specsText = product.specs.join(' ').toLowerCase();
        const matchesSize = filters.screenSizes.some((size) => {
          const s = size.replace(' inch', '').toLowerCase();
          return specsText.includes(s) || product.name.toLowerCase().includes(s);
        });
        if (!matchesSize) return false;
      }

      // 7. Color filter
      if (filters.colors.length > 0) {
        const matchesColor = product.colors.some((col) =>
          filters.colors.includes(col.name) ||
          filters.colors.some(fc => col.name.toLowerCase().includes(fc.toLowerCase()))
        );
        if (!matchesColor) return false;
      }

      // 8. Memory filter
      if (filters.memories.length > 0) {
        const matchesMemory = product.sizes.some((size) => filters.memories.includes(size)) ||
          product.name.toLowerCase().includes('256gb') && filters.memories.includes('256GB') ||
          product.name.toLowerCase().includes('128gb') && filters.memories.includes('128GB');
        if (!matchesMemory) return false;
      }

      // 9. Condition filter
      if (filters.conditions.length > 0) {
        // Mock condition mapping: New products count as 'New', Sale products as 'Open Box', others as 'Like New'
        let condition = 'Like New';
        if (product.isNew) condition = 'New';
        else if (product.isSale) condition = 'Open Box';

        if (!filters.conditions.includes(condition)) return false;
      }

      return true;
    });
  }, [filters, activeCategories]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const productsCopy = [...filteredProducts];
    switch (sortOption) {
      case 'price-asc':
        return productsCopy.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return productsCopy.sort((a, b) => b.price - a.price);
      case 'rating':
        return productsCopy.sort((a, b) => b.rating - a.rating);
      case 'reviews':
        return productsCopy.sort((a, b) => b.reviewsCount - a.reviewsCount);
      default:
        return productsCopy;
    }
  }, [filteredProducts, sortOption]);

  const bestSellersInCategory = useMemo(() => {
    return activeProducts.filter((p) => p.rating >= 4.8).slice(0, 4);
  }, [activeProducts]);

  const handleResetAll = () => {
    onSelectCategory('');
    onFilterChange({
      categories: [],
      brands: [],
      priceRange: [0, 100000000],
      rating: null,
      screenSizes: [],
      colors: [],
      memories: [],
      conditions: [],
      searchQuery: ''
    });
  };

  const handleSelectPromo = () => {
    onSelectProduct('6a0af3d4e763ec02e88d05bf');
  };

  // Pagination mock values
  const totalResults = sortedProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / itemsPerPage));
  const paginatedProducts = sortedProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans animate-fade-in">
      
      {/* Category listing header */}
      <div className="text-left mb-6">
        <h1 className="heading-display text-2xl md:text-3xl font-black uppercase text-gray-900 tracking-tight">
          {selectedCategory || 'Swoo jewelry catalog'}
        </h1>
        <p className="text-xs text-gray-500 mt-1 font-medium">
          Showing {sortedProducts.length} luxury jewelry sets.
        </p>
      </div>

      {/* Two-banner Hero row */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-left">
        {/* Headphone Promo */}
        <div
          onClick={() => onSelectProduct('6a0ae47eff128b825f78e7d4')}
          className="bg-emerald-600 text-white rounded-2xl p-6 flex items-center justify-between min-h-[140px] relative overflow-hidden shadow-sm hover:shadow-md cursor-pointer group"
        >
          <div className="relative z-10 max-w-[60%]">
            <span className="text-[9px] font-extrabold uppercase bg-black/20 px-2 py-0.5 rounded tracking-wide">DEPARTMENT RECOMMENDATION</span>
            <h3 className="font-extrabold text-sm md:text-base uppercase mt-2 text-white">Emerald Butterfly Set</h3>
            <p className="text-[10px] text-green-100 mt-1">Deep emerald green luxury butterfly set.</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=300&auto=format&fit=crop&q=80"
            alt="Emerald Butterfly"
            referrerPolicy="no-referrer"
            className="w-20 h-20 object-contain group-hover:scale-110 transition-transform relative z-10"
          />
        </div>

        {/* Redmi Promo */}
        <div
          onClick={() => onSelectProduct('6a0ad9712ef32949dd7a4c32')}
          className="bg-slate-900 text-white rounded-2xl p-6 flex items-center justify-between min-h-[140px] relative overflow-hidden shadow-sm hover:shadow-md cursor-pointer group"
        >
          <div className="relative z-10 max-w-[60%]">
            <span className="text-[9px] font-extrabold uppercase bg-red-600 px-2 py-0.5 rounded tracking-wide">HOT DEAL</span>
            <h3 className="font-extrabold text-sm md:text-base uppercase mt-2 text-white">Silver-Tone Pink Heart Set</h3>
            <p className="text-[10px] text-slate-300 mt-1">Romantic pink crystal matching gift suite.</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&auto=format&fit=crop&q=80"
            alt="Pink Heart Set"
            referrerPolicy="no-referrer"
            className="w-20 h-20 object-contain group-hover:scale-110 transition-transform relative z-10"
          />
        </div>
      </section>

      {/* POPULAR CATEGORIES Row */}
      <section className="mb-10 text-left">
        <h3 className="font-bold text-xs text-gray-900 uppercase tracking-widest mb-4">POPULAR CATEGORIES</h3>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {popularCategoryRow.map((item) => (
            <div
              key={item.name}
              onClick={() => {
                onSelectCategory(item.name === 'iPad Tablets' ? 'Tablets' : item.name === 'Accessories' ? 'Accessories' : '');
                setCurrentPage(1);
              }}
              className="bg-white border border-gray-100 hover:border-gray-300 rounded-xl p-3 text-center cursor-pointer transition-all shadow-sm flex flex-col items-center justify-center group"
            >
              <img
                src={item.image}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 object-contain rounded mb-2 filter grayscale group-hover:grayscale-0 transition-all"
              />
              <h4 className="text-[10px] font-bold text-gray-800 uppercase tracking-tight truncate w-full">{item.name}</h4>
              <span className="text-[8px] text-gray-400 font-bold">{item.count} items</span>
            </div>
          ))}
        </div>
      </section>

      {/* Main Two-Column Listing layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Sidebar (Desktop: 3-cols) */}
        <div className="lg:col-span-3 sticky top-6 hidden lg:block">
          <FilterSidebar
            filters={filters}
            onFilterChange={onFilterChange}
            products={activeProducts}
            onResetAll={handleResetAll}
            onSelectPromo={handleSelectPromo}
          />
        </div>

        {/* Right Content Area (9-cols) */}
        <div className="lg:col-span-9 flex flex-col gap-8">
          
          {/* Best Seller in this category carousel row */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 text-left shadow-sm">
            <h3 className="font-bold text-xs text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-3 mb-4">
              BEST SELLER IN THIS CATEGORY
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {bestSellersInCategory.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelectProduct(p.id)}
                  className="group flex flex-col bg-gray-50/50 p-3 rounded-xl border border-gray-100 hover:border-gray-200 cursor-pointer text-left"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="h-28 object-contain mx-auto mb-2"
                  />
                  <h4 className="text-[11px] font-bold text-gray-800 line-clamp-1 group-hover:text-[#2fae4e]">{p.name}</h4>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-xs font-bold text-[#e02020]">${p.price.toFixed(2)}</span>
                    <div className="flex text-amber-400">
                      <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                      <span className="text-[9px] text-gray-400 ml-0.5">{p.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Results toolbar */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm text-left">
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 font-semibold">
                Showing 1–{Math.min(totalResults, itemsPerPage)} of {totalResults} results
              </span>
              <button
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden border border-gray-200 p-2 rounded-lg text-gray-600 flex items-center gap-1 text-xs font-bold hover:bg-gray-50 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                FILTERS
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              {/* Show items limit */}
              <div className="flex items-center gap-1.5">
                <span className="text-gray-400 font-semibold">Show:</span>
                {[12, 24, 48, 96].map((num) => (
                  <button
                    key={num}
                    onClick={() => {
                      setItemsPerPage(num);
                      setCurrentPage(1);
                    }}
                    className={`px-2 py-1 rounded font-bold cursor-pointer ${
                      itemsPerPage === num ? 'bg-black text-white' : 'text-gray-400 hover:text-gray-700'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-1.5">
                <span className="text-gray-400 font-semibold">Sort By:</span>
                <select
                  value={sortOption}
                  onChange={(e: any) => setSortOption(e.target.value)}
                  className="bg-gray-50 border border-gray-200 px-2 py-1 rounded-lg text-xs font-bold focus:outline-none focus:border-[#2fae4e]"
                >
                  <option value="default">Default Sorting</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="reviews">Most Reviewed</option>
                </select>
              </div>

              {/* View as button */}
              <div className="flex items-center gap-1 border-l border-gray-200 pl-4">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded cursor-pointer ${viewMode === 'grid' ? 'text-[#2fae4e] bg-green-50' : 'text-gray-400'}`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded cursor-pointer ${viewMode === 'list' ? 'text-[#2fae4e] bg-green-50' : 'text-gray-400'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Core Product Card Grid / List */}
          {sortedProducts.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center shadow-sm">
              <Star className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="font-extrabold text-gray-900 uppercase">No Matches Found</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto mt-2 leading-relaxed">
                We couldn't locate any tech items matching your selected filters. Let's reset your parameters to explore again!
              </p>
              <button
                onClick={handleResetAll}
                className="mt-6 bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-bold uppercase px-6 py-2.5 rounded-lg shadow cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {paginatedProducts.map((p) => (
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
          ) : (
            /* List View mode */
            <div className="flex flex-col gap-4">
              {paginatedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelectProduct(p.id)}
                  className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col md:flex-row items-center gap-6 shadow-sm hover:shadow-md transition-all cursor-pointer text-left"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="w-32 h-32 object-contain bg-gray-50 border border-gray-100 rounded p-2"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">{p.category}</span>
                    <h3 className="font-bold text-sm md:text-base text-gray-900 mt-1 leading-snug hover:text-[#2fae4e]">{p.name}</h3>
                    <p className="text-xs text-gray-500 mt-2 line-clamp-2">{p.description}</p>
                    <div className="flex items-center gap-1.5 mt-3">
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < Math.floor(p.rating) ? 'fill-amber-400' : 'text-gray-200'}`} />
                        ))}
                      </div>
                      <span className="text-[10px] text-gray-400 font-medium">({p.reviewsCount})</span>
                    </div>
                  </div>
                  <div className="md:border-l md:border-gray-100 md:pl-6 flex flex-col items-start md:items-end justify-between self-stretch min-w-[120px]">
                    <div className="flex flex-col md:items-end">
                      <span className="text-lg font-black text-red-600">${p.price.toFixed(2)}</span>
                      {p.originalPrice && (
                        <span className="text-xs text-gray-400 line-through">${p.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(p, 1, p.colors[0]?.name, p.sizes[0]);
                      }}
                      className="bg-[#2fae4e] hover:bg-[#228b3c] text-white text-[10px] font-extrabold uppercase px-4 py-2 rounded-lg mt-3 md:mt-0 shadow-sm w-full cursor-pointer"
                    >
                      ADD TO CART
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination Row */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-1.5 mt-8 border-t border-gray-100 pt-6">
              <button
                disabled={currentPage === 1}
                onClick={() => {
                  setCurrentPage((c) => Math.max(1, c - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1 transition-colors"
                aria-label="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCurrentPage(i + 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center cursor-pointer transition-all ${
                    currentPage === i + 1
                      ? 'bg-[#2fae4e] text-white shadow-md'
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                disabled={currentPage === totalPages}
                onClick={() => {
                  setCurrentPage((c) => Math.min(totalPages, c + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1 transition-colors"
                aria-label="Next Page"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer Sidebar Filter overlay */}
      {mobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/60 z-50 animate-fade-in flex">
          <div className="w-80 bg-white h-full shadow-2xl p-6 overflow-y-auto animate-slide-right flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <span className="font-bold text-sm text-gray-900 uppercase">Filters</span>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-500 font-bold px-2 py-1 rounded"
              >
                Close
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              onFilterChange={onFilterChange}
              products={activeProducts}
              onResetAll={handleResetAll}
              onSelectPromo={handleSelectPromo}
            />
          </div>
          <div className="flex-1" onClick={() => setMobileSidebarOpen(false)} />
        </div>
      )}
    </div>
  );
}
