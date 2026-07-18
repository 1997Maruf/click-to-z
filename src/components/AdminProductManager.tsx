import React, { useState, useMemo } from 'react';
import { 
  Package, 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Upload, 
  AlertCircle, 
  CheckCircle2, 
  Folder, 
  Coins, 
  Tag, 
  Info,
  Layers,
  ChevronRight
} from 'lucide-react';
import { Product } from '../types';

interface AdminProductManagerProps {
  products: Product[];
  onUpdateProducts: (products: Product[]) => void;
}

export const AdminProductManager: React.FC<AdminProductManagerProps> = ({ 
  products, 
  onUpdateProducts 
}) => {
  // Navigation & View States
  const [viewMode, setViewMode] = useState<'list' | 'create' | 'edit'>('list');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [stockFilter, setStockFilter] = useState<'All' | 'Low Stock' | 'In Stock' | 'Out of Stock'>('All');

  // Form Field states (Shared for Create & Edit)
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Mini Fan');
  const [formBrand, setFormBrand] = useState('GadgetPro');
  const [formPrice, setFormPrice] = useState('');
  const [formOrigPrice, setFormOrigPrice] = useState('');
  const [formStock, setFormStock] = useState('50');
  const [formIsOutOfStock, setFormIsOutOfStock] = useState(false);
  const [formDesc, setFormDesc] = useState('');
  const [formSpecInput, setFormSpecInput] = useState('');
  const [formSpecsList, setFormSpecsList] = useState<string[]>([]);
  const [formImages, setFormImages] = useState<string[]>(['', '', '', '']);
  const [formPresetImage, setFormPresetImage] = useState('/src/assets/images/mini_fan_product_1783801510598.jpg');

  // Interactive Upload states
  const [uploadingIndices, setUploadingIndices] = useState<boolean[]>([false, false, false, false]);
  const [uploadErrors, setUploadErrors] = useState<string[]>(['', '', '', '']);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Extract unique categories for filtering
  const uniqueCategories = useMemo(() => {
    const cats = new Set(products.map(p => p.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [products]);

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      // 1. Search Query
      const q = searchQuery.toLowerCase().trim();
      if (q) {
        const matchesName = p.name?.toLowerCase().includes(q);
        const matchesBrand = p.brand?.toLowerCase().includes(q);
        const matchesId = p.id?.toLowerCase().includes(q);
        if (!matchesName && !matchesBrand && !matchesId) return false;
      }

      // 2. Category Filter
      if (categoryFilter !== 'All' && p.category !== categoryFilter) {
        return false;
      }

      // 3. Stock Level Filter
      if (stockFilter === 'Low Stock' && (p.stock >= 10 || p.isOutOfStock)) return false;
      if (stockFilter === 'Out of Stock' && p.stock > 0 && !p.isOutOfStock) return false;
      if (stockFilter === 'In Stock' && (p.stock === 0 || p.isOutOfStock)) return false;

      return true;
    });
  }, [products, searchQuery, categoryFilter, stockFilter]);

  // Inventory stats calculation
  const stats = useMemo(() => {
    const totalCount = products.length;
    const lowStockCount = products.filter(p => p.stock < 10 && p.stock > 0 && !p.isOutOfStock).length;
    const outOfStockCount = products.filter(p => p.stock === 0 || p.isOutOfStock).length;
    const totalInventoryValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);

    return {
      totalCount,
      lowStockCount,
      outOfStockCount,
      totalInventoryValue
    };
  }, [products]);

  // Open Form in Create mode
  const handleOpenCreate = () => {
    setFormName('');
    setFormCategory('Mini Fan');
    setFormBrand('GadgetPro');
    setFormPrice('');
    setFormOrigPrice('');
    setFormStock('50');
    setFormIsOutOfStock(false);
    setFormDesc('');
    setFormSpecsList(['Premium certified components', 'Ergonomic functional shape']);
    setFormImages(['', '', '', '']);
    setFormPresetImage('/src/assets/images/mini_fan_product_1783801510598.jpg');
    setFormError('');
    setSuccessMessage('');
    setViewMode('create');
  };

  // Open Form in Edit mode
  const handleOpenEdit = (p: Product) => {
    setSelectedProduct(p);
    setFormName(p.name || '');
    setFormCategory(p.category || 'Mini Fan');
    setFormBrand(p.brand || 'GadgetPro');
    setFormPrice(p.price?.toString() || '');
    setFormOrigPrice(p.originalPrice?.toString() || '');
    setFormStock(p.stock?.toString() || '50');
    setFormIsOutOfStock(p.isOutOfStock === true || p.stock === 0);
    setFormDesc(p.description || '');
    setFormSpecsList(p.specs && p.specs.length > 0 ? p.specs : []);
    
    // Fill uploaded images slot from existing images
    const currentImages = p.images || [p.image];
    const newImages = ['', '', '', ''];
    for (let i = 0; i < 4; i++) {
      if (currentImages[i]) {
        newImages[i] = currentImages[i];
      }
    }
    setFormImages(newImages);
    setFormPresetImage(p.image || '/src/assets/images/mini_fan_product_1783801510598.jpg');
    setFormError('');
    setSuccessMessage('');
    setViewMode('edit');
  };

  // Specs helper
  const handleAddSpec = () => {
    if (!formSpecInput.trim()) return;
    if (formSpecsList.includes(formSpecInput.trim())) return;
    setFormSpecsList(prev => [...prev, formSpecInput.trim()]);
    setFormSpecInput('');
  };

  const handleRemoveSpec = (specToRemove: string) => {
    setFormSpecsList(prev => prev.filter(s => s !== specToRemove));
  };

  // Cloud Image Upload proxy handler
  const handleImageUpload = async (index: number, file: File) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      const newErrors = [...uploadErrors];
      newErrors[index] = 'Must be an image';
      setUploadErrors(newErrors);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      const newErrors = [...uploadErrors];
      newErrors[index] = 'Image size < 10MB';
      setUploadErrors(newErrors);
      return;
    }

    // Set uploading state
    const newUploading = [...uploadingIndices];
    newUploading[index] = true;
    setUploadingIndices(newUploading);

    const newErrors = [...uploadErrors];
    newErrors[index] = '';
    setUploadErrors(newErrors);

    try {
      // Read as base64 string
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL}/api/upload-image`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: base64data })
          });
          const result = await response.json();
          if (response.ok && result.success) {
            const newImgUrls = [...formImages];
            newImgUrls[index] = result.url;
            setFormImages(newImgUrls);
          } else {
            const errs = [...uploadErrors];
            errs[index] = result.error || 'Upload failed';
            setUploadErrors(errs);
          }
        } catch (uploadErr) {
          console.error('Network image upload error:', uploadErr);
          const errs = [...uploadErrors];
          errs[index] = 'Server error during upload';
          setUploadErrors(errs);
        } finally {
          const finishedUploading = [...uploadingIndices];
          finishedUploading[index] = false;
          setUploadingIndices(finishedUploading);
        }
      };
    } catch (err) {
      console.error('File reading failed:', err);
      const finishedUploading = [...uploadingIndices];
      finishedUploading[index] = false;
      setUploadingIndices(finishedUploading);
    }
  };

  const handleRemoveImageSlot = (index: number) => {
    const newImgUrls = [...formImages];
    newImgUrls[index] = '';
    setFormImages(newImgUrls);
  };

  // CREATE Product Form Submission
  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPrice) {
      setFormError('Please fill out all required fields.');
      return;
    }

    setSubmitting(true);
    setFormError('');

    const activeImages = formImages.filter(url => url !== '');
    const finalMainImage = activeImages.length > 0 ? activeImages[0] : formPresetImage;
    const finalImages = activeImages.length > 0 ? activeImages : [formPresetImage];

    const parsedStock = parseInt(formStock) || 0;
    const finalIsOutOfStock = formIsOutOfStock || parsedStock === 0;

    const newProduct: any = {
      id: 'prod_' + Date.now(),
      name: formName.trim(),
      category: formCategory,
      brand: formBrand,
      image: finalMainImage,
      images: finalImages,
      price: parseFloat(formPrice),
      originalPrice: formOrigPrice ? parseFloat(formOrigPrice) : undefined,
      rating: 5.0,
      reviewsCount: 1,
      specs: formSpecsList.length > 0 ? formSpecsList : ['Premium certified components'],
      colors: [{ name: 'Default Glow', hex: '#6b7280', priceModifier: 0 }],
      sizes: ['Standard'],
      stock: parsedStock,
      quantity: parsedStock,
      isOutOfStock: finalIsOutOfStock,
      sold: 0,
      isNew: true,
      description: formDesc.trim() || 'Premium store item crafted with fine details and quality materials.'
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });

      const data = await response.json();
      if (response.ok && data.success) {
        onUpdateProducts([newProduct, ...products]);
        setSuccessMessage('Product created successfully and synchronized to MongoDB!');
        setTimeout(() => {
          setSuccessMessage('');
          setViewMode('list');
        }, 2000);
      } else {
        setFormError(data.error || 'Failed to save product on the server.');
      }
    } catch (err: any) {
      console.error('Error submitting product:', err);
      // Fallback local save to ensure non-blocking user experience
      onUpdateProducts([newProduct, ...products]);
      setSuccessMessage('Product created successfully (Saved locally, MongoDB server offline).');
      setTimeout(() => {
        setSuccessMessage('');
        setViewMode('list');
      }, 2500);
    } finally {
      setSubmitting(false);
    }
  };

  // EDIT Product Form Submission
  const handleSaveEditProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct || !formName.trim() || !formPrice) {
      setFormError('Please fill out all required fields.');
      return;
    }

    setSubmitting(true);
    setFormError('');

    const activeImages = formImages.filter(url => url !== '');
    const finalMainImage = activeImages.length > 0 ? activeImages[0] : formPresetImage;
    const finalImages = activeImages.length > 0 ? activeImages : [formPresetImage];

    const parsedStock = parseInt(formStock) || 0;
    const finalIsOutOfStock = formIsOutOfStock || parsedStock === 0;

    const updatedProduct: any = {
      ...selectedProduct,
      name: formName.trim(),
      category: formCategory,
      brand: formBrand,
      image: finalMainImage,
      images: finalImages,
      price: parseFloat(formPrice),
      originalPrice: formOrigPrice ? parseFloat(formOrigPrice) : undefined,
      stock: parsedStock,
      quantity: parsedStock,
      isOutOfStock: finalIsOutOfStock,
      specs: formSpecsList.length > 0 ? formSpecsList : selectedProduct.specs,
      description: formDesc.trim() || 'Premium store item.'
    };

    try {
      const response = await fetch(`/api/products/${selectedProduct.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProduct)
      });

      const data = await response.json();
      if (response.ok && data.success) {
        const updatedList = products.map(p => p.id === selectedProduct.id ? updatedProduct : p);
        onUpdateProducts(updatedList);
        setSuccessMessage('Product changes saved successfully & synced to MongoDB!');
        setTimeout(() => {
          setSuccessMessage('');
          setViewMode('list');
        }, 2000);
      } else {
        setFormError(data.error || 'Failed to save product changes in MongoDB.');
      }
    } catch (err) {
      console.error('Error updating product in MongoDB:', err);
      // Fallback local update
      const updatedList = products.map(p => p.id === selectedProduct.id ? updatedProduct : p);
      onUpdateProducts(updatedList);
      setSuccessMessage('Changes applied (Saved locally, MongoDB connection offline).');
      setTimeout(() => {
        setSuccessMessage('');
        setViewMode('list');
      }, 2500);
    } finally {
      setSubmitting(false);
    }
  };

  // DELETE Product Handler
  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('Are you absolutely sure you want to permanently delete this product from the database catalog?')) {
      return;
    }

    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      
      if (response.ok && data.success) {
        onUpdateProducts(products.filter(p => p.id !== productId));
        alert('Product deleted successfully from MongoDB cloud catalog!');
      } else {
        alert(data.error || 'Failed to delete product from database.');
      }
    } catch (err) {
      console.error('Error deleting product:', err);
      // Local fallback deletion
      onUpdateProducts(products.filter(p => p.id !== productId));
      alert('Product deleted from local view (MongoDB offline).');
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm text-left font-sans">
      
      {/* 1. Header with title & dynamic actions */}
      <div className="border-b border-gray-100 pb-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-gray-900 uppercase flex items-center gap-2">
            <Package className="w-5 h-5 text-[#2fae4e]" /> STORES CATALOG MANAGEMENT DESK
          </h2>
          <p className="text-xs text-gray-400 font-semibold mt-1">
            Create, search, update and delete products instantly in MONGODB
          </p>
        </div>

        <div className="flex gap-2">
          {viewMode === 'list' ? (
            <button
              onClick={handleOpenCreate}
              className="bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-black uppercase px-4 py-3 rounded-2xl shadow-sm flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4" /> Create Product
            </button>
          ) : (
            <button
              onClick={() => setViewMode('list')}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-black uppercase px-4 py-3 rounded-2xl flex items-center gap-1 cursor-pointer transition-colors"
            >
              ← Cancel & Back
            </button>
          )}
        </div>
      </div>

      {/* 2. Dynamic Metric Bento Cards (Only visible in list view) */}
      {viewMode === 'list' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-sky-50 border border-sky-100 p-4 rounded-2xl flex flex-col justify-between min-h-[90px]">
            <span className="text-[10px] font-bold text-sky-600 uppercase">Total Catalog Items</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-xl font-black text-slate-800">{stats.totalCount}</span>
              <span className="text-[9px] font-bold text-sky-500 bg-white/80 px-1.5 py-0.5 rounded">Active</span>
            </div>
          </div>

          <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex flex-col justify-between min-h-[90px]">
            <span className="text-[10px] font-bold text-red-600 uppercase">Low Stock Alerts</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-xl font-black text-red-700">{stats.lowStockCount}</span>
              <span className="text-[9px] font-bold text-red-500 bg-white/80 px-1.5 py-0.5 rounded">Action needed</span>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl flex flex-col justify-between min-h-[90px]">
            <span className="text-[10px] font-bold text-orange-600 uppercase">Out of Stock</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-xl font-black text-orange-800">{stats.outOfStockCount}</span>
              <span className="text-[9px] font-bold text-orange-500 bg-white/80 px-1.5 py-0.5 rounded">Sold out</span>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex flex-col justify-between min-h-[90px]">
            <span className="text-[10px] font-bold text-emerald-600 uppercase">Est. Stock Valuation</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-lg font-black text-emerald-800">${stats.totalInventoryValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              <span className="text-[9px] font-bold text-emerald-500 bg-white/80 px-1.5 py-0.5 rounded">Inventory</span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Product Listing Workspace */}
      {viewMode === 'list' && (
        <>
          {/* Controls bar */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
            {/* Search Input bar */}
            <div className="md:col-span-6 relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search products by Name, Brand, ID..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full text-xs font-semibold border border-gray-200 rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white transition-colors placeholder:text-gray-400 shadow-sm"
              />
            </div>

            {/* Category selection */}
            <div className="md:col-span-3">
              <select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value)}
                className="w-full text-xs font-bold border border-gray-200 rounded-2xl px-3 py-3 focus:outline-none focus:border-[#2fae4e] bg-white cursor-pointer shadow-sm"
              >
                <option value="All">All Categories</option>
                {uniqueCategories.filter(cat => cat !== 'All').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Stock filters */}
            <div className="md:col-span-3">
              <select
                value={stockFilter}
                onChange={e => setStockFilter(e.target.value as any)}
                className="w-full text-xs font-bold border border-gray-200 rounded-2xl px-3 py-3 focus:outline-none focus:border-[#2fae4e] bg-white cursor-pointer shadow-sm"
              >
                <option value="All">All Stock Levels</option>
                <option value="Low Stock">Low Stock (&lt; 10)</option>
                <option value="In Stock">In Stock Only</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
          </div>

          {/* Results table */}
          {filteredProducts.length === 0 ? (
            <div className="bg-gray-50 rounded-2xl p-12 border border-gray-100 text-center">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h4 className="font-bold text-gray-700 text-sm">No Products Registered</h4>
              <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
                No matching product found in this filters. Create a new product to add it to catalog.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-gray-100">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-[10px] text-gray-400 font-black uppercase tracking-wider">
                    <th className="p-4">PRODUCT THUMB & NAME</th>
                    <th className="p-4">CATEGORY</th>
                    <th className="p-4">BRAND</th>
                    <th className="p-4">PRICE</th>
                    <th className="p-4">STOCK STATUS</th>
                    <th className="p-4">SALES COUNT</th>
                    <th className="p-4 text-right">CATALOG COMMANDS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-semibold text-gray-700">
                  {filteredProducts.map(p => {
                    const isLowStock = p.stock < 10 && p.stock > 0 && !p.isOutOfStock;
                    const isOutOfStock = p.stock === 0 || p.isOutOfStock === true;

                    return (
                      <tr key={p.id} className="hover:bg-gray-50/40 transition-colors">
                        {/* Thumb & Name */}
                        <td className="p-4 max-w-[280px]">
                          <div className="flex items-center gap-3">
                            <img 
                              src={p.image || 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=80&h=80&fit=crop'} 
                              alt="" 
                              className="w-11 h-11 rounded-xl object-cover border border-gray-100 shrink-0 shadow-sm bg-white"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0">
                              <span className="text-gray-800 font-black text-xs block truncate" title={p.name}>
                                {p.name}
                              </span>
                              <span className="text-[10px] text-gray-400 font-mono block mt-0.5">
                                ID: <span className="text-slate-500 font-bold">{p.id}</span>
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="p-4">
                          <span className="bg-slate-100 text-slate-700 text-[10px] font-black px-2 py-1 rounded-md uppercase">
                            {p.category}
                          </span>
                        </td>

                        {/* Brand */}
                        <td className="p-4 text-gray-500">
                          {p.brand || 'No Brand'}
                        </td>

                        {/* Price */}
                        <td className="p-4">
                          <div className="flex flex-col">
                            <span className="text-[#2fae4e] font-black text-xs">${p.price.toFixed(2)}</span>
                            {p.originalPrice && (
                              <span className="text-[10px] text-gray-400 line-through mt-0.5">${p.originalPrice.toFixed(2)}</span>
                            )}
                          </div>
                        </td>

                        {/* Stock Status */}
                        <td className="p-4">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2.5 h-2.5 rounded-full ${
                              isOutOfStock ? 'bg-red-500' :
                              isLowStock ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'
                            }`}></span>
                            <span className={`text-[11px] font-black ${
                              isOutOfStock ? 'text-red-600' :
                              isLowStock ? 'text-amber-600' : 'text-slate-700'
                            }`}>
                              {p.stock} pcs {isOutOfStock ? '(Sold out)' : isLowStock ? '(Low stock)' : ''}
                            </span>
                          </div>
                        </td>

                        {/* Sales Count */}
                        <td className="p-4">
                          <span className="font-bold text-slate-800">{p.sold || 0} units</span>
                        </td>

                        {/* Actions */}
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleOpenEdit(p)}
                              title="Edit product info"
                              className="p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-lg text-slate-700 cursor-pointer transition-colors"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              title="Delete product permanently"
                              className="p-2 bg-rose-50 hover:bg-rose-100 border border-rose-100 hover:border-rose-200 rounded-lg text-rose-600 cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* 4. Product Forms (Create and Edit workspaces) */}
      {(viewMode === 'create' || viewMode === 'edit') && (
        <form onSubmit={viewMode === 'create' ? handleCreateProduct : handleSaveEditProduct} className="space-y-6">
          
          {/* Header notification inside form */}
          {successMessage && (
            <div className="bg-emerald-50 border border-emerald-100 text-[#2fae4e] text-xs font-bold p-4 rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 animate-bounce" />
              {successMessage}
            </div>
          )}

          {formError && (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold p-4 rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {formError}
            </div>
          )}

          {/* Form grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Field: Product Name */}
            <div className="md:col-span-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5">Product Display Name *</label>
              <input 
                type="text" 
                required 
                placeholder="e.g. Swoo Premium Dual-Speed Mini Fan"
                value={formName} 
                onChange={e => setFormName(e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold shadow-sm"
              />
            </div>

            {/* Field: Category */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5">Category *</label>
              <select 
                value={formCategory} 
                onChange={e => setFormCategory(e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold cursor-pointer shadow-sm"
              >
                <option value="Mini Fan">Mini Fan</option>
                <option value="Jewelry Set">Jewelry Set</option>
                <option value="Earrings">Earrings</option>
                <option value="Jewelry Combo">Jewelry Combo</option>
                <option value="Finger Ring">Finger Ring</option>
                <option value="Bangles">Bangles</option>
                <option value="Earphones">Earphones</option>
                <option value="Gift Packs">Gift Packs</option>
                <option value="T-Shirt">T-Shirt</option>
                <option value="Unisex Attar">Unisex Attar</option>
                <option value="Love Pillow">Love Pillow</option>
              </select>
            </div>

            {/* Field: Brand */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5">Brand Name</label>
              <input 
                type="text" 
                placeholder="e.g. Swoo Mart, GadgetPro, Luxury"
                value={formBrand} 
                onChange={e => setFormBrand(e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold shadow-sm"
              />
            </div>

            {/* Field: Price */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5">Price ($) *</label>
              <input 
                type="number" 
                required 
                step="0.01"
                placeholder="e.g. 29.99"
                value={formPrice} 
                onChange={e => setFormPrice(e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold shadow-sm"
              />
            </div>

            {/* Field: Original Price */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5">MSRP Original Price ($)</label>
              <input 
                type="number" 
                step="0.01"
                placeholder="e.g. 45.00 (Leave empty for no discounts)"
                value={formOrigPrice} 
                onChange={e => setFormOrigPrice(e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold shadow-sm"
              />
            </div>

            {/* Field: Stock quantity */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5">Stock Quantity (In-stock count) *</label>
              <input 
                type="number" 
                required 
                placeholder="e.g. 150"
                value={formStock} 
                onChange={e => {
                  const val = e.target.value;
                  setFormStock(val);
                  if (parseInt(val) === 0) {
                    setFormIsOutOfStock(true);
                  } else {
                    setFormIsOutOfStock(false);
                  }
                }}
                className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold shadow-sm"
              />
            </div>

            {/* Field: Stock Status Option */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5">Stock Availability Status *</label>
              <select 
                value={formIsOutOfStock ? 'outofstock' : 'instock'} 
                onChange={e => {
                  const val = e.target.value === 'outofstock';
                  setFormIsOutOfStock(val);
                  if (val) {
                    setFormStock('0');
                  } else if (formStock === '0') {
                    setFormStock('50');
                  }
                }}
                className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold cursor-pointer shadow-sm"
              >
                <option value="instock">In Stock (Available for purchase)</option>
                <option value="outofstock">Out of Stock (Sold out / Disable purchase)</option>
              </select>
            </div>

            {/* Preset Fallback Option */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5">Fallback Preset Image (Used if no custom image is uploaded)</label>
              <select 
                value={formPresetImage} 
                onChange={e => setFormPresetImage(e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold cursor-pointer shadow-sm"
              >
                <option value="/src/assets/images/mini_fan_product_1783801510598.jpg">Rechargeable Hand Mini Fan</option>
                <option value="/src/assets/images/unisex_attar_perfume_1783801523109.jpg">Amber Oud Unisex Attar</option>
                <option value="/src/assets/images/love_pillow_heart_1783801538048.jpg">Heart Fluffy Plush Pillow</option>
                <option value="/src/assets/images/gift_pack_box_1783801550582.jpg">Premium Teddy Ribbon Gift Hamper</option>
                <option value="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80">Pink Heart Jewelry Set</option>
                <option value="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&auto=format&fit=crop&q=80">Emerald Butterfly Earrings</option>
              </select>
            </div>

            {/* Field: Description */}
            <div className="md:col-span-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5">Product Description Details</label>
              <textarea 
                rows={4}
                placeholder="Write high converting sales descriptions for this product catalog entry..."
                value={formDesc} 
                onChange={e => setFormDesc(e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-semibold shadow-sm leading-relaxed"
              />
            </div>

            {/* 4 Custom Image Upload slots */}
            <div className="md:col-span-2 bg-slate-50 border border-slate-200/60 p-5 rounded-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                <div>
                  <label className="block text-xs font-black text-slate-800 uppercase tracking-tight">
                    CUSTOM PRODUCT IMAGES CLOUD UPLOAD (4 SLOTS)
                  </label>
                  <p className="text-[10px] text-slate-500 font-medium mt-0.5 leading-relaxed">
                    Browse to upload product imagery. Saved in ImgBB cloud storage. The first slot image acts as main thumbnail.
                  </p>
                </div>
                <span className="self-start sm:self-center text-[9px] bg-emerald-50 text-[#2fae4e] font-black px-2.5 py-1 rounded-full border border-emerald-100 uppercase tracking-wider">
                  SECURE SYNCED STORAGE
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[0, 1, 2, 3].map((idx) => (
                  <div key={idx} className="relative flex flex-col items-center">
                    <div className="w-full h-28 border-2 border-dashed border-slate-200 rounded-xl bg-white hover:border-[#2fae4e] transition-colors overflow-hidden flex flex-col items-center justify-center text-center p-2">
                      {formImages[idx] ? (
                        <div className="w-full h-full relative group">
                          <img 
                            src={formImages[idx]} 
                            alt={`Custom product asset ${idx + 1}`} 
                            className="w-full h-full object-cover rounded-lg"
                            referrerPolicy="no-referrer"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveImageSlot(idx)}
                            className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full shadow transition-colors cursor-pointer"
                            title="Remove image"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer p-2">
                          {uploadingIndices[idx] ? (
                            <div className="flex flex-col items-center gap-1">
                              <div className="w-5 h-5 border-2 border-[#2fae4e] border-t-transparent rounded-full animate-spin"></div>
                              <span className="text-[8px] font-black text-[#2fae4e] uppercase animate-pulse">Uploading...</span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center gap-1 text-slate-400">
                              <Upload className="w-4 h-4 text-slate-300" />
                              <span className="text-[9px] font-bold uppercase text-slate-500">Slot {idx + 1}</span>
                              <span className="text-[8px] text-slate-400">Click to browse</span>
                            </div>
                          )}
                          <input 
                            type="file" 
                            accept="image/*" 
                            disabled={uploadingIndices[idx]} 
                            onChange={e => {
                              const f = e.target.files?.[0];
                              if (f) handleImageUpload(idx, f);
                            }}
                            className="hidden" 
                          />
                        </label>
                      )}
                    </div>
                    {uploadErrors[idx] && (
                      <span className="text-[9px] text-rose-500 font-bold mt-1 text-center truncate w-full">{uploadErrors[idx]}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Field: Product specs/highlights */}
            <div className="md:col-span-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5">Product Highlights / Bullet Features</label>
              <div className="flex gap-2 mb-3">
                <input 
                  type="text" 
                  placeholder="e.g. Rechargeable lithium battery with 12h backup"
                  value={formSpecInput}
                  onChange={e => setFormSpecInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddSpec(); } }}
                  className="flex-1 text-xs border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white font-semibold shadow-sm"
                />
                <button
                  type="button"
                  onClick={handleAddSpec}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-black px-4 py-2.5 rounded-xl cursor-pointer uppercase transition-colors"
                >
                  Add
                </button>
              </div>

              {formSpecsList.length === 0 ? (
                <p className="text-[10px] text-gray-400 font-semibold italic">No custom bullet features added yet. A default package checklist will be assigned.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {formSpecsList.map(spec => (
                    <span 
                      key={spec} 
                      className="bg-slate-50 text-slate-700 text-xs font-bold pl-3 pr-2 py-1.5 rounded-full border border-slate-200 flex items-center gap-1"
                    >
                      {spec}
                      <button 
                        type="button" 
                        onClick={() => handleRemoveSpec(spec)} 
                        className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-0.5 rounded-full"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Form Actions footer */}
          <div className="border-t border-gray-100 pt-5 flex justify-end gap-3">
            <button
              type="button"
              disabled={submitting}
              onClick={() => setViewMode('list')}
              className="bg-white hover:bg-gray-50 border border-gray-200 px-5 py-3 rounded-2xl text-xs font-black text-gray-700 uppercase cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#2fae4e] hover:bg-[#228b3c] disabled:opacity-50 text-white text-xs font-black uppercase px-6 py-3 rounded-2xl shadow-sm flex items-center gap-2 cursor-pointer transition-colors"
            >
              {submitting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Saving Product...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  {viewMode === 'create' ? 'Create Product entry' : 'Apply Dynamic changes'}
                </>
              )}
            </button>
          </div>

        </form>
      )}

    </div>
  );
};
