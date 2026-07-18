import { useState, useEffect, useContext } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import CheckoutPage from './pages/CheckoutPage';
import CartPage from './pages/CartPage';
import ContactPage from './pages/ContactPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import Breadcrumb from './components/Breadcrumb';
import CartUrgencyPopup from './components/CartUrgencyPopup';
import SEO from './components/SEO';
import { CartItem, Product, Page, FilterState } from './types';
import { useTranslation } from './context/LanguageContext';
import { AuthContext } from './Providers/AuthProvider';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; role?: 'user' | 'sub_admin' | 'admin' } | null>(null);
  
  const { user, logOut } = useContext(AuthContext);

  // Synchronize Firebase auth user with global app state and retrieve dynamic role from MongoDB
  useEffect(() => {
    if (user) {
      const emailLower = user.email ? user.email.toLowerCase() : "";
      
      // Local fallback role rules
      let fallbackRole: 'user' | 'sub_admin' | 'admin' = 'user';
      if (emailLower === 'mdmarufmeze@gmail.com' || emailLower === 'mdmarufmeze@gamil.com' || emailLower.includes('admin')) {
        fallbackRole = 'admin';
      } else if (emailLower.includes('sub')) {
        fallbackRole = 'sub_admin';
      }

      const initialMappedUser = {
        name: user.displayName || user.email?.split('@')[0] || "User",
        email: user.email || "",
        role: fallbackRole
      };

      // Set initial user info in state & localStorage immediately
      setCurrentUser(initialMappedUser);
      localStorage.setItem('swoo_user', JSON.stringify(initialMappedUser));

      // Retrieve user profile and persistent role from MongoDB
      fetch(`/api/users/${encodeURIComponent(emailLower)}`)
        .then(res => {
          if (!res.ok) {
            // User does not exist in MongoDB yet (e.g. Google Sign-In for the first time).
            // Sync user to MongoDB!
            const syncInfo = {
              name: user.displayName || user.email?.split('@')[0] || "User",
              email: emailLower,
              phone: user.phoneNumber || "Not provided",
              image: user.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&q=80",
              role: fallbackRole
            };
            fetch('/api/users', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(syncInfo)
            })
            .then(postRes => postRes.json())
            .then(postData => {
              if (postData && postData.success) {
                console.log("Successfully auto-synchronized new user to MongoDB.");
              }
            })
            .catch(e => console.error("Error auto-syncing user to MongoDB:", e));

            return null;
          }
          return res.json();
        })
        .then(data => {
          if (data && data.success) {
            const updatedMappedUser = {
              name: data.name || user.displayName || user.email?.split('@')[0] || "User",
              email: user.email || "",
              role: (data.role || fallbackRole) as 'user' | 'sub_admin' | 'admin'
            };
            setCurrentUser(updatedMappedUser);
            localStorage.setItem('swoo_user', JSON.stringify(updatedMappedUser));
          }
        })
        .catch(err => {
          console.warn("MongoDB user fetch error, using default fallback role:", err);
        });
    } else {
      setCurrentUser(null);
      localStorage.removeItem('swoo_user');
    }
  }, [user]);

  const [selectedProductId, setSelectedProductId] = useState<string>('6a0ad9712ef32949dd7a4c32');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('swoo_products');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing products from localStorage', e);
      }
    }
    return [];
  });

  // Sync products state to localStorage
  useEffect(() => {
    localStorage.setItem('swoo_products', JSON.stringify(products));
  }, [products]);

  // Fetch products dynamically from full-stack database API on mount
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setProducts(data);
        }
      })
      .catch(err => console.error('Error fetching dynamic products:', err));
  }, []);

  const [filters, setFilters] = useState<FilterState>({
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

  // Load from localStorage on startup if available
  useEffect(() => {
    const savedCart = localStorage.getItem('swoo_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error parsing cart from localStorage', e);
      }
    }

    const savedWishlist = localStorage.getItem('swoo_wishlist');
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error('Error parsing wishlist', e);
      }
    }

    const savedUser = localStorage.getItem('swoo_user');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Error parsing user', e);
      }
    }
  }, []);

  // Synchronize URL parameters on startup for premium SEO routing
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pageParam = params.get('page');
    const idParam = params.get('id');
    const categoryParam = params.get('category');

    if (pageParam) {
      const validPages = ['home', 'shop', 'detail', 'about', 'contact', 'register', 'login', 'dashboard', 'cart', 'checkout'];
      if (validPages.includes(pageParam)) {
        setCurrentPage(pageParam as Page);
      }
    }
    if (idParam) {
      setSelectedProductId(idParam);
    }
    if (categoryParam) {
      setSelectedCategory(categoryParam);
      setFilters((prev) => ({
        ...prev,
        categories: [categoryParam]
      }));
    }
  }, []);

  // Update URL search parameters dynamically on state change (excellent for bookmarking & SEO)
  useEffect(() => {
    const params = new URLSearchParams();
    if (currentPage !== 'home') {
      params.set('page', currentPage);
    }
    if (currentPage === 'detail' && selectedProductId) {
      params.set('id', selectedProductId);
    }
    if (currentPage === 'shop' && selectedCategory) {
      params.set('category', selectedCategory);
    }

    const queryStr = params.toString();
    const newUrl = queryStr ? `${window.location.pathname}?${queryStr}` : window.location.pathname;
    
    if (window.location.search !== `?${queryStr}` && (window.location.search || queryStr)) {
      window.history.pushState(null, '', newUrl);
    }
  }, [currentPage, selectedProductId, selectedCategory]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('swoo_cart', JSON.stringify(cart));
  }, [cart]);

  // Fetch cart from MongoDB when user logs in or changes
  useEffect(() => {
    if (currentUser?.email) {
      const userEmail = currentUser.email;
      fetch(`/api/cart?email=${encodeURIComponent(userEmail)}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.items) {
            setCart(prevCart => {
              // Merge local items with DB items
              const mergedCart = [...data.items];
              prevCart.forEach(localItem => {
                const exists = mergedCart.some(dbItem => 
                  dbItem.product.id === localItem.product.id && 
                  dbItem.selectedColor === localItem.selectedColor && 
                  dbItem.selectedSize === localItem.selectedSize
                );
                if (!exists) {
                  mergedCart.push(localItem);
                }
              });
              return mergedCart;
            });
          }
        })
        .catch(err => console.error("Error fetching cart from DB:", err));
    }
  }, [currentUser?.email]);

  // Sync to MongoDB whenever cart changes and user is logged in
  useEffect(() => {
    if (currentUser?.email) {
      const userEmail = currentUser.email;
      const currentCart = cart;
      const timer = setTimeout(() => {
        fetch('/api/cart', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: userEmail, items: currentCart })
        })
        .then(res => res.json())
        .then(data => {
          if (!data.success) {
            console.error("Failed to sync cart to MongoDB:", data.error);
          }
        })
        .catch(err => console.error("Error syncing cart to MongoDB:", err));
      }, 1000); // 1s debounce to avoid excessive writes
      return () => clearTimeout(timer);
    }
  }, [cart, currentUser?.email]);

  useEffect(() => {
    localStorage.setItem('swoo_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const { language } = useTranslation();

  // Keep Google Translate active and re-translate dynamic content on state changes (such as navigating pages or filtering)
  useEffect(() => {
    if (language && language !== 'en' && language !== 'Eng') {
      const timer = setTimeout(() => {
        try {
          const selectEl = document.querySelector('.goog-te-combo') as HTMLSelectElement;
          if (selectEl) {
            let targetLang = language.toLowerCase();
            if (targetLang === 'bng') targetLang = 'bn';
            if (targetLang === 'esp') targetLang = 'es';
            if (targetLang === 'ger') targetLang = 'de';
            if (targetLang === 'eng') targetLang = 'en';

            selectEl.value = targetLang;
            selectEl.dispatchEvent(new Event('change'));
          }
        } catch (e) {
          console.error('Error re-triggering translation:', e);
        }
      }, 200); // Wait 200ms for React to commit DOM updates before Google Translate translates them
      return () => clearTimeout(timer);
    }
  }, [currentPage, language, cart, wishlist, filters, currentUser]);

  // Page scrolling restoration
  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (id: string) => {
    setSelectedProductId(id);
    handleNavigate('detail');
  };

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    setFilters((prev) => ({
      ...prev,
      categories: category ? [category] : []
    }));
  };

  const handleAddToCart = (product: Product, quantity: number, color?: string, size?: string) => {
    if (!currentUser) {
      toast.warning('Please login first to add items to your cart!', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      handleNavigate('login');
      return;
    }

    const isOutOfStock = product.stock === 0 || product.isOutOfStock;
    if (isOutOfStock) {
      toast.error('This product is out of stock and cannot be added to cart!', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      return;
    }

    const alreadyInCart = cart.some(
      (item) =>
        item.product.id === product.id &&
        item.selectedColor === color &&
        item.selectedSize === size
    );

    if (alreadyInCart) {
      toast.warning('Product already added to cart!', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } else {
      toast.success(`${product.name} added to cart successfully!`, {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    }

    setCart((prev) => {
      // Check if product is already in the cart with the exact same option parameters
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === color &&
          item.selectedSize === size
      );

      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += quantity;
        return copy;
      }

      return [...prev, { product, quantity, selectedColor: color, selectedSize: size }];
    });
  };

  const handleRemoveFromCart = (productId: string, color?: string, size?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedColor === color &&
            item.selectedSize === size
          )
      )
    );
  };

  const handleUpdateCartQty = (productId: string, quantity: number, color?: string, size?: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId &&
        item.selectedColor === color &&
        item.selectedSize === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleSearch = (query: string) => {
    setFilters((prev) => ({
      ...prev,
      searchQuery: query
    }));
  };

  const handleLoginSuccess = (username: string, email: string) => {
    let role: 'user' | 'sub_admin' | 'admin' = 'user';
    const emailLower = email ? email.toLowerCase() : "";
    if (emailLower === 'mdmarufmeze@gmail.com' || emailLower === 'mdmarufmeze@gamil.com' || emailLower.includes('admin')) {
      role = 'admin';
    } else if (emailLower.includes('sub')) {
      role = 'sub_admin';
    }
    const user = { name: username, email, role };
    setCurrentUser(user);
    localStorage.setItem('swoo_user', JSON.stringify(user));
  };

  const handleRegisterSuccess = (username: string, email: string) => {
    let role: 'user' | 'sub_admin' | 'admin' = 'user';
    const emailLower = email ? email.toLowerCase() : "";
    if (emailLower === 'mdmarufmeze@gmail.com' || emailLower === 'mdmarufmeze@gamil.com' || emailLower.includes('admin')) {
      role = 'admin';
    } else if (emailLower.includes('sub')) {
      role = 'sub_admin';
    }
    const user = { name: username, email, role };
    setCurrentUser(user);
    localStorage.setItem('swoo_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    logOut().catch(err => console.error("Firebase logout error:", err));
    setCurrentUser(null);
    localStorage.removeItem('swoo_user');
  };


  return (
    <div className="min-h-screen bg-[#f7f7f7] dark:bg-[#0b0f19] text-[#1a1a1a] dark:text-[#f3f4f6] flex flex-col justify-between selection:bg-[#2fae4e] selection:text-white transition-colors duration-200">
      <ToastContainer aria-label="Notifications" />
      
      {/* Search Engine Optimization Manager */}
      <SEO 
        currentPage={currentPage}
        products={products}
        selectedProductId={selectedProductId}
        selectedCategory={selectedCategory}
      />
      
      {/* Dynamic Cart Urgency Notification Popup */}
      <CartUrgencyPopup 
        cart={cart} 
        onNavigate={handleNavigate} 
        currentPage={currentPage} 
      />

      {/* Dynamic Header */}
      <Header
        page={currentPage}
        onNavigate={(p: any) => handleNavigate(p)}
        cart={cart}
        onRemoveFromCart={handleRemoveFromCart}
        wishlistCount={wishlist.length}
        onSearch={handleSearch}
        onSelectCategory={handleSelectCategory}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Breadcrumb section */}
      <div className="bg-white dark:bg-[#111827] border-b border-gray-100 dark:border-gray-800 transition-colors">
        <Breadcrumb page={currentPage} onNavigate={(p: any) => handleNavigate(p)} />
      </div>

      {/* Main Page Swapper */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={(p: any) => handleNavigate(p)}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            onSelectCategory={handleSelectCategory}
            products={products}
          />
        )}

        {currentPage === 'shop' && (
          <ShopPage
            filters={filters}
            onFilterChange={setFilters}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            products={products}
          />
        )}

        {currentPage === 'detail' && (
          <ProductDetailPage
            productId={selectedProductId}
            onNavigate={(p: any) => handleNavigate(p)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            onSelectProduct={handleSelectProduct}
            products={products}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage onNavigate={(p: any) => handleNavigate(p)} />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage
            cart={cart}
            onClearCart={handleClearCart}
            onNavigate={(p: any) => handleNavigate(p)}
            currentUser={currentUser}
          />
        )}

        {currentPage === 'cart' && (
          <CartPage
            cart={cart}
            onUpdateCartQty={handleUpdateCartQty}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onNavigate={(p: any) => handleNavigate(p)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage />
        )}

        {currentPage === 'register' && (
          <RegisterPage
            onRegisterSuccess={handleRegisterSuccess}
            onNavigate={(p: any) => handleNavigate(p)}
          />
        )}

        {currentPage === 'login' && (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onNavigate={(p: any) => handleNavigate(p)}
          />
        )}

        {currentPage === 'dashboard' && (
          <DashboardPage
            currentUser={currentUser}
            onLogout={handleLogout}
            onNavigate={(p: any) => handleNavigate(p)}
            products={products}
            onUpdateProducts={setProducts}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={(p: any) => handleNavigate(p)}
        onSelectCategory={handleSelectCategory}
      />
    </div>
  );
}
