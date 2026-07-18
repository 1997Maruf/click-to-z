import { Page } from '../types';

interface BreadcrumbProps {
  page: Page;
  category?: string;
  productName?: string;
  onNavigate: (page: Page) => void;
}

export default function Breadcrumb({ page, category, productName, onNavigate }: BreadcrumbProps) {
  if (page === 'home') return null;

  const renderItems = () => {
    switch (page) {
      case 'shop':
        return (
          <>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Shop</span>
          </>
        );
      case 'detail':
        return (
          <>
            <span className="text-gray-400">/</span>
            <button onClick={() => onNavigate('shop')} className="hover:text-[#2fae4e] transition-colors cursor-pointer">
              Shop
            </button>
            {category && (
              <>
                <span className="text-gray-400">/</span>
                <span className="text-gray-500 capitalize">{category}</span>
              </>
            )}
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium truncate max-w-[200px] inline-block align-bottom">
              {productName || 'Product Detail'}
            </span>
          </>
        );
      case 'checkout':
        return (
          <>
            <span className="text-gray-400">/</span>
            <span className="text-gray-500">Pages</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Checkout</span>
          </>
        );
      case 'about':
        return (
          <>
            <span className="text-gray-400">/</span>
            <span className="text-gray-500">Pages</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">About</span>
          </>
        );
      case 'contact':
        return (
          <>
            <span className="text-gray-400">/</span>
            <button onClick={() => onNavigate('shop')} className="hover:text-[#2fae4e] transition-colors cursor-pointer">
              Shop
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Contact</span>
          </>
        );
      case 'register':
        return (
          <>
            <span className="text-gray-400">/</span>
            <span className="text-gray-500">Pages</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Register</span>
          </>
        );
      case 'login':
        return (
          <>
            <span className="text-gray-400">/</span>
            <span className="text-gray-500">Pages</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Login</span>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#f7f7f7] border-b border-gray-100 py-3 text-xs md:text-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 text-gray-500 font-sans">
        <button
          id="breadcrumb-home-btn"
          onClick={() => onNavigate('home')}
          className="hover:text-[#2fae4e] transition-colors cursor-pointer"
        >
          Home
        </button>
        {renderItems()}
      </div>
    </div>
  );
}
