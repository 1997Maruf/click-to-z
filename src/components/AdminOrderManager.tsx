import React, { useState, useMemo } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Coins, 
  Clock, 
  Truck, 
  CheckCircle2, 
  Calendar, 
  Mail, 
  User, 
  MapPin, 
  Phone 
} from 'lucide-react';

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  orderDate: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
  trackingId: string;
  address: {
    city: string;
    street: string;
    phone: string;
  };
}

interface AdminOrderManagerProps {
  orders: Order[];
  handleUpdateOrderStatus: (orderId: string, nextStatus: 'Pending' | 'Processing' | 'Shipped' | 'Delivered') => Promise<void>;
}

export const AdminOrderManager: React.FC<AdminOrderManagerProps> = ({ 
  orders, 
  handleUpdateOrderStatus 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Pending' | 'Processing' | 'Shipped' | 'Delivered'>('All');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Filter & Search Logic
  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      // 1. Status Filter
      if (statusFilter !== 'All' && o.status !== statusFilter) {
        return false;
      }
      // 2. Search Query
      const query = searchQuery.toLowerCase().trim();
      if (!query) return true;

      return (
        o.id.toLowerCase().includes(query) ||
        o.customerName.toLowerCase().includes(query) ||
        o.customerEmail.toLowerCase().includes(query) ||
        o.productName.toLowerCase().includes(query) ||
        (o.trackingId && o.trackingId.toLowerCase().includes(query))
      );
    });
  }, [orders, statusFilter, searchQuery]);

  // Dynamic Metrics for current filter
  const metrics = useMemo(() => {
    const total = orders.length;
    const pending = orders.filter(o => o.status === 'Pending').length;
    const processing = orders.filter(o => o.status === 'Processing').length;
    const shipped = orders.filter(o => o.status === 'Shipped').length;
    const delivered = orders.filter(o => o.status === 'Delivered').length;

    const totalRevenue = orders.reduce((sum, o) => sum + (o.price * o.quantity), 0);
    const pendingRevenue = orders
      .filter(o => o.status === 'Pending' || o.status === 'Processing')
      .reduce((sum, o) => sum + (o.price * o.quantity), 0);

    return {
      total,
      pending,
      processing,
      shipped,
      delivered,
      totalRevenue,
      pendingRevenue
    };
  }, [orders]);

  const onStatusChange = async (orderId: string, status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered') => {
    setUpdatingId(orderId);
    try {
      await handleUpdateOrderStatus(orderId, status);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm text-left font-sans">
      
      {/* Header section with icon */}
      <div className="border-b border-gray-100 pb-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-gray-900 uppercase flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#2fae4e]" /> ADMINISTRATOR ORDER DISPATCH STATION
          </h2>
          <p className="text-xs text-gray-400 font-semibold mt-1">
            Persist status transitions dynamically to your cloud MongoDB database
          </p>
        </div>

        {/* Dynamic Sync Badge */}
        <div className="flex items-center gap-1.5 self-start bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1.5 rounded-full text-[10px] font-black">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          REALTIME MONGO SYNC ENABLED
        </div>
      </div>

      {/* Mini-Bento Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        
        <div className="bg-[#FFE2E5] p-4 rounded-2xl flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] font-bold text-gray-500 uppercase">Total Orders</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-xl font-black text-slate-800">{metrics.total}</span>
            <span className="text-[9px] font-bold text-[#FA5A7D] bg-white/60 px-1.5 py-0.5 rounded">All time</span>
          </div>
        </div>

        <div className="bg-[#FFF4DE] p-4 rounded-2xl flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] font-bold text-gray-500 uppercase">Pending Review</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-xl font-black text-amber-700">{metrics.pending + metrics.processing}</span>
            <span className="text-[9px] font-bold text-amber-600 bg-white/60 px-1.5 py-0.5 rounded">Needs action</span>
          </div>
        </div>

        <div className="bg-[#DCFCE7] p-4 rounded-2xl flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] font-bold text-gray-500 uppercase">Dispatched / Sent</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-xl font-black text-emerald-800">{metrics.shipped + metrics.delivered}</span>
            <span className="text-[9px] font-bold text-emerald-600 bg-white/60 px-1.5 py-0.5 rounded">Success</span>
          </div>
        </div>

        <div className="bg-[#F3E8FF] p-4 rounded-2xl flex flex-col justify-between min-h-[90px]">
          <span className="text-[10px] font-bold text-gray-500 uppercase">Orders Turnover</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-lg font-black text-purple-800">${metrics.totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
            <span className="text-[9px] font-bold text-purple-600 bg-white/60 px-1.5 py-0.5 rounded">Net Gross</span>
          </div>
        </div>

      </div>

      {/* Control row with Filters & Search bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6">
        
        {/* Status filters */}
        <div className="flex flex-wrap gap-1.5 bg-gray-50 p-1 rounded-2xl border border-gray-100 w-max max-w-full">
          {(['All', 'Pending', 'Processing', 'Shipped', 'Delivered'] as const).map(pill => {
            const isActive = statusFilter === pill;
            const count = pill === 'All' ? metrics.total 
              : pill === 'Pending' ? metrics.pending
              : pill === 'Processing' ? metrics.processing
              : pill === 'Shipped' ? metrics.shipped
              : metrics.delivered;

            return (
              <button
                key={pill}
                onClick={() => setStatusFilter(pill)}
                className={`px-3 py-2 rounded-xl text-[10px] md:text-xs font-black uppercase transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-[#2fae4e] text-white shadow-sm' 
                    : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100/50'
                }`}
              >
                {pill} <span className={`ml-1 text-[9px] font-mono px-1.5 py-0.5 rounded ${isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input bar */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search by ID, customer name, email, product or tracking..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full text-xs font-semibold border border-gray-200 rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white transition-colors placeholder:text-gray-400 shadow-sm"
          />
        </div>

      </div>

      {/* Database sync information statement */}
      {filteredOrders.length === 0 ? (
        <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 text-center">
          <ShoppingBag className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <h4 className="font-bold text-gray-700 text-sm">No Orders Found</h4>
          <p className="text-xs text-gray-400 mt-1 max-w-md mx-auto">
            We couldn't find any orders matching "{searchQuery || statusFilter}". Go to Checkout page to place new orders.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-100">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-[10px] text-gray-400 font-black uppercase tracking-wider">
                <th className="p-4">ORDER ID & DATE</th>
                <th className="p-4">CUSTOMER INFO</th>
                <th className="p-4">PRODUCT DETAIL</th>
                <th className="p-4">AMOUNT</th>
                <th className="p-4">DELIVERY DETAILS</th>
                <th className="p-4">STATUS</th>
                <th className="p-4 text-right">DATABASE TRANSITION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-semibold text-gray-700">
              {filteredOrders.map(o => {
                const totalVal = o.price * o.quantity;
                const isUpdating = updatingId === o.id;

                return (
                  <tr key={o.id} className="hover:bg-gray-50/40 transition-colors">
                    
                    {/* ID & Date */}
                    <td className="p-4">
                      <span className="text-[#2fae4e] font-black text-xs block">{o.id}</span>
                      <span className="text-[10px] text-gray-400 font-semibold mt-1 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-gray-400" /> {o.orderDate}
                      </span>
                    </td>

                    {/* Customer Info */}
                    <td className="p-4 min-w-[140px]">
                      <span className="font-black text-slate-800 flex items-center gap-1">
                        <User className="w-3 h-3 text-slate-400" /> {o.customerName}
                      </span>
                      <span className="text-[10px] text-gray-400 font-semibold mt-0.5 flex items-center gap-1 block max-w-[150px] truncate" title={o.customerEmail}>
                        <Mail className="w-3 h-3 text-gray-400" /> {o.customerEmail}
                      </span>
                    </td>

                    {/* Product Details with miniature thumbnail */}
                    <td className="p-4 max-w-[200px]">
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={o.productImage || 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=50&h=50&fit=crop'} 
                          alt="" 
                          className="w-9 h-9 rounded-lg object-cover border border-gray-100 shrink-0 shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <span className="text-gray-800 font-black truncate block text-[11px]" title={o.productName}>
                            {o.productName}
                          </span>
                          <span className="text-[10px] text-gray-400 font-bold block mt-0.5">
                            Qty: <span className="text-slate-700 font-black">{o.quantity}</span> • ${o.price.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Order Amount */}
                    <td className="p-4">
                      <span className="font-black text-slate-900 text-xs">${totalVal.toFixed(2)}</span>
                    </td>

                    {/* Delivery & Address */}
                    <td className="p-4 text-[11px]">
                      <div className="flex flex-col gap-0.5 text-gray-500 max-w-[140px] truncate">
                        <span className="flex items-center gap-1 font-bold text-gray-700">
                          <MapPin className="w-3 h-3 text-red-400 shrink-0" /> {o.address?.city || 'Dhaka'}
                        </span>
                        <span className="text-[9px] text-gray-400 font-semibold truncate block" title={o.address?.street}>
                          {o.address?.street || 'No street info'}
                        </span>
                        <span className="text-[9px] text-gray-400 font-semibold block">
                          <Phone className="w-2.5 h-2.5 text-gray-400 inline mr-0.5" /> {o.address?.phone || '+880'}
                        </span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase inline-flex items-center gap-1 ${
                        o.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                        o.status === 'Shipped' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' :
                        o.status === 'Processing' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 
                        'bg-rose-50 text-rose-600 border border-rose-100'
                      }`}>
                        {o.status === 'Delivered' && <CheckCircle2 className="w-2.5 h-2.5" />}
                        {o.status === 'Shipped' && <Truck className="w-2.5 h-2.5" />}
                        {o.status === 'Processing' && <Clock className="w-2.5 h-2.5" />}
                        {o.status === 'Pending' && <Clock className="w-2.5 h-2.5" />}
                        {o.status}
                      </span>
                    </td>

                    {/* Action Selector */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {isUpdating && (
                          <div className="w-3.5 h-3.5 border-2 border-[#2fae4e] border-t-transparent rounded-full animate-spin"></div>
                        )}
                        <select
                          value={o.status}
                          disabled={isUpdating}
                          onChange={e => onStatusChange(o.id, e.target.value as any)}
                          className="text-[11px] font-bold border border-gray-200 rounded-xl p-2 focus:outline-none focus:border-[#2fae4e] bg-white cursor-pointer hover:bg-gray-50 transition-colors disabled:opacity-50"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};
