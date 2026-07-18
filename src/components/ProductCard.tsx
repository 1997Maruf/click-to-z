import { useState } from 'react';
import { Star, Heart, ShoppingCart, Check, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onProductClick: (id: string) => void;
  onAddToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted?: boolean;
}

export default function ProductCard({
  product,
  onProductClick,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false
}: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || '');
  const [isHovered, setIsHovered] = useState(false);

  const discount = product.originalPrice ? Math.round(product.originalPrice - product.price) : 0;
  const isOutOfStock = product.stock === 0 || product.isOutOfStock;

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full font-sans"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges / Ribbon */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
        {discount > 0 && !isOutOfStock && (
          <span className="bg-[#2fae4e] text-white text-[10px] font-bold uppercase px-2 py-1 rounded shadow-sm">
            SAVE ${discount}
          </span>
        )}
        {product.isNew && (
          <span className="bg-black text-white text-[10px] font-bold uppercase px-2 py-1 rounded shadow-sm">
            NEW
          </span>
        )}
        {isOutOfStock && (
          <span className="bg-gray-400 text-white text-[10px] font-bold uppercase px-2 py-1 rounded shadow-sm">
            OUT OF STOCK
          </span>
        )}
      </div>

      {/* Wishlist Button top-right */}
      <button
        id={`wishlist-btn-${product.id}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product);
        }}
        className="absolute top-2 right-2 z-10 bg-white/95 border border-gray-100 hover:bg-gray-50 transition-colors p-2 rounded-full shadow-md cursor-pointer group/wish"
      >
        <Heart
          className={`w-4 h-4 transition-transform group-hover/wish:scale-110 ${
            isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'
          }`}
        />
      </button>

      {/* Product Image Stage */}
      <div
        className="relative bg-gray-50 h-52 flex items-center justify-center p-2.5 cursor-pointer overflow-hidden"
        onClick={() => onProductClick(product.id)}
      >
        <img
          src={product.image || undefined}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-108 mx-auto"
        />

        {/* Quick View Overlay on hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/10 flex items-center justify-center gap-2 animate-fade-in">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onProductClick(product.id);
              }}
              className="bg-white text-gray-900 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-md hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              Quick View
            </button>
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Category & Brand */}
        <div className="flex items-center justify-between text-[11px] text-gray-400 font-medium uppercase mb-1">
          <span>{product.category}</span>
          <span className="font-semibold text-gray-500">{product.brand}</span>
        </div>

        {/* Star Rating & Review Count */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={`${product.id}-star-${i}`}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-gray-200'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] text-gray-400 font-medium">({product.reviewsCount})</span>
        </div>

        {/* Product Title */}
        <h3
          onClick={() => onProductClick(product.id)}
          className="text-xs md:text-sm font-semibold text-gray-900 leading-snug mb-2 hover:text-[#2fae4e] transition-colors cursor-pointer line-clamp-2 h-10"
        >
          {product.name}
        </h3>

        {/* Pricing Area */}
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-sm md:text-base font-bold text-[#e02020]">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Shipping & Promo Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          <span className="bg-gray-100 text-gray-600 text-[9px] font-semibold px-2 py-0.5 rounded">
            FREE SHIPPING
          </span>
          {product.price > 250 && (
            <span className="bg-amber-50 text-amber-700 text-[9px] font-semibold px-2 py-0.5 rounded border border-amber-100">
              🎁 FREE GIFT
            </span>
          )}
        </div>

        {/* Color Swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 mb-3" onClick={(e) => e.stopPropagation()}>
            {product.colors.map((color, idx) => (
              <button
                key={`${product.id}-color-${color.name || idx}-${idx}`}
                onClick={() => setSelectedColor(color.name)}
                title={color.name}
                style={{ backgroundColor: color.hex }}
                className={`w-3.5 h-3.5 rounded-full border transition-all ${
                  selectedColor === color.name
                    ? 'border-[#2fae4e] scale-125 ring-1 ring-[#2fae4e]/40'
                    : 'border-gray-300 hover:scale-110'
                }`}
              />
            ))}
          </div>
        )}

        {/* Stock Status with Icon */}
        <div className="mt-auto pt-2 flex items-center justify-between border-t border-gray-100">
          <span className="text-[10px] text-gray-500 font-medium flex items-center gap-1">
            {!isOutOfStock ? (
              <>
                <Check className="w-3 h-3 text-[#2fae4e] stroke-[3]" />
                <span className="text-[#2fae4e] font-semibold">In Stock</span>
              </>
            ) : (
              <span className="text-gray-400 font-semibold">Out of Stock</span>
            )}
          </span>

          {/* Sold bar if sale */}
          {product.isSale && (
            <span className="text-[9px] text-gray-400">
              Sold: <strong className="text-gray-700">{product.sold}</strong>/{product.stock + product.sold}
            </span>
          )}
        </div>
      </div>

      {/* Slide-Up Add To Cart Action */}
      <div className="px-4 pb-4 mt-auto">
        <button
          id={`add-to-cart-${product.id}`}
          disabled={isOutOfStock}
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product, 1, selectedColor, product.sizes[0]);
          }}
          className={`w-full py-2 text-[11px] font-bold uppercase rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            isOutOfStock
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-[#2fae4e] text-white hover:bg-[#228b3c] shadow-sm'
          }`}
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          ADD TO CART
        </button>
      </div>
    </div>
  );
}
