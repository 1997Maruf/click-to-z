import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, User, Users, ShoppingBag, Package, Settings, 
  PlusCircle, Search, Trash2, Edit, TrendingUp, Coins, Truck, 
  FileText, CheckCircle, Clock, AlertTriangle, MapPin, 
  UserCheck, BarChart3, HelpCircle, Send, RefreshCw, 
  DollarSign, Check, Lock, Unlock, Eye, MessageSquare, X, Sparkles, AlertCircle,
  ShieldCheck, LogOut, Sliders, UserPlus, Globe, Upload
} from 'lucide-react';
import { Product } from '../types';
import { useTranslation } from '../context/LanguageContext';
import { AdminOrderManager } from '../components/AdminOrderManager';
import { AdminProductManager } from '../components/AdminProductManager';

interface DashboardPageProps {
  currentUser: { name: string; email: string; role?: 'user' | 'sub_admin' | 'admin' } | null;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  products: Product[];
  onUpdateProducts: (products: Product[]) => void;
}

// Interfaces for mock state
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

interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  status: 'Open' | 'Replied' | 'Closed';
  createdAt: string;
  messages: {
    sender: 'user' | 'admin' | 'system';
    text: string;
    timestamp: string;
  }[];
}

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
  street: string;
  role: 'user' | 'sub_admin' | 'admin';
}

export default function DashboardPage({ 
  currentUser, 
  onLogout, 
  onNavigate, 
  products, 
  onUpdateProducts 
}: DashboardPageProps) {
  const { t } = useTranslation();

  // 1. Role Sandbox State (Allows the user to easily toggle between roles for inspection)
  const [simulatedRole, setSimulatedRole] = useState<'user' | 'sub_admin' | 'admin'>('user');

  // Initialize simulatedRole based on logged in user's role if available
  useEffect(() => {
    if (currentUser?.role) {
      setSimulatedRole(currentUser.role);
    } else if (currentUser) {
      // If user's email matches admin email patterns, make them admin
      const emailLower = currentUser.email ? currentUser.email.toLowerCase() : "";
      if (emailLower === 'mdmarufmeze@gmail.com' || emailLower === 'mdmarufmeze@gamil.com' || emailLower.includes('admin')) {
        setSimulatedRole('admin');
      } else if (emailLower.includes('sub')) {
        setSimulatedRole('sub_admin');
      } else {
        setSimulatedRole('user');
      }
    }
  }, [currentUser]);

  // 2. Orders list state
  const [orders, setOrders] = useState<Order[]>([]);

  // 3. Support Tickets state
  const [tickets, setTickets] = useState<SupportTicket[]>([]);

  // 4. Users list state
  const [usersList, setUsersList] = useState<UserProfile[]>([]);

  // 5. Profile / Address Settings State
  const [profile, setProfile] = useState<UserProfile>(() => {
    const currentEmail = currentUser?.email || 'doug@example.com';
    return {
      name: currentUser?.name || 'Guest User',
      email: currentEmail,
      phone: '+880 1711-000000',
      city: 'Dhaka',
      street: 'Gulshan 2, Avenue 4',
      role: currentUser?.role || 'user'
    };
  });

  // Keep localStorage updated when lists change
  useEffect(() => {
    localStorage.setItem('swoo_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('swoo_tickets', JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem('swoo_users_list', JSON.stringify(usersList));
  }, [usersList]);

  // Sync profile edits back to active users list
  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUsersList(prev => prev.map(u => u.email === profile.email ? { ...profile } : u));
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const [profileSaved, setProfileSaved] = useState(false);

  // User views state
  const [activeUserSubTab, setActiveUserSubTab] = useState<'profile' | 'orders' | 'support'>('orders');
  const [selectedUserOrder, setSelectedUserOrder] = useState<Order | null>(null);
  const [newTicketSubject, setNewTicketSubject] = useState('');
  const [newTicketCat, setNewTicketCat] = useState('General Support');
  const [newTicketMsg, setNewTicketMsg] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [replyMsgText, setReplyMsgText] = useState('');

  // Daily Metrics & Cycle simulator state
  const [todaySales, setTodaySales] = useState<number>(() => {
    const saved = localStorage.getItem('swoo_today_sales');
    return saved ? parseFloat(saved) : 1240.00;
  });
  const [todayOrders, setTodayOrders] = useState<number>(() => {
    const saved = localStorage.getItem('swoo_today_orders');
    return saved ? parseInt(saved) : 12;
  });
  const [todayProductsSold, setTodayProductsSold] = useState<number>(() => {
    const saved = localStorage.getItem('swoo_today_products_sold');
    return saved ? parseInt(saved) : 18;
  });
  const [todayProfit, setTodayProfit] = useState<number>(() => {
    const saved = localStorage.getItem('swoo_today_profit');
    return saved ? parseFloat(saved) : 480.00;
  });
  const [todayNewCustomers, setTodayNewCustomers] = useState<number>(() => {
    const saved = localStorage.getItem('swoo_today_new_customers');
    return saved ? parseInt(saved) : 4;
  });

  // Overall Lifetime Metrics (Bottom state)
  const [lifetimeSales, setLifetimeSales] = useState<number>(() => {
    const saved = localStorage.getItem('swoo_lifetime_sales');
    return saved ? parseFloat(saved) : 24850.00;
  });
  const [lifetimeOrders, setLifetimeOrders] = useState<number>(() => {
    const saved = localStorage.getItem('swoo_lifetime_orders');
    return saved ? parseInt(saved) : 184;
  });
  const [lifetimeProfit, setLifetimeProfit] = useState<number>(() => {
    const saved = localStorage.getItem('swoo_lifetime_profit');
    return saved ? parseFloat(saved) : 9820.00;
  });
  const [lifetimeProductsSold, setLifetimeProductsSold] = useState<number>(() => {
    const saved = localStorage.getItem('swoo_lifetime_products_sold');
    return saved ? parseInt(saved) : 312;
  });
  const [lifetimeCustomers, setLifetimeCustomers] = useState<number>(() => {
    const saved = localStorage.getItem('swoo_lifetime_customers');
    return saved ? parseInt(saved) : 89;
  });

  const [transitionSuccess, setTransitionSuccess] = useState(false);
  const [transferredStats, setTransferredStats] = useState<{
    sales: number;
    orders: number;
    profit: number;
    products: number;
    customers: number;
  } | null>(null);

  const [loadingAnalytics, setLoadingAnalytics] = useState(false);

  // Load live MongoDB analytics and data collections
  const loadRealDashboardData = async () => {
    setLoadingAnalytics(true);
    try {
      // 1. Fetch live analytics from MongoDB
      const resAnal = await fetch(
        `${import.meta.env.VITE_API_URL}/api/admin/analytics`,
      );
      const dataAnal = await resAnal.json();
      if (dataAnal.success && dataAnal.stats) {
        const s = dataAnal.stats;
        setTodaySales(s.todaySales);
        setTodayOrders(s.todayOrders);
        setTodayProductsSold(s.todayProductsSold);
        setTodayProfit(s.todayProfit);
        setTodayNewCustomers(s.todayNewCustomers);

        setLifetimeSales(s.lifetimeSales);
        setLifetimeOrders(s.lifetimeOrders);
        setLifetimeProfit(s.lifetimeProfit);
        setLifetimeProductsSold(s.lifetimeProductsSold);
        setLifetimeCustomers(s.lifetimeCustomers);

        if (s.topProducts && s.topProducts.length > 0) setTopProductsStats(s.topProducts);
        if (s.countrySales && s.countrySales.length > 0) setCountrySales(s.countrySales);
        if (s.revenueDays && s.revenueDays.length > 0) setRevenueDays(s.revenueDays);
        if (s.visitorInsights) setVisitorInsights(s.visitorInsights);
        if (s.satisfactionValues) setSatisfactionValues(s.satisfactionValues);
        if (s.targetReality && s.targetReality.length > 0) setTargetReality(s.targetReality);
      }

      // 2. Fetch real orders from MongoDB
      const resOrders = await fetch(
        `${import.meta.env.VITE_API_URL}/api/orders`,
      );
      const dataOrders = await resOrders.json();
      if (Array.isArray(dataOrders)) {
        setOrders(dataOrders);
      }

      // 3. Fetch real tickets from MongoDB
      const resTickets = await fetch(`${import.meta.env.VITE_API_URL}/api/tickets`);
      const dataTickets = await resTickets.json();
      if (Array.isArray(dataTickets)) {
        setTickets(dataTickets);
      }

      // 4. Fetch real registered users list from MongoDB
      const resUsers = await fetch(`${import.meta.env.VITE_API_URL}/api/users`);
      const dataUsers = await resUsers.json();
      if (Array.isArray(dataUsers)) {
        setUsersList(dataUsers);
      }
    } catch (err) {
      console.error("Failed to load real database analytics & collections:", err);
    } finally {
      setLoadingAnalytics(false);
    }
  };

  useEffect(() => {
    loadRealDashboardData();
  }, []);

  // Sync these metrics to localStorage
  useEffect(() => {
    localStorage.setItem('swoo_today_sales', todaySales.toString());
    localStorage.setItem('swoo_today_orders', todayOrders.toString());
    localStorage.setItem('swoo_today_products_sold', todayProductsSold.toString());
    localStorage.setItem('swoo_today_profit', todayProfit.toString());
    localStorage.setItem('swoo_today_new_customers', todayNewCustomers.toString());

    localStorage.setItem('swoo_lifetime_sales', lifetimeSales.toString());
    localStorage.setItem('swoo_lifetime_orders', lifetimeOrders.toString());
    localStorage.setItem('swoo_lifetime_profit', lifetimeProfit.toString());
    localStorage.setItem('swoo_lifetime_products_sold', lifetimeProductsSold.toString());
    localStorage.setItem('swoo_lifetime_customers', lifetimeCustomers.toString());
  }, [todaySales, todayOrders, todayProductsSold, todayProfit, todayNewCustomers, lifetimeSales, lifetimeOrders, lifetimeProfit, lifetimeProductsSold, lifetimeCustomers]);

  const handleEndDayTransition = () => {
    // Update lifetime statistics
    setLifetimeSales(prev => prev + todaySales);
    setLifetimeOrders(prev => prev + todayOrders);
    setLifetimeProfit(prev => prev + todayProfit);
    setLifetimeProductsSold(prev => prev + todayProductsSold);
    setLifetimeCustomers(prev => prev + todayNewCustomers);

    // Save what was transferred
    setTransferredStats({
      sales: todaySales,
      orders: todayOrders,
      profit: todayProfit,
      products: todayProductsSold,
      customers: todayNewCustomers
    });

    // Reset Today's Stats to 0
    setTodaySales(0);
    setTodayOrders(0);
    setTodayProductsSold(0);
    setTodayProfit(0);
    setTodayNewCustomers(0);

    setTransitionSuccess(true);
    setTimeout(() => {
      setTransitionSuccess(false);
    }, 6000);
  };

  // --- DYNAMIC GRAPH DATA STATES & SIMULATOR ---
  // 1. Visitor Insights State (Loyal, New, Unique customers)
  const [visitorInsights, setVisitorInsights] = useState(() => {
    const saved = localStorage.getItem('swoo_visitor_insights');
    return saved ? JSON.parse(saved) : {
      loyal: [340, 380, 350, 300, 280, 310, 320, 340, 310, 290, 280, 240],
      newCust: [250, 210, 180, 150, 240, 300, 350, 320, 280, 260, 210, 180],
      unique: [310, 330, 390, 350, 320, 360, 310, 290, 330, 310, 290, 250]
    };
  });

  // 2. Total Revenue Weekday state
  const [revenueDays, setRevenueDays] = useState(() => {
    const saved = localStorage.getItem('swoo_revenue_days');
    return saved ? JSON.parse(saved) : [
      { day: 'Mon', onlinePct: 70, offlinePct: 65 },
      { day: 'Tue', onlinePct: 80, offlinePct: 55 },
      { day: 'Wed', onlinePct: 40, offlinePct: 95 },
      { day: 'Thu', onlinePct: 75, offlinePct: 35 },
      { day: 'Fri', onlinePct: 60, offlinePct: 50 },
      { day: 'Sat', onlinePct: 82, offlinePct: 62 },
      { day: 'Sun', onlinePct: 90, offlinePct: 52 },
    ];
  });

  // 3. Customer Satisfaction state
  const [satisfactionValues, setSatisfactionValues] = useState(() => {
    const saved = localStorage.getItem('swoo_satisfaction_values');
    return saved ? JSON.parse(saved) : {
      lastMonth: [60, 30, 65, 45, 55],
      thisMonth: [40, 20, 45, 25, 35],
      lastMonthTotal: 3004,
      thisMonthTotal: 4504
    };
  });

  // 4. Target vs Reality state
  const [targetReality, setTargetReality] = useState(() => {
    const saved = localStorage.getItem('swoo_target_reality');
    return saved ? JSON.parse(saved) : [
      { month: 'Jan', target: 65, reality: 55 },
      { month: 'Feb', target: 70, reality: 58 },
      { month: 'Mar', target: 85, reality: 48 },
      { month: 'Apr', target: 95, reality: 75 },
      { month: 'May', target: 88, reality: 79 },
      { month: 'Jun', target: 98, reality: 82 },
      { month: 'Jul', target: 98, reality: 85 }
    ];
  });

  // 5. Top Products state
  const [topProductsStats, setTopProductsStats] = useState(() => {
    const saved = localStorage.getItem('swoo_top_products_stats');
    return saved ? JSON.parse(saved) : [
      { rank: '01', name: 'Home Decor Range', progress: 45, color: 'bg-[#0095FF]', border: 'border-blue-200', textCol: 'text-blue-600', bgCol: 'bg-blue-50' },
      { rank: '02', name: "Disney Princess Pink Bag 18'", progress: 29, color: 'bg-[#00E096]', border: 'border-green-200', textCol: 'text-green-600', bgCol: 'bg-green-50' },
      { rank: '03', name: 'Bathroom Essentials', progress: 18, color: 'bg-[#BF5AF2]', border: 'border-purple-200', textCol: 'text-purple-600', bgCol: 'bg-purple-50' },
      { rank: '04', name: 'Apple Smartwatches', progress: 25, color: 'bg-[#FF947A]', border: 'border-orange-200', textCol: 'text-orange-600', bgCol: 'bg-orange-50' }
    ];
  });

  // 6. Country Sales state
  const [countrySales, setCountrySales] = useState(() => {
    const saved = localStorage.getItem('swoo_country_sales');
    return saved ? JSON.parse(saved) : [
      { country: 'USA', pct: 45, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100', pinSize: 12, pinX: 45, pinY: 30, fillColor: '#FFA500' },
      { country: 'China', pct: 38, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100', pinSize: 14, pinX: 140, pinY: 35, fillColor: '#A389F4' },
      { country: 'Brazil', pct: 22, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', pinSize: 11, pinX: 70, pinY: 70, fillColor: '#FA5A7D' },
      { country: 'Indo', pct: 15, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100', pinSize: 9, pinX: 165, pinY: 65, fillColor: '#00E096' },
    ];
  });

  // 7. Volume vs Service state
  const [volumeService, setVolumeService] = useState(() => {
    const saved = localStorage.getItem('swoo_volume_service');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.bars || parsed.points)) {
          return {
            volumeTotal: parsed.volumeTotal ?? 1135,
            serviceTotal: parsed.serviceTotal ?? 635,
            bars: parsed.bars || parsed.points
          };
        }
      } catch (e) {
        console.error(e);
      }
    }
    return {
      volumeTotal: 1135,
      serviceTotal: 635,
      bars: [
        { val1: 40, val2: 45 },
        { val1: 65, val2: 50 },
        { val1: 85, val2: 55 },
        { val1: 72, val2: 60 },
        { val1: 50, val2: 65 },
        { val1: 62, val2: 70 }
      ]
    };
  });

  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);

  // Sync chart states to localStorage
  useEffect(() => {
    localStorage.setItem('swoo_visitor_insights', JSON.stringify(visitorInsights));
    localStorage.setItem('swoo_revenue_days', JSON.stringify(revenueDays));
    localStorage.setItem('swoo_satisfaction_values', JSON.stringify(satisfactionValues));
    localStorage.setItem('swoo_target_reality', JSON.stringify(targetReality));
    localStorage.setItem('swoo_top_products_stats', JSON.stringify(topProductsStats));
    localStorage.setItem('swoo_country_sales', JSON.stringify(countrySales));
    localStorage.setItem('swoo_volume_service', JSON.stringify(volumeService));
  }, [visitorInsights, revenueDays, satisfactionValues, targetReality, topProductsStats, countrySales, volumeService]);

  // Action: Trigger Simulated Live Sale with Dynamic Graph updates!
  const handleSimulateSale = () => {
    const randAmt = parseFloat((Math.random() * 180 + 20).toFixed(2));
    const randProfit = parseFloat((randAmt * 0.45).toFixed(2));
    const randItems = Math.floor(Math.random() * 2) + 1;
    const isNewCust = Math.random() > 0.4;

    // 1. Update Today's counters
    setTodaySales(prev => prev + randAmt);
    setTodayOrders(prev => prev + 1);
    setTodayProductsSold(prev => prev + randItems);
    setTodayProfit(prev => prev + randProfit);
    if (isNewCust) {
      setTodayNewCustomers(prev => prev + 1);
    }

    // 2. Update Visitor Insights (increase July/latest data points)
    setVisitorInsights(prev => {
      const loyalCopy = [...prev.loyal];
      const newCopy = [...prev.newCust];
      const uniqueCopy = [...prev.unique];
      
      const targetIdx = 6; // July
      loyalCopy[targetIdx] = Math.min(400, loyalCopy[targetIdx] + Math.floor(Math.random() * 25 + 10));
      newCopy[targetIdx] = Math.min(400, newCopy[targetIdx] + Math.floor(Math.random() * 15 + 10));
      uniqueCopy[targetIdx] = Math.min(400, uniqueCopy[targetIdx] + Math.floor(Math.random() * 30 + 15));
      
      return { loyal: loyalCopy, newCust: newCopy, unique: uniqueCopy };
    });

    // 3. Update Total Revenue Sundays (Sunday, index 6)
    setRevenueDays(prev => {
      const copy = [...prev];
      copy[6].onlinePct = Math.min(100, copy[6].onlinePct + Math.floor(Math.random() * 5 + 2));
      copy[6].offlinePct = Math.min(100, copy[6].offlinePct + Math.floor(Math.random() * 4 + 1));
      return copy;
    });

    // 4. Update Customer Satisfaction (Lowering target coordinate on SVG = higher peaks)
    setSatisfactionValues(prev => {
      const copyThis = [...prev.thisMonth];
      copyThis[3] = Math.max(10, copyThis[3] - Math.floor(Math.random() * 5 + 2));
      return {
        ...prev,
        thisMonth: copyThis,
        thisMonthTotal: prev.thisMonthTotal + Math.floor(randAmt)
      };
    });

    // 5. Update Target vs Reality July
    setTargetReality(prev => {
      const copy = [...prev];
      const julIdx = 6;
      copy[julIdx].reality = Math.min(100, copy[julIdx].reality + Math.floor(Math.random() * 5 + 2));
      return copy;
    });

    // 6. Update Top Products
    setTopProductsStats(prev => {
      const copy = [...prev];
      const idx = Math.floor(Math.random() * copy.length);
      copy[idx].progress = Math.min(100, copy[idx].progress + Math.floor(Math.random() * 6 + 2));
      return copy;
    });

    // 7. Update Country Sales and Map Pin Pulse
    setCountrySales(prev => {
      const copy = [...prev];
      const idx = Math.floor(Math.random() * copy.length);
      copy[idx].pct = Math.min(100, copy[idx].pct + Math.floor(Math.random() * 3 + 1));
      copy[idx].pinSize = Math.min(24, copy[idx].pinSize + 1);
      return copy;
    });

    // 8. Update Volume vs Service Level
    setVolumeService(prev => {
      const copyBars = [...prev.bars];
      const idx = copyBars.length - 1;
      copyBars[idx].val1 = Math.min(100, copyBars[idx].val1 + Math.floor(Math.random() * 8 + 2));
      copyBars[idx].val2 = Math.min(100, copyBars[idx].val2 + Math.floor(Math.random() * 6 + 2));
      return {
        volumeTotal: prev.volumeTotal + randItems * 3,
        serviceTotal: prev.serviceTotal + randItems * 2,
        bars: copyBars
      };
    });

    // 9. Simulation Log
    const buyers = ['Md Maruf', 'Afsana Swoo', 'Emily Cooper', 'Sajib Rahman', 'Douglas Vance', 'Samantha Paul', 'Arif Chowdhury'];
    const productsListSim = ['Mini Fan', 'Crystal Jewelry Set', 'Plush Pillow', 'Unisex Attar', 'Premium Earphones', 'Trendy Sweatshirt'];
    const chosenBuyer = buyers[Math.floor(Math.random() * buyers.length)];
    const chosenProd = productsListSim[Math.floor(Math.random() * productsListSim.length)];
    const newLog = `🛒 [SIMULATOR] ${chosenBuyer} placed a live order for ${chosenProd} ($${randAmt.toFixed(2)}) • Today's metrics & all 6 graphs refreshed!`;
    setSimulationLogs(prev => [newLog, ...prev.slice(0, 4)]);
  };

  // Reset Simulated Graph Data
  const handleResetSimulatedData = () => {
    localStorage.removeItem('swoo_visitor_insights');
    localStorage.removeItem('swoo_revenue_days');
    localStorage.removeItem('swoo_satisfaction_values');
    localStorage.removeItem('swoo_target_reality');
    localStorage.removeItem('swoo_top_products_stats');
    localStorage.removeItem('swoo_country_sales');
    localStorage.removeItem('swoo_volume_service');

    setVisitorInsights({
      loyal: [340, 380, 350, 300, 280, 310, 320, 340, 310, 290, 280, 240],
      newCust: [250, 210, 180, 150, 240, 300, 350, 320, 280, 260, 210, 180],
      unique: [310, 330, 390, 350, 320, 360, 310, 290, 330, 310, 290, 250]
    });
    setRevenueDays([
      { day: 'Mon', onlinePct: 70, offlinePct: 65 },
      { day: 'Tue', onlinePct: 80, offlinePct: 55 },
      { day: 'Wed', onlinePct: 40, offlinePct: 95 },
      { day: 'Thu', onlinePct: 75, offlinePct: 35 },
      { day: 'Fri', onlinePct: 60, offlinePct: 50 },
      { day: 'Sat', onlinePct: 82, offlinePct: 62 },
      { day: 'Sun', onlinePct: 90, offlinePct: 52 },
    ]);
    setSatisfactionValues({
      lastMonth: [60, 30, 65, 45, 55],
      thisMonth: [40, 20, 45, 25, 35],
      lastMonthTotal: 3004,
      thisMonthTotal: 4504
    });
    setTargetReality([
      { month: 'Jan', target: 65, reality: 55 },
      { month: 'Feb', target: 70, reality: 58 },
      { month: 'Mar', target: 85, reality: 48 },
      { month: 'Apr', target: 95, reality: 75 },
      { month: 'May', target: 88, reality: 79 },
      { month: 'Jun', target: 98, reality: 82 },
      { month: 'Jul', target: 98, reality: 85 }
    ]);
    setTopProductsStats([
      { rank: '01', name: 'Home Decor Range', progress: 45, color: 'bg-[#0095FF]', border: 'border-blue-200', textCol: 'text-blue-600', bgCol: 'bg-blue-50' },
      { rank: '02', name: "Disney Princess Pink Bag 18'", progress: 29, color: 'bg-[#00E096]', border: 'border-green-200', textCol: 'text-green-600', bgCol: 'bg-green-50' },
      { rank: '03', name: 'Bathroom Essentials', progress: 18, color: 'bg-[#BF5AF2]', border: 'border-purple-200', textCol: 'text-purple-600', bgCol: 'bg-purple-50' },
      { rank: '04', name: 'Apple Smartwatches', progress: 25, color: 'bg-[#FF947A]', border: 'border-orange-200', textCol: 'text-orange-600', bgCol: 'bg-orange-50' }
    ]);
    setCountrySales([
      { country: 'USA', pct: 45, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100', pinSize: 12, pinX: 45, pinY: 30, fillColor: '#FFA500' },
      { country: 'China', pct: 38, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100', pinSize: 14, pinX: 140, pinY: 35, fillColor: '#A389F4' },
      { country: 'Brazil', pct: 22, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', pinSize: 11, pinX: 70, pinY: 70, fillColor: '#FA5A7D' },
      { country: 'Indo', pct: 15, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100', pinSize: 9, pinX: 165, pinY: 65, fillColor: '#00E096' },
    ]);
    setVolumeService({
      volumeTotal: 1135,
      serviceTotal: 635,
      bars: [
        { val1: 40, val2: 45 },
        { val1: 65, val2: 50 },
        { val1: 85, val2: 55 },
        { val1: 72, val2: 60 },
        { val1: 50, val2: 65 },
        { val1: 62, val2: 70 }
      ]
    });
    setSimulationLogs(['🔄 Simulation database reset back to factory defaults!']);
  };
  // ---------------------------------------------

  // Helper to convert array of metrics into an SVG path on viewBox="0 0 100 100"
  const getVisitorPath = (data: number[]) => {
    return data.map((val, idx) => {
      const x = (idx / (data.length - 1)) * 100;
      const y = 95 - (Math.min(val, 400) / 400) * 80;
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  const getSatisfactionPath = (data: number[]) => {
    return data.map((val, idx) => {
      const x = (idx / (data.length - 1)) * 100;
      const y = val; // direct coordinates
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  const getSatisfactionAreaPath = (data: number[]) => {
    if (data.length === 0) return '';
    const linePath = getSatisfactionPath(data);
    return `${linePath} L 100 100 L 0 100 Z`;
  };

  // Sub-Admin state variables
  const [subAdminTab, setSubAdminTab] = useState<'orders' | 'inventory' | 'tickets'>('orders');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchProductQuery, setSearchProductQuery] = useState('');

  // Admin state variables
  const [adminTab, setAdminTab] = useState<'analytics' | 'orders' | 'products' | 'roles' | 'new-product' | 'settings' | 'mongodb'>('analytics');
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdOrigPrice, setNewProdOrigPrice] = useState('');
  const [newProdCat, setNewProdCat] = useState('Mini Fan');
  const [newProdBrand, setNewProdBrand] = useState('GadgetPro');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState('/src/assets/images/mini_fan_product_1783801510598.jpg');
  const [newProdSpec, setNewProdSpec] = useState('');
  const [newProdSpecsList, setNewProdSpecsList] = useState<string[]>([]);
  const [newProdSaved, setNewProdSaved] = useState(false);
  const [newProdError, setNewProdError] = useState('');

  // 4 image upload slots state variables
  const [uploadedImages, setUploadedImages] = useState<string[]>(['', '', '', '']);
  const [uploadErrors, setUploadErrors] = useState<string[]>(['', '', '', '']);
  const [uploadingIndices, setUploadingIndices] = useState<boolean[]>([false, false, false, false]);

  const handleImageUpload = (index: number, file: File) => {
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      const newErrors = [...uploadErrors];
      newErrors[index] = 'Selected file must be an image';
      setUploadErrors(newErrors);
      return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
      const newErrors = [...uploadErrors];
      newErrors[index] = 'Image size must be < 10MB';
      setUploadErrors(newErrors);
      return;
    }

    const newErrors = [...uploadErrors];
    newErrors[index] = '';
    setUploadErrors(newErrors);

    const newUploading = [...uploadingIndices];
    newUploading[index] = true;
    setUploadingIndices(newUploading);

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64Data = reader.result as string;
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/upload-image`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ image: base64Data }),
          },
        );

        const data = await response.json();
        
        if (data.success && data.url) {
          const newUrls = [...uploadedImages];
          newUrls[index] = data.url;
          setUploadedImages(newUrls);
          
          if (index === 0) {
            setNewProdImage(data.url);
          }
        } else {
          const errs = [...uploadErrors];
          errs[index] = data.error || 'Failed to upload';
          setUploadErrors(errs);
        }
      } catch (err: any) {
        console.error('Error uploading image:', err);
        const errs = [...uploadErrors];
        errs[index] = err.message || 'Upload error';
        setUploadErrors(errs);
      } finally {
        const loading = [...uploadingIndices];
        loading[index] = false;
        setUploadingIndices(loading);
      }
    };
    reader.onerror = () => {
      const errs = [...uploadErrors];
      errs[index] = 'Failed to read local file';
      setUploadErrors(errs);
      const loading = [...uploadingIndices];
      loading[index] = false;
      setUploadingIndices(loading);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = (index: number) => {
    const newUrls = [...uploadedImages];
    newUrls[index] = '';
    setUploadedImages(newUrls);

    const errs = [...uploadErrors];
    errs[index] = '';
    setUploadErrors(errs);

    if (index === 0) {
      const nextAvailable = newUrls.find(url => url !== '') || '/src/assets/images/mini_fan_product_1783801510598.jpg';
      setNewProdImage(nextAvailable);
    }
  };


  // MongoDB Status State
  const [dbStatus, setDbStatus] = useState<{
    connected: boolean;
    database: string | null;
    error: string | null;
    uriConfigured: boolean;
    collections: { products: string; categories: string };
  } | null>(null);
  const [seedingLoading, setSeedingLoading] = useState(false);
  const [seedingResult, setSeedingResult] = useState<any>(null);
  const [clearLoading, setClearLoading] = useState(false);
  const [clearResult, setClearResult] = useState<any>(null);

  const fetchDbStatus = () => {
    fetch(`${import.meta.env.VITE_API_URL}/api/db-status`)
      .then((res) => res.json())
      .then((data) => setDbStatus(data))
      .catch((err) => console.error("Error fetching database status:", err));
  };

  useEffect(() => {
    fetchDbStatus();
  }, []);

  const handleSeedDatabase = () => {
    setSeedingLoading(true);
    setSeedingResult(null);
    fetch(`${import.meta.env.VITE_API_URL}/api/init-db`, { method: "POST" })
      .then((res) => res.json())
      .then((data) => {
        setSeedingResult(data);
        setSeedingLoading(false);
        fetchDbStatus();
      })
      .catch((err) => {
        setSeedingResult({ success: false, error: err.message });
        setSeedingLoading(false);
      });
  };

  const handleClearDatabase = () => {
    if (!window.confirm("WARNING: This will permanently delete all products, categories, orders, tickets, and user documents from your active MongoDB database. Are you absolutely sure?")) {
      return;
    }
    setClearLoading(true);
    setClearResult(null);
    fetch(`${import.meta.env.VITE_API_URL}/api/clear-db`, { method: 'POST' })
      .then(res => res.json())
      .then(data => {
        setClearResult(data);
        setClearLoading(false);
        fetchDbStatus();
        onUpdateProducts([]);
      })
      .catch(err => {
        setClearResult({ success: false, error: err.message });
        setClearLoading(false);
      });
  };

  // Global Config variables (Admin Settings)
  const [vatPercent, setVatPercent] = useState('5');
  const [shippingThreshold, setShippingThreshold] = useState('199');
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [storeNotice, setStoreNotice] = useState('FREE SHIPPING OVER $199 - PREMIUM LIFESTYLE & GADGETS');
  const [configSaved, setConfigSaved] = useState(false);

  // Handle adding spec to product creator
  const addSpecCreator = () => {
    if (newProdSpec.trim()) {
      setNewProdSpecsList(p => [...p, newProdSpec.trim()]);
      setNewProdSpec('');
    }
  };

  // Create a brand new product
  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim() || !newProdPrice) return;

    setNewProdError('');
    const priceNum = parseFloat(newProdPrice);
    const origPriceNum = newProdOrigPrice ? parseFloat(newProdOrigPrice) : undefined;

    const activeImages = uploadedImages.filter(url => url !== '');
    const finalMainImage = activeImages.length > 0 ? activeImages[0] : newProdImage;
    const finalImages = activeImages.length > 0 ? activeImages : [newProdImage];

    const newProduct: Product = {
      id: 'prod_' + Date.now(),
      name: newProdName.trim(),
      category: newProdCat,
      brand: newProdBrand,
      image: finalMainImage,
      images: finalImages,
      price: priceNum,
      originalPrice: origPriceNum,
      rating: 5.0,
      reviewsCount: 1,
      specs: newProdSpecsList.length > 0 ? newProdSpecsList : ['Premium certified components', 'Ergonomic functional shape'],
      colors: [{ name: 'Default Glow', hex: '#6b7280', priceModifier: 0 }],
      sizes: ['Standard'],
      stock: 50,
      sold: 0,
      isNew: true,
      description: newProdDesc.trim() || 'Premium item crafted with focus on luxury materials and modern details.'
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProduct),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        onUpdateProducts([newProduct, ...products]);
        setNewProdSaved(true);
        
        // Clear Form
        setNewProdName('');
        setNewProdPrice('');
        setNewProdOrigPrice('');
        setNewProdDesc('');
        setNewProdSpecsList([]);
        setUploadedImages(['', '', '', '']);
        setTimeout(() => setNewProdSaved(false), 3000);
      } else {
        setNewProdError(data.error || 'Failed to save product in MongoDB database.');
      }
    } catch (err: any) {
      console.error('Error creating product in MongoDB:', err);
      // Fallback: save locally anyway to ensure active session progress!
      onUpdateProducts([newProduct, ...products]);
      setNewProdSaved(true);
      setNewProdError('Saved locally (MongoDB connection unavailable).');
      
      // Clear Form
      setNewProdName('');
      setNewProdPrice('');
      setNewProdOrigPrice('');
      setNewProdDesc('');
      setNewProdSpecsList([]);
      setUploadedImages(['', '', '', '']);
      setTimeout(() => setNewProdSaved(false), 3000);
    }
  };


  // Support ticket replies logic (Shared by Sub-Admin and User)
  const handleSendTicketReply = (ticketId: string, senderRole: 'user' | 'admin') => {
    if (!replyMsgText.trim()) return;

    setTickets(prev => prev.map(tck => {
      if (tck.id === ticketId) {
        return {
          ...tck,
          status: senderRole === 'admin' ? 'Replied' : 'Open',
          messages: [
            ...tck.messages,
            {
              sender: senderRole === 'admin' ? 'admin' : 'user',
              text: replyMsgText.trim(),
              timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16)
            }
          ]
        };
      }
      return tck;
    }));

    setReplyMsgText('');
  };

  // Create a new support ticket from the User Dashboard
  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketSubject.trim() || !newTicketMsg.trim()) return;

    const newTck: SupportTicket = {
      id: 'TCK-' + Math.floor(1000 + Math.random() * 9000),
      subject: newTicketSubject.trim(),
      category: newTicketCat,
      status: 'Open',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      messages: [
        {
          sender: 'user',
          text: newTicketMsg.trim(),
          timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16)
        }
      ]
    };

    setTickets(prev => [newTck, ...prev]);
    setNewTicketSubject('');
    setNewTicketMsg('');
    alert('Support ticket opened successfully. A sub-admin will respond shortly.');
  };

  // Handle inventory edits by Sub-Admin
  const handleSaveInventoryEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const updated = products.map(p => p.id === editingProduct.id ? editingProduct : p);
    onUpdateProducts(updated);
    setEditingProduct(null);
    alert('Product inventory metrics updated successfully!');
  };

  // Modify roles (Admin Panel)
  const handleToggleUserRole = (email: string, targetRole: 'user' | 'sub_admin' | 'admin') => {
    setUsersList(prev => prev.map(u => {
      if (u.email === email) {
        return { ...u, role: targetRole };
      }
      return u;
    }));
  };

  // Handle Order Status Transitions (Sub-Admin / Admin)
  const handleUpdateOrderStatus = async (orderId: string, nextStatus: 'Pending' | 'Processing' | 'Shipped' | 'Delivered') => {
    // Optimistically update local state
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { ...o, status: nextStatus };
      }
      return o;
    }));

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/orders/${orderId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status: nextStatus })
      });
      if (response.ok) {
        console.log("Order status persisted to MongoDB successfully.");
        // Refresh live dashboard totals and metrics dynamically from MongoDB!
        loadRealDashboardData();
      } else {
        console.error("Failed to persist order status to MongoDB.");
      }
    } catch (err) {
      console.error("Error communicating order status update to server:", err);
    }
  };

  // Calculate Loyalty Points for user
  const userOrders = orders.filter(o => o.customerEmail === (currentUser?.email || 'doug@example.com'));
  const userTotalSpent = userOrders.reduce((acc, o) => acc + (o.price * o.quantity), 0);
  const loyaltyPoints = Math.floor(userTotalSpent * 1.5);
  const membershipTier = loyaltyPoints > 1500 ? 'Gold Elite' : loyaltyPoints > 500 ? 'Silver Pro' : 'Bronze Member';

  // Admin insights calculation
  const totalFinancialSales = orders.reduce((sum, o) => sum + (o.price * o.quantity), 0);
  const countPendingOrders = orders.filter(o => o.status === 'Pending').length;
  const countShippedOrders = orders.filter(o => o.status === 'Shipped').length;
  const countProcessingOrders = orders.filter(o => o.status === 'Processing').length;
  const countDeliveredOrders = orders.filter(o => o.status === 'Delivered').length;
  const subAdminCount = usersList.filter(u => u.role === 'sub_admin').length;
  const standardUsersCount = usersList.filter(u => u.role === 'user').length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans text-left animate-fade-in">
      
      {/* Header Profile Info Bar */}
      <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 mb-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#2fae4e] flex items-center justify-center text-3xl font-black border-2 border-[#2fae4e]/10 shadow-inner">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-gray-900 uppercase tracking-tight">{profile.name}</h1>
              <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${
                simulatedRole === 'admin' 
                  ? 'bg-blue-50 text-blue-600 border border-blue-100'
                  : simulatedRole === 'sub_admin'
                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                  : 'bg-amber-50 text-amber-600 border border-amber-100'
              }`}>
                {simulatedRole === 'admin' ? 'SYSTEM ADMINISTRATOR' : simulatedRole === 'sub_admin' ? 'SUB ADMIN / MODERATOR' : 'CUSTOMER MEMBER'}
              </span>
            </div>
            <p className="text-xs text-gray-400 font-semibold mt-1">Authenticated user: <span className="text-gray-600 font-bold">{profile.email}</span></p>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="flex items-center gap-1.5 text-xs font-black text-[#e02020] hover:bg-red-50 border border-red-100 px-4 py-2 rounded-xl cursor-pointer uppercase transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" /> LOG OUT SESSION
        </button>
      </div>

      {/* ==========================================
          2. USER DASHBOARD INTERFACE 
          ========================================== */}
      {simulatedRole === 'user' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* User Sidebar */}
          <div className="lg:col-span-1 bg-white border border-gray-200 rounded-3xl p-6 flex flex-col gap-6 h-max">
            
            {/* Loyalty Card */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-[#1b4324] text-white rounded-2xl p-5 shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[140px]">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <Coins className="w-24 h-24 stroke-[1]" />
              </div>
              <div className="relative z-10">
                <span className="text-[9px] font-black tracking-widest text-[#2fae4e] uppercase bg-[#2fae4e]/10 px-2 py-0.5 rounded">SWOO MART CLUB</span>
                <h4 className="text-xs font-semibold text-slate-300 mt-2">Active Reward Coins</h4>
                <div className="text-3xl font-black text-white mt-1 flex items-baseline gap-1">
                  {loyaltyPoints} <span className="text-xs text-emerald-400 font-bold">PTS</span>
                </div>
              </div>
              <div className="relative z-10 flex justify-between items-center mt-4 border-t border-slate-700/50 pt-2 text-[10px] font-semibold text-slate-300">
                <span>Tier: <b className="text-yellow-400">{membershipTier}</b></span>
                <span>Rate: 1.5x</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button 
                onClick={() => { setActiveUserSubTab('orders'); setSelectedUserOrder(null); }}
                className={`w-full text-left text-xs font-bold uppercase p-3 rounded-xl flex items-center gap-2.5 transition-colors cursor-pointer ${
                  activeUserSubTab === 'orders' 
                    ? 'bg-[#2fae4e] text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <ShoppingBag className="w-4 h-4" /> Order History ({userOrders.length})
              </button>
              
              <button 
                onClick={() => { setActiveUserSubTab('profile'); }}
                className={`w-full text-left text-xs font-bold uppercase p-3 rounded-xl flex items-center gap-2.5 transition-colors cursor-pointer ${
                  activeUserSubTab === 'profile' 
                    ? 'bg-[#2fae4e] text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <User className="w-4 h-4" /> Shipping Profile
              </button>
              
              <button 
                onClick={() => { setActiveUserSubTab('support'); setSelectedTicket(null); }}
                className={`w-full text-left text-xs font-bold uppercase p-3 rounded-xl flex items-center gap-2.5 transition-colors cursor-pointer ${
                  activeUserSubTab === 'support' 
                    ? 'bg-[#2fae4e] text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <HelpCircle className="w-4 h-4" /> Support Tickets
              </button>
            </div>
          </div>

          {/* User Main Panel Area */}
          <div className="lg:col-span-3">
            
            {/* TAB: Order History */}
            {activeUserSubTab === 'orders' && (
              <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 shadow-sm">
                {!selectedUserOrder ? (
                  <>
                    <h2 className="heading-display text-base font-black text-gray-900 uppercase mb-6 flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-[#2fae4e]" /> ORDER HISTORIC TRACKS
                    </h2>
                    
                    {userOrders.length === 0 ? (
                      <div className="text-center py-12">
                        <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                        <p className="text-xs text-gray-400 font-bold">You have not placed any orders yet.</p>
                        <button onClick={() => onNavigate('shop')} className="mt-4 bg-[#2fae4e] text-white text-xs font-black uppercase py-2.5 px-6 rounded-xl shadow cursor-pointer hover:bg-[#228b3c]">
                          Explore Shop Catalog
                        </button>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left border-collapse">
                          <thead>
                            <tr className="border-b border-gray-100 text-[10px] text-gray-400 font-bold uppercase">
                              <th className="pb-3 pr-2">ORDER ID</th>
                              <th className="pb-3 pr-2">PRODUCT</th>
                              <th className="pb-3 pr-2">DATE</th>
                              <th className="pb-3 pr-2">TOTAL</th>
                              <th className="pb-3 pr-2">STATUS</th>
                              <th className="pb-3">ACTION</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-50 font-semibold text-gray-700">
                            {userOrders.map(ord => (
                              <tr key={ord.id} className="hover:bg-gray-50/50">
                                <td className="py-4 text-[#2fae4e] font-black">{ord.id}</td>
                                <td className="py-4 max-w-[200px] truncate pr-2">{ord.productName}</td>
                                <td className="py-4 text-gray-400">{ord.orderDate}</td>
                                <td className="py-4 font-black">${(ord.price * ord.quantity).toFixed(2)}</td>
                                <td className="py-4">
                                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                    ord.status === 'Delivered' ? 'bg-green-50 text-green-600' :
                                    ord.status === 'Shipped' ? 'bg-blue-50 text-blue-600' :
                                    ord.status === 'Processing' ? 'bg-amber-50 text-amber-600' : 'bg-gray-50 text-gray-500'
                                  }`}>
                                    {ord.status}
                                  </span>
                                </td>
                                <td className="py-4">
                                  <button 
                                    onClick={() => setSelectedUserOrder(ord)}
                                    className="text-xs font-bold text-[#2fae4e] hover:underline flex items-center gap-1 cursor-pointer"
                                  >
                                    <Eye className="w-3.5 h-3.5" /> Track Order
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </>
                ) : (
                  // Detailed Order Tracking Stepper View
                  <div>
                    <button 
                      onClick={() => setSelectedUserOrder(null)}
                      className="text-xs font-bold text-gray-400 hover:text-gray-900 mb-6 flex items-center gap-1 cursor-pointer uppercase"
                    >
                      ← Back to Orders list
                    </button>
                    
                    <div className="flex flex-col md:flex-row justify-between border-b border-gray-100 pb-4 mb-6 gap-2">
                      <div>
                        <h3 className="font-black text-lg text-gray-900 uppercase">ORDER ID: {selectedUserOrder.id}</h3>
                        <p className="text-xs text-gray-400 font-bold mt-1">Placed on {selectedUserOrder.orderDate}</p>
                      </div>
                      <div className="md:text-right">
                        <span className="text-xs text-gray-400 font-bold block">Estimated Delivery</span>
                        <p className="text-sm font-black text-[#2fae4e]">Within 3-4 Working Days</p>
                      </div>
                    </div>

                    {/* Progress Stepper Visual bar */}
                    <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                      <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        {/* Connecting Line */}
                        <div className="hidden md:block absolute top-[18px] left-[5%] right-[5%] h-1 bg-gray-200 -z-0" />
                        
                        {[
                          { title: 'Order Placed', desc: 'System validated order', activeAt: ['Pending', 'Processing', 'Shipped', 'Delivered'] },
                          { title: 'Packed & Processed', desc: 'Box wrapped at center', activeAt: ['Processing', 'Shipped', 'Delivered'] },
                          { title: 'Out For Delivery', desc: 'In transit with DHL', activeAt: ['Shipped', 'Delivered'] },
                          { title: 'Successfully Delivered', desc: 'Signed on delivery', activeAt: ['Delivered'] }
                        ].map((step, idx) => {
                          const isCompleted = step.activeAt.includes(selectedUserOrder.status);
                          return (
                            <div key={idx} className="flex md:flex-col items-center gap-3 md:text-center md:flex-1 relative z-10">
                              <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 text-xs font-black shrink-0 ${
                                isCompleted 
                                  ? 'bg-[#2fae4e] text-white border-[#2fae4e] shadow' 
                                  : 'bg-white text-gray-300 border-gray-200'
                              }`}>
                                {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : idx + 1}
                              </div>
                              <div>
                                <h4 className={`text-xs font-black uppercase ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>{step.title}</h4>
                                <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">{step.desc}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Order contents & specs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                      <div>
                        <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">SHIPPED COURIER CONTAINER</h4>
                        <div className="flex gap-4 items-start bg-gray-50/50 border border-gray-100 p-4 rounded-2xl">
                          <img src={selectedUserOrder.productImage || undefined} className="w-14 h-14 object-cover rounded-xl bg-white border border-gray-100" />
                          <div>
                            <h5 className="text-xs font-black text-gray-800 leading-tight">{selectedUserOrder.productName}</h5>
                            <p className="text-xs text-gray-400 mt-1 font-semibold">Qty: {selectedUserOrder.quantity} • Rate: ${selectedUserOrder.price.toFixed(2)}</p>
                          </div>
                        </div>
                        <div className="mt-4 flex justify-between border-t border-gray-100 pt-3 text-xs font-semibold text-gray-500">
                          <span>Subtotal:</span>
                          <span className="font-bold text-gray-900">${(selectedUserOrder.price * selectedUserOrder.quantity).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xs font-semibold text-gray-500 mt-2">
                          <span>Delivery Courier fee:</span>
                          <span className="font-bold text-[#2fae4e]">FREE</span>
                        </div>
                        <div className="flex justify-between text-sm font-black text-gray-900 border-t border-dashed border-gray-200 pt-3 mt-3">
                          <span>Total Paid:</span>
                          <span>${(selectedUserOrder.price * selectedUserOrder.quantity).toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-6">
                        <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1"><Truck className="w-4 h-4 text-[#2fae4e]" /> SHIPPED WAYBILL ADDRESS</h4>
                        <p className="text-xs font-black text-slate-800 uppercase">{selectedUserOrder.customerName}</p>
                        <p className="text-xs text-slate-500 mt-1 font-medium">{selectedUserOrder.address.street}</p>
                        <p className="text-xs text-slate-500 font-medium">{selectedUserOrder.address.city}, Bangladesh</p>
                        <p className="text-xs text-slate-500 font-bold mt-2">Phone: {selectedUserOrder.address.phone}</p>
                        
                        <div className="mt-4 bg-white border border-slate-100 p-3 rounded-xl flex items-center justify-between text-[11px] font-bold">
                          <span className="text-slate-400 uppercase">TRACKING CODE:</span>
                          <span className="text-slate-800 font-mono font-black">{selectedUserOrder.trackingId}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB: Shipping Profile settings */}
            {activeUserSubTab === 'profile' && (
              <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 shadow-sm text-left">
                <h2 className="heading-display text-base font-black text-gray-900 uppercase mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-[#2fae4e]" /> SHIPPING ADDRESS REGISTER
                </h2>

                {profileSaved && (
                  <div className="bg-green-50 border border-green-100 text-[#2fae4e] text-xs font-bold p-4 rounded-xl mb-6 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 animate-bounce" />
                    Shipping and profile address metadata synced with database successfully!
                  </div>
                )}

                <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Full Member Name</label>
                    <input 
                      type="text" 
                      required 
                      value={profile.name} 
                      onChange={e => setProfile({...profile, name: e.target.value})}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Registered Email</label>
                    <input 
                      type="email" 
                      disabled 
                      value={profile.email} 
                      className="w-full text-xs border border-gray-100 rounded-xl px-4 py-3 bg-gray-50 text-gray-400 cursor-not-allowed font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Contact Phone</label>
                    <input 
                      type="text" 
                      required 
                      value={profile.phone} 
                      onChange={e => setProfile({...profile, phone: e.target.value})}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">City / Region</label>
                    <input 
                      type="text" 
                      required 
                      value={profile.city} 
                      onChange={e => setProfile({...profile, city: e.target.value})}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Street Address Details</label>
                    <input 
                      type="text" 
                      required 
                      value={profile.street} 
                      onChange={e => setProfile({...profile, street: e.target.value})}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                    />
                  </div>
                  
                  <div className="md:col-span-2 mt-4 text-right">
                    <button type="submit" className="bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-black uppercase py-3 px-8 rounded-xl shadow cursor-pointer transition-colors">
                      Save Profile Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB: Support Tickets */}
            {activeUserSubTab === 'support' && (
              <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 shadow-sm text-left">
                {!selectedTicket ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* List Existing Support Tickets */}
                    <div className="lg:col-span-7">
                      <h2 className="heading-display text-base font-black text-gray-900 uppercase mb-4 flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-[#2fae4e]" /> ACTIVE SUPPORT DISCUSSIONS
                      </h2>
                      
                      <div className="flex flex-col gap-3">
                        {tickets.map(tck => (
                          <div 
                            key={tck.id}
                            onClick={() => setSelectedTicket(tck)}
                            className="border border-gray-100 rounded-2xl p-4 hover:border-gray-300 cursor-pointer transition-colors bg-gray-50/30 flex justify-between items-center"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-400 font-mono font-black">{tck.id}</span>
                                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                                  tck.status === 'Open' ? 'bg-amber-50 text-amber-600' :
                                  tck.status === 'Replied' ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-400'
                                }`}>
                                  {tck.status}
                                </span>
                              </div>
                              <h4 className="text-xs font-black text-gray-800 mt-1">{tck.subject}</h4>
                              <span className="text-[10px] text-gray-400 font-semibold mt-1 block">{tck.category} • Created: {tck.createdAt}</span>
                            </div>
                            <span className="text-[#2fae4e] font-black text-xs uppercase hover:underline">View Chat →</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Open a New Ticket Form */}
                    <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-6">
                      <h3 className="font-black text-sm text-gray-900 uppercase mb-4 flex items-center gap-1">
                        <PlusCircle className="w-4 h-4 text-[#2fae4e]" /> OPEN NEW TICKET
                      </h3>
                      
                      <form onSubmit={handleCreateTicket} className="flex flex-col gap-3">
                        <div>
                          <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Subject / Question Topic</label>
                          <input 
                            type="text" 
                            required 
                            placeholder="e.g. Need refund for damage card"
                            value={newTicketSubject} 
                            onChange={e => setNewTicketSubject(e.target.value)}
                            className="w-full text-xs border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white font-semibold"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Department</label>
                          <select 
                            value={newTicketCat} 
                            onChange={e => setNewTicketCat(e.target.value)}
                            className="w-full text-xs border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white font-semibold"
                          >
                            <option value="General Support">General Support / Member club</option>
                            <option value="Electronics Support">Electronics Support</option>
                            <option value="Sales / Gifting">Sales & Gift Hampers</option>
                            <option value="Jewelry Care">Jewelry Polish & Care</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Your Message Details</label>
                          <textarea 
                            required 
                            rows={3}
                            placeholder="Describe your issue with order ID and details..."
                            value={newTicketMsg} 
                            onChange={e => setNewTicketMsg(e.target.value)}
                            className="w-full text-xs border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white font-semibold"
                          />
                        </div>
                        
                        <button type="submit" className="w-full bg-slate-900 hover:bg-slate-850 text-white text-xs font-black uppercase py-2.5 rounded-xl shadow cursor-pointer text-center flex items-center justify-center gap-1">
                          <Send className="w-3.5 h-3.5" /> Dispatch Ticket
                        </button>
                      </form>
                    </div>

                  </div>
                ) : (
                  // Support ticket Chat Thread View
                  <div>
                    <button 
                      onClick={() => setSelectedTicket(null)}
                      className="text-xs font-bold text-gray-400 hover:text-gray-900 mb-6 flex items-center gap-1 cursor-pointer uppercase"
                    >
                      ← Back to Tickets list
                    </button>
                    
                    <div className="border-b border-gray-100 pb-4 mb-6">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <span className="text-[10px] text-[#2fae4e] font-mono font-black">{selectedTicket.id} • {selectedTicket.category}</span>
                          <h3 className="font-black text-base text-gray-900 mt-1 uppercase">{selectedTicket.subject}</h3>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          selectedTicket.status === 'Open' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                        }`}>
                          {selectedTicket.status}
                        </span>
                      </div>
                    </div>

                    {/* Chat Messages flow */}
                    <div className="bg-gray-50/50 rounded-2xl p-4 md:p-6 mb-6 flex flex-col gap-4 max-h-80 overflow-y-auto border border-gray-100">
                      {selectedTicket.messages.map((msg, i) => {
                        const isAdmin = msg.sender === 'admin';
                        return (
                          <div key={i} className={`flex flex-col max-w-[80%] ${isAdmin ? 'self-start' : 'self-end'}`}>
                            <span className={`text-[9px] font-black uppercase mb-1 ${isAdmin ? 'text-[#2fae4e]' : 'text-gray-400 text-right'}`}>
                              {isAdmin ? '🛡️ SWOO TEAM AGENT' : '👤 YOU'} • {msg.timestamp}
                            </span>
                            <div className={`p-3 rounded-2xl text-xs font-semibold leading-relaxed shadow-sm ${
                              isAdmin ? 'bg-white text-gray-800 rounded-tl-none border border-gray-100' : 'bg-[#2fae4e] text-white rounded-tr-none'
                            }`}>
                              {msg.text}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Quick Ticket Response send input */}
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="Type reply to our team..."
                        value={replyMsgText}
                        onChange={e => setReplyMsgText(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') handleSendTicketReply(selectedTicket.id, 'user'); }}
                        className="flex-1 text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-semibold"
                      />
                      <button 
                        onClick={() => handleSendTicketReply(selectedTicket.id, 'user')}
                        className="bg-[#2fae4e] text-white p-3 rounded-xl hover:bg-[#228b3c] transition-colors shadow flex items-center justify-center cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                )}
              </div>
            )}

          </div>

        </div>
      )}

      {/* ==========================================
          3. SUB-ADMIN DASHBOARD INTERFACE 
          ========================================== */}
      {simulatedRole === 'sub_admin' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sub Admin left panel tabs selection */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            
            {/* Quick Metrics display */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
              <h3 className="text-xs font-black text-slate-800 tracking-wider uppercase mb-4 border-b border-gray-100 pb-2 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-emerald-500" /> MODERATOR STATS
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-emerald-50/40 border border-emerald-100 p-3 rounded-xl">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase">Pending Shipments</span>
                  <span className="text-xl font-black text-emerald-700">{countPendingOrders + countProcessingOrders} orders</span>
                </div>
                <div className="bg-amber-50/40 border border-amber-100 p-3 rounded-xl">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase">Active Products</span>
                  <span className="text-xl font-black text-amber-700">{products.length} units</span>
                </div>
                <div className="bg-blue-50/40 border border-blue-100 p-3 rounded-xl">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase">Open Inquiries</span>
                  <span className="text-xl font-black text-blue-700">{tickets.filter(t => t.status === 'Open').length} tickets</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-3xl p-4 flex flex-col gap-2">
              <button 
                onClick={() => setSubAdminTab('orders')}
                className={`w-full text-left text-xs font-black uppercase p-3 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
                  subAdminTab === 'orders' ? 'bg-[#2fae4e] text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <ShoppingBag className="w-4 h-4" /> Dispatch Orders ({orders.length})
              </button>
              
              <button 
                onClick={() => setSubAdminTab('inventory')}
                className={`w-full text-left text-xs font-black uppercase p-3 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
                  subAdminTab === 'inventory' ? 'bg-[#2fae4e] text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Package className="w-4 h-4" /> Modify Inventory
              </button>
              
              <button 
                onClick={() => setSubAdminTab('tickets')}
                className={`w-full text-left text-xs font-black uppercase p-3 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
                  subAdminTab === 'tickets' ? 'bg-[#2fae4e] text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <MessageSquare className="w-4 h-4" /> Support replies
              </button>
            </div>
          </div>

          {/* Sub Admin Right Panel details */}
          <div className="lg:col-span-9">
            
            {/* TAB: Orders Manager */}
            {subAdminTab === 'orders' && (
              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
                <h2 className="heading-display text-base font-black text-gray-900 uppercase mb-6 flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#2fae4e]" /> ORDER DISPATCH CONTROL DESK
                </h2>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-100 text-[10px] text-gray-400 font-bold uppercase">
                        <th className="pb-3 pr-2">ID</th>
                        <th className="pb-3 pr-2">BUYER</th>
                        <th className="pb-3 pr-2">PRODUCT CONTAINER</th>
                        <th className="pb-3 pr-2">AMOUNT</th>
                        <th className="pb-3 pr-2">TRANSITION STATUS</th>
                        <th className="pb-3 text-right">ACTION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 font-semibold text-gray-700">
                      {orders.map(o => (
                        <tr key={o.id} className="hover:bg-gray-50/50">
                          <td className="py-4 text-[#2fae4e] font-black">{o.id}</td>
                          <td className="py-4 truncate max-w-[120px] pr-2">
                            <span>{o.customerName}</span>
                            <span className="text-[10px] text-gray-400 font-semibold block">{o.customerEmail}</span>
                          </td>
                          <td className="py-4 truncate max-w-[180px] pr-2">{o.productName}</td>
                          <td className="py-4 font-black">${(o.price * o.quantity).toFixed(2)}</td>
                          <td className="py-4">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-block mr-2 ${
                              o.status === 'Delivered' ? 'bg-green-50 text-green-600' :
                              o.status === 'Shipped' ? 'bg-blue-50 text-blue-600' :
                              o.status === 'Processing' ? 'bg-amber-50 text-amber-600' : 'bg-gray-50 text-gray-500'
                            }`}>
                              {o.status}
                            </span>
                          </td>
                          <td className="py-4 text-right">
                            <select 
                              value={o.status}
                              onChange={e => handleUpdateOrderStatus(o.id, e.target.value as any)}
                              className="text-[11px] font-bold border border-gray-200 rounded-lg p-1.5 focus:outline-none focus:border-[#2fae4e] bg-white cursor-pointer"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB: Inventory status adjustments */}
            {subAdminTab === 'inventory' && (
              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <h2 className="heading-display text-base font-black text-gray-900 uppercase flex items-center gap-2">
                    <Package className="w-5 h-5 text-[#2fae4e]" /> STOCK & PRICE LIVE OVERRIDE
                  </h2>
                  <div className="relative w-full sm:w-60">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                      <Search className="w-4 h-4" />
                    </span>
                    <input 
                      type="text"
                      placeholder="Search store inventory..."
                      value={searchProductQuery}
                      onChange={e => setSearchProductQuery(e.target.value)}
                      className="w-full text-xs border border-gray-200 rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-[#2fae4e] bg-white"
                    />
                  </div>
                </div>

                {editingProduct ? (
                  // Inline Editing Panel for product stock & rates
                  <form onSubmit={handleSaveInventoryEdit} className="bg-gray-50 border border-gray-100 p-5 rounded-2xl mb-6">
                    <div className="flex justify-between items-baseline border-b border-gray-200/50 pb-2 mb-4">
                      <h4 className="text-xs font-black text-gray-800 uppercase">EDITING: {editingProduct.name}</h4>
                      <button type="button" onClick={() => setEditingProduct(null)} className="text-gray-400 hover:text-gray-800 text-xs font-black uppercase">Cancel</button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Standard Price ($)</label>
                        <input 
                          type="number" 
                          required 
                          step="0.01"
                          value={editingProduct.price} 
                          onChange={e => setEditingProduct({...editingProduct, price: parseFloat(e.target.value)})}
                          className="w-full text-xs border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Original MSRP ($)</label>
                        <input 
                          type="number" 
                          step="0.01"
                          value={editingProduct.originalPrice || ''} 
                          onChange={e => setEditingProduct({...editingProduct, originalPrice: e.target.value ? parseFloat(e.target.value) : undefined})}
                          placeholder="No discount"
                          className="w-full text-xs border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Stock Pieces</label>
                        <input 
                          type="number" 
                          required 
                          value={editingProduct.stock} 
                          onChange={e => setEditingProduct({...editingProduct, stock: parseInt(e.target.value)})}
                          className="w-full text-xs border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                        />
                      </div>
                      <div className="flex items-end">
                        <button type="submit" className="w-full bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-black uppercase py-3 rounded-xl shadow cursor-pointer text-center">
                          Apply Changes
                        </button>
                      </div>
                    </div>
                  </form>
                ) : null}

                {/* Grid List of Products */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {products.filter(p => p.name.toLowerCase().includes(searchProductQuery.toLowerCase())).map(p => {
                    const isAlert = p.stock < 10;
                    return (
                      <div key={p.id} className="border border-gray-100 rounded-2xl p-4 flex gap-3 items-center justify-between bg-gray-50/20">
                        <div className="flex gap-3 items-center min-w-0">
                          <img src={p.image || undefined} className="w-12 h-12 object-cover rounded-xl bg-white border border-gray-100 shrink-0" />
                          <div className="min-w-0">
                            <h4 className="text-xs font-black text-gray-800 truncate">{p.name}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-[#2fae4e] font-black">${p.price.toFixed(2)}</span>
                              {p.originalPrice && <span className="text-[10px] text-gray-400 line-through">${p.originalPrice.toFixed(2)}</span>}
                              <span className={`text-[10px] font-bold flex items-center gap-0.5 ${isAlert ? 'text-red-600' : 'text-gray-400'}`}>
                                {isAlert ? <AlertCircle className="w-3 h-3 animate-pulse" /> : null}
                                Stock: {p.stock}
                              </span>
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => setEditingProduct(p)}
                          className="bg-white border border-gray-200 hover:border-gray-400 px-3 py-1.5 rounded-xl text-[10px] font-black text-gray-600 flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Edit className="w-3 h-3" /> Edit
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB: Support Inbox moderator */}
            {subAdminTab === 'tickets' && (
              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
                <h2 className="heading-display text-base font-black text-gray-900 uppercase mb-6 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#2fae4e]" /> INBOUND CUSTOMER TICKET CENTER
                </h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Select ticket side list */}
                  <div className="lg:col-span-5 flex flex-col gap-3">
                    {tickets.map(tck => {
                      const isOpen = tck.status === 'Open';
                      return (
                        <div 
                          key={tck.id}
                          onClick={() => setSelectedTicket(tck)}
                          className={`border p-4 rounded-2xl cursor-pointer transition-colors text-left ${
                            selectedTicket?.id === tck.id 
                              ? 'border-[#2fae4e] bg-[#2fae4e]/5' 
                              : 'border-gray-100 hover:border-gray-300 bg-gray-50/30'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] text-gray-400 font-mono font-black">{tck.id}</span>
                            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                              isOpen ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                            }`}>
                              {tck.status}
                            </span>
                          </div>
                          <h4 className="text-xs font-black text-slate-800 mt-2 truncate">{tck.subject}</h4>
                          <p className="text-[10px] text-gray-400 font-semibold mt-1">Topic: {tck.category}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Active chat reply thread */}
                  <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-6 text-left">
                    {selectedTicket ? (
                      <div>
                        <div className="border-b border-gray-100 pb-3 mb-4">
                          <h4 className="text-xs font-black text-slate-400 font-mono uppercase">{selectedTicket.id} • {selectedTicket.category}</h4>
                          <h3 className="font-black text-sm text-gray-800 uppercase mt-0.5">{selectedTicket.subject}</h3>
                        </div>

                        {/* Message log */}
                        <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl flex flex-col gap-3 h-56 overflow-y-auto mb-4">
                          {selectedTicket.messages.map((msg, idx) => {
                            const isMe = msg.sender === 'admin';
                            return (
                              <div key={idx} className={`flex flex-col max-w-[85%] ${isMe ? 'self-end' : 'self-start'}`}>
                                <span className={`text-[8px] font-black uppercase mb-0.5 ${isMe ? 'text-[#2fae4e]' : 'text-gray-400'}`}>
                                  {isMe ? '👤 YOU (SUPPORT)' : '👤 CUSTOMER'} • {msg.timestamp}
                                </span>
                                <div className={`p-2.5 rounded-xl text-xs font-semibold ${
                                  isMe ? 'bg-[#2fae4e] text-white rounded-tr-none' : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none'
                                }`}>
                                  {msg.text}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Dispatch reply form */}
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            placeholder="Type agent response reply..."
                            value={replyMsgText}
                            onChange={e => setReplyMsgText(e.target.value)}
                            onKeyDown={e => { if (e.key === 'Enter') handleSendTicketReply(selectedTicket.id, 'admin'); }}
                            className="flex-1 text-xs border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-[#2fae4e] bg-white font-semibold"
                          />
                          <button 
                            onClick={() => handleSendTicketReply(selectedTicket.id, 'admin')}
                            className="bg-[#2fae4e] text-white p-2.5 rounded-xl hover:bg-[#228b3c] transition-colors"
                          >
                            <Send className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-16 text-gray-400 text-xs font-semibold">
                        <MessageSquare className="w-10 h-10 text-gray-200 mx-auto mb-2" />
                        Select a support ticket from the sidebar to send responsive replies.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      {/* ==========================================
          4. ADMIN (FULL) DASHBOARD INTERFACE 
          ========================================== */}
      {simulatedRole === 'admin' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Admin Sidebar Navigation */}
          <div className="lg:col-span-3 bg-white border border-gray-200 rounded-3xl p-5 shadow-sm h-max flex flex-col gap-2">
            <h3 className="text-xs font-black text-gray-400 tracking-wider uppercase mb-3 px-3">CORE ADMIN PANEL</h3>
            
            <button 
              onClick={() => setAdminTab('analytics')}
              className={`w-full text-left text-xs font-black uppercase p-3 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
                adminTab === 'analytics' ? 'bg-[#2fae4e] text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <BarChart3 className="w-4 h-4" /> Live Analytics
            </button>

            <button 
              onClick={() => setAdminTab('orders')}
              className={`w-full text-left text-xs font-black uppercase p-3 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
                adminTab === 'orders' ? 'bg-[#2fae4e] text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <ShoppingBag className="w-4 h-4" /> Manage Orders ({orders.length})
            </button>
            
            <button 
              onClick={() => setAdminTab('roles')}
              className={`w-full text-left text-xs font-black uppercase p-3 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
                adminTab === 'roles' ? 'bg-[#2fae4e] text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Users className="w-4 h-4" /> Role Management ({usersList.length})
            </button>

            <button 
              onClick={() => setAdminTab('products')}
              className={`w-full text-left text-xs font-black uppercase p-3 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
                adminTab === 'products' ? 'bg-[#2fae4e] text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Package className="w-4 h-4" /> Manage Products ({products.length})
            </button>
            
            <button 
              onClick={() => setAdminTab('new-product')}
              className={`w-full text-left text-xs font-black uppercase p-3 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
                adminTab === 'new-product' ? 'bg-[#2fae4e] text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <PlusCircle className="w-4 h-4" /> Create New Product
            </button>
            
            <button 
              onClick={() => setAdminTab('settings')}
              className={`w-full text-left text-xs font-black uppercase p-3 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
                adminTab === 'settings' ? 'bg-[#2fae4e] text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Settings className="w-4 h-4" /> Shop Configurations
            </button>

            <button 
              onClick={() => { setAdminTab('mongodb'); fetchDbStatus(); }}
              className={`w-full text-left text-xs font-black uppercase p-3 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
                adminTab === 'mongodb' ? 'bg-[#2fae4e] text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Globe className="w-4 h-4 text-emerald-400 animate-pulse" /> 🔌 MongoDB Database
            </button>
          </div>

          {/* Admin Main details panel */}
          <div className="lg:col-span-9">
            
            {/* TAB: Analytics charts */}
            {adminTab === 'analytics' && (
              <div className="flex flex-col gap-6 font-sans">
                
                {loadingAnalytics && (
                  <div className="bg-[#2fae4e]/10 border border-[#2fae4e]/20 text-[#2fae4e] rounded-2xl p-4 text-xs font-bold flex items-center gap-2 justify-center">
                    <span className="w-2 h-2 rounded-full bg-[#2fae4e] animate-ping inline-block"></span>
                    Fetching real-time business intelligence data from MongoDB...
                  </div>
                )}

                {/* 📊 ROW 1: TODAY'S SALES & VISITOR INSIGHTS */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Today's Sales Summary (Pink/Peach/Green/Purple cards) */}
                  <div className="lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm text-left flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <h3 className="text-base font-black text-[#15152c] font-sans">Today's Sales</h3>
                        <button className="text-[10px] font-bold text-gray-500 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg hover:bg-gray-100 flex items-center gap-1">
                          📥 Export Summary
                        </button>
                      </div>
                      <p className="text-xs text-gray-400 font-semibold mb-6">Sales Summary</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {/* Pink Card - Sales */}
                      <div className="bg-[#FFE2E5] p-4 rounded-2xl flex flex-col justify-between min-h-[120px]">
                        <div className="w-8 h-8 rounded-full bg-[#FA5A7D] flex items-center justify-center text-white shrink-0 shadow-sm">
                          <Coins className="w-4 h-4" />
                        </div>
                        <div className="mt-4">
                          <span className="text-xl font-black text-[#15152c] block">
                            ${todaySales.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                          <span className="text-[11px] font-bold text-gray-600 block mt-0.5">Total Sales</span>
                          <span className="text-[9px] font-black text-[#FA5A7D] block mt-1">+8% from yesterday</span>
                        </div>
                      </div>

                      {/* Peach Card - Orders */}
                      <div className="bg-[#FFF4DE] p-4 rounded-2xl flex flex-col justify-between min-h-[120px]">
                        <div className="w-8 h-8 rounded-full bg-[#FF947A] flex items-center justify-center text-white shrink-0 shadow-sm">
                          <ShoppingBag className="w-4 h-4" />
                        </div>
                        <div className="mt-4">
                          <span className="text-xl font-black text-[#15152c] block">{todayOrders}</span>
                          <span className="text-[11px] font-bold text-gray-600 block mt-0.5">Total Order</span>
                          <span className="text-[9px] font-black text-[#FF947A] block mt-1">+5% from yesterday</span>
                        </div>
                      </div>

                      {/* Green Card - Products Sold */}
                      <div className="bg-[#DCFCE7] p-4 rounded-2xl flex flex-col justify-between min-h-[120px]">
                        <div className="w-8 h-8 rounded-full bg-[#3CD856] flex items-center justify-center text-white shrink-0 shadow-sm">
                          <Package className="w-4 h-4" />
                        </div>
                        <div className="mt-4">
                          <span className="text-xl font-black text-[#15152c] block">{todayProductsSold}</span>
                          <span className="text-[11px] font-bold text-gray-600 block mt-0.5">Product Sold</span>
                          <span className="text-[9px] font-black text-[#3CD856] block mt-1">+1.2% from yesterday</span>
                        </div>
                      </div>

                      {/* Purple Card - Profit */}
                      <div className="bg-[#F3E8FF] p-4 rounded-2xl flex flex-col justify-between min-h-[120px]">
                        <div className="w-8 h-8 rounded-full bg-[#BF5AF2] flex items-center justify-center text-white shrink-0 shadow-sm">
                          <UserPlus className="w-4 h-4" />
                        </div>
                        <div className="mt-4">
                          <span className="text-xl font-black text-[#15152c] block">
                            ${todayProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                          <span className="text-[11px] font-bold text-gray-600 block mt-0.5">Today's Profit</span>
                          <span className="text-[9px] font-black text-[#BF5AF2] block mt-1">+0.5% from yesterday</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Visitor Insights Chart */}
                  <div className="lg:col-span-5 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm text-left flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-black text-[#15152c]">Visitor Insights</h3>
                      <p className="text-xs text-gray-400 font-semibold mb-4">Traffic wave-curves (Dec is latest)</p>
                    </div>

                    <div className="relative h-44 w-full flex items-end justify-between border-b border-l border-gray-200 pb-1 pl-2">
                      {/* Grid lines */}
                      <div className="absolute inset-y-0 left-0 right-0 border-t border-gray-100 top-1/4 -z-0" />
                      <div className="absolute inset-y-0 left-0 right-0 border-t border-gray-100 top-2/4 -z-0" />
                      <div className="absolute inset-y-0 left-0 right-0 border-t border-gray-100 top-3/4 -z-0" />

                      {/* Wave spline curves using SVGs - 100% data-driven */}
                      <svg className="absolute inset-0 w-full h-full -z-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                        {/* Unique Customers Curve - Green */}
                        <path 
                          d={getVisitorPath(visitorInsights.unique)} 
                          fill="none" 
                          stroke="#3CD856" 
                          strokeWidth="2.5" 
                        />
                        {/* New Customers Curve - Red */}
                        <path 
                          d={getVisitorPath(visitorInsights.newCust)} 
                          fill="none" 
                          stroke="#FA5A7D" 
                          strokeWidth="2.5" 
                        />
                        {/* Loyal Customers Curve - Purple */}
                        <path 
                          d={getVisitorPath(visitorInsights.loyal)} 
                          fill="none" 
                          stroke="#A389F4" 
                          strokeWidth="2.5" 
                        />
                        
                        {/* Dynamic July Peak Dotted Guide Line & Circle */}
                        {(() => {
                          const targetIdx = 6; // July
                          const peakX = (targetIdx / (visitorInsights.newCust.length - 1)) * 100;
                          const peakY = 95 - (Math.min(visitorInsights.newCust[targetIdx], 400) / 400) * 80;
                          return (
                            <>
                              <line x1={peakX} y1="0" x2={peakX} y2="100" stroke="#FA5A7D" strokeDasharray="3" strokeWidth="1" />
                              <circle cx={peakX} cy={peakY} r="4.5" fill="#FA5A7D" stroke="white" strokeWidth="1.5" />
                            </>
                          );
                        })()}
                      </svg>

                      {/* Left labels (Y axis scale) */}
                      <div className="absolute left-2 top-0 h-full flex flex-col justify-between text-[8px] text-gray-400 font-bold font-mono">
                        <span>400</span>
                        <span>300</span>
                        <span>200</span>
                        <span>100</span>
                      </div>

                      {/* X labels at bottom */}
                      {['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].map((m, i) => (
                        <span key={i} className="text-[9px] text-gray-400 font-black font-mono">{m}</span>
                      ))}
                    </div>

                    {/* Chart Legend exactly matching the image style */}
                    <div className="flex flex-wrap gap-3 mt-4 justify-center">
                      <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-500">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#A389F4]"></span>
                        Loyal: <span className="font-mono text-[9px] text-gray-700">{visitorInsights.loyal[6]}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-500">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FA5A7D]"></span>
                        New: <span className="font-mono text-[9px] text-gray-700">{visitorInsights.newCust[6]}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-500">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#3CD856]"></span>
                        Unique: <span className="font-mono text-[9px] text-gray-700">{visitorInsights.unique[6]}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 📊 ROW 2: TOTAL REVENUE & CUSTOMER SATISFACTION & TARGET VS REALITY */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Total Revenue (Dual Bar Chart) */}
                  <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-left flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                        <BarChart3 className="w-4 h-4 text-sky-500" /> Total Revenue
                      </h4>
                    </div>

                    {/* Dual bar columns container */}
                    <div className="h-44 flex items-end justify-between border-b border-gray-100 pb-1 px-1 relative">
                      {/* Grid background lines */}
                      <div className="absolute inset-x-0 bottom-1/4 border-b border-gray-100/50" />
                      <div className="absolute inset-x-0 bottom-2/4 border-b border-gray-100/50" />
                      <div className="absolute inset-x-0 bottom-3/4 border-b border-gray-100/50" />

                      {/* Mon to Sun Double Columns */}
                      {revenueDays.map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-1 w-full relative z-10">
                          <div className="flex items-end gap-1.5 h-32">
                            {/* Blue/Cyan online sales bar */}
                            <div 
                              className="w-2.5 bg-[#0095FF] rounded-t-sm hover:opacity-85 transition-all duration-300" 
                              style={{ height: `${item.onlinePct}%` }}
                              title={`Online: ${item.onlinePct}%`}
                            />
                            {/* Green offline sales bar */}
                            <div 
                              className="w-2.5 bg-[#00E096] rounded-t-sm hover:opacity-85 transition-all duration-300" 
                              style={{ height: `${item.offlinePct}%` }}
                              title={`Offline: ${item.offlinePct}%`}
                            />
                          </div>
                          <span className="text-[9px] text-gray-400 font-bold font-mono mt-1">{item.day}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-center gap-4 mt-3 text-[10px] font-black text-gray-400">
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded bg-[#0095FF]"></span> Online Sales
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded bg-[#00E096]"></span> Offline Sales
                      </div>
                    </div>
                  </div>

                  {/* Customer Satisfaction Area spline */}
                  <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-left flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                        <Sliders className="w-4 h-4 text-emerald-500" /> Customer Satisfaction
                      </h4>
                    </div>

                    <div className="relative h-32 w-full flex items-end">
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="satGradThis" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#00E096" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#00E096" stopOpacity="0" />
                          </linearGradient>
                          <linearGradient id="satGradLast" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0095FF" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#0095FF" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {/* Last Month */}
                        <path d={getSatisfactionAreaPath(satisfactionValues.lastMonth)} fill="url(#satGradLast)" />
                        <path d={getSatisfactionPath(satisfactionValues.lastMonth)} fill="none" stroke="#0095FF" strokeWidth="1.5" />
                        <circle cx="50" cy={satisfactionValues.lastMonth[2]} r="3.5" fill="#0095FF" stroke="white" strokeWidth="1" />
                        
                        {/* This Month */}
                        <path d={getSatisfactionAreaPath(satisfactionValues.thisMonth)} fill="url(#satGradThis)" />
                        <path d={getSatisfactionPath(satisfactionValues.thisMonth)} fill="none" stroke="#00E096" strokeWidth="2" />
                        <circle cx="50" cy={satisfactionValues.thisMonth[2]} r="4" fill="#00E096" stroke="white" strokeWidth="1" />
                      </svg>
                    </div>

                    <div className="flex justify-between items-center border-t border-gray-50 pt-3 mt-3 text-[10px] font-black text-gray-500">
                      <div>
                        <div className="flex items-center gap-1.5 text-gray-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0095FF]" /> Last Month
                        </div>
                        <span className="text-xs text-gray-700 block mt-0.5">${satisfactionValues.lastMonthTotal.toLocaleString()}</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1.5 text-gray-400 justify-end">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00E096]" /> This Month
                        </div>
                        <span className="text-xs text-[#00E096] block mt-0.5">${satisfactionValues.thisMonthTotal.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Target vs Reality */}
                  <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-left flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4 text-amber-500" /> Target vs Reality
                      </h4>
                    </div>

                    <div className="h-28 flex items-end justify-between border-b border-gray-50 pb-1">
                      {targetReality.map((v, i) => (
                        <div key={i} className="flex gap-0.5 items-end justify-center w-full">
                          {/* Target - Yellow */}
                          <div className="w-1.5 bg-[#FFC000] rounded-t-sm" style={{ height: `${v.target}%` }} title={`Target: ${v.target}%`} />
                          {/* Reality - Teal Green */}
                          <div className="w-1.5 bg-[#00E096] rounded-t-sm transition-all duration-300" style={{ height: `${v.reality}%` }} title={`Reality: ${v.reality}%`} />
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2 mt-3 text-[10px] font-semibold text-gray-500">
                      <div className="flex justify-between items-center bg-amber-50/50 p-1.5 rounded-lg border border-amber-100/50">
                        <span className="flex items-center gap-1 font-bold text-gray-600">
                          🎯 Reality Sales (Global)
                        </span>
                        <span className="font-black text-[#00E096]">
                          {(8.823 + (targetReality[6].reality - 85) * 0.04).toFixed(3)}k
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-emerald-50/50 p-1.5 rounded-lg border border-emerald-100/50">
                        <span className="flex items-center gap-1 font-bold text-gray-600">
                          💼 Target Sales (Commercial)
                        </span>
                        <span className="font-black text-[#FFC000]">12.122k</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* 📊 ROW 3: TOP PRODUCTS & SALES BY COUNTRY & VOLUME VS SERVICE */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Top Products popular list with colorful popularity meters */}
                  <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-left flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                        <Sliders className="w-4 h-4 text-rose-500" /> Top Products
                      </h4>
                    </div>

                    <div className="flex flex-col gap-3">
                      {topProductsStats.map((item, i) => (
                        <div key={i} className="flex items-center justify-between text-xs font-bold border-b border-gray-50 pb-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-[10px] text-gray-400 font-mono font-bold">{item.rank}</span>
                            <span className="text-gray-700 truncate">{item.name}</span>
                          </div>
                          
                          <div className="flex items-center gap-2 w-28 shrink-0">
                            <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                              <div className={`${item.color} h-full rounded-full transition-all duration-500`} style={{ width: `${item.progress}%` }} />
                            </div>
                            <span className={`text-[10px] px-2 py-0.5 rounded-lg border font-black ${item.bgCol} ${item.border} ${item.textCol}`}>
                              {item.progress}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Country Sales Mapping */}
                  <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-left flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                        <Globe className="w-4 h-4 text-indigo-500" /> Sales Mapping by Country
                      </h4>
                    </div>

                    <div className="my-2 relative h-28 flex items-center justify-center overflow-hidden">
                      {/* Stylized custom SVG global map with colored dynamic pins */}
                      <svg className="w-full h-full opacity-70" viewBox="0 0 200 100" fill="none">
                        <path d="M20 40 Q40 10, 60 50 T100 40 T140 30 T180 50" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3 3" />
                        <path d="M10 60 Q30 70, 50 50 T90 80 T130 60 T170 70" stroke="#E2E8F0" strokeWidth="1.5" />
                        
                        {countrySales.map((p, pIdx) => (
                          <g key={pIdx}>
                            <circle cx={p.pinX} cy={p.pinY} r={p.pinSize} fill={p.fillColor} fillOpacity="0.15" className="transition-all duration-300" />
                            <circle cx={p.pinX} cy={p.pinY} r={p.pinSize * 0.35} fill={p.fillColor} stroke="white" strokeWidth="1" className="transition-all duration-300" />
                          </g>
                        ))}
                      </svg>
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] font-black text-gray-500">
                      {countrySales.map((p, pIdx) => (
                        <div key={pIdx} className={`flex justify-between items-center ${p.bg} border ${p.border} p-1.5 rounded-lg transition-all`}>
                          <span>{p.country === 'USA' ? '🇺🇸 USA' : p.country === 'China' ? '🇨🇳 China' : p.country === 'Brazil' ? '🇧🇷 Brazil' : '🇮🇩 Indo'}</span>
                          <span className={p.color}>{p.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Volume vs Service Level */}
                  <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-left flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                        <Sliders className="w-4 h-4 text-cyan-500" /> Volume vs Service Level
                      </h4>
                    </div>

                    <div className="h-28 flex items-end justify-center gap-3 border-b border-gray-50 pb-1 px-2">
                      {volumeService.bars.map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-0.5 h-full justify-end w-4">
                          <div className="w-2.5 bg-[#0095FF] rounded-t-sm transition-all duration-300" style={{ height: `${item.val1}%` }} />
                          <div className="w-2.5 bg-[#00E096] rounded-t-sm transition-all duration-300" style={{ height: `${item.val2}%` }} />
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center mt-3 text-[10px] font-black text-gray-500">
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded bg-[#0095FF]"></span> Volume: <span className="text-gray-700 font-black">{volumeService.volumeTotal.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded bg-[#00E096]"></span> Services: <span className="text-emerald-500 font-black">{volumeService.serviceTotal.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* 🛡️ CUMULATIVE LIFETIME STATISTICS LEDGER (BOTTOM TOTAL HISAB) */}
                <div className="bg-[#fcf8f2] border-2 border-amber-200/60 rounded-3xl p-6 shadow-sm text-left relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 translate-x-8 translate-y-8 opacity-5">
                    <TrendingUp className="w-48 h-48 stroke-[3]" />
                  </div>
                  
                  <div className="border-b border-amber-200/50 pb-3 mb-4">
                    <span className="text-[10px] text-amber-800 font-black tracking-widest uppercase block bg-amber-100 w-max px-2.5 py-0.5 rounded-full">
                      💼 Historical Ledger Stats (Bottom Total)
                    </span>
                    <h3 className="text-sm font-black text-slate-800 mt-1 uppercase">
                      Cumulative Lifetime Totals
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div className="bg-white border border-amber-200/30 p-4 rounded-2xl">
                      <span className="text-[9px] text-gray-400 font-bold uppercase block">Lifetime Sales</span>
                      <h4 className="text-lg font-black text-slate-800 mt-1">
                        ${lifetimeSales.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </h4>
                      <span className="text-[9px] text-gray-400 font-semibold mt-1 block">Consolidated Total</span>
                    </div>

                    <div className="bg-white border border-amber-200/30 p-4 rounded-2xl">
                      <span className="text-[9px] text-gray-400 font-bold uppercase block">Lifetime Orders</span>
                      <h4 className="text-lg font-black text-slate-800 mt-1">
                        {lifetimeOrders} Orders
                      </h4>
                      <span className="text-[9px] text-[#2fae4e] font-black mt-1 block">Completed</span>
                    </div>

                    <div className="bg-white border border-amber-200/30 p-4 rounded-2xl">
                      <span className="text-[9px] text-gray-400 font-bold uppercase block">Lifetime Net Profit</span>
                      <h4 className="text-lg font-black text-[#2fae4e] mt-1">
                        ${lifetimeProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </h4>
                      <span className="text-[9px] text-gray-400 font-semibold mt-1 block">Estimated Net</span>
                    </div>

                    <div className="bg-white border border-amber-200/30 p-4 rounded-2xl">
                      <span className="text-[9px] text-gray-400 font-bold uppercase block">Products Sold</span>
                      <h4 className="text-lg font-black text-slate-800 mt-1">
                        {lifetimeProductsSold} units
                      </h4>
                      <span className="text-[9px] text-gray-400 font-semibold mt-1 block">Dispatched items</span>
                    </div>

                    <div className="bg-white border border-amber-200/30 p-4 rounded-2xl col-span-2 md:col-span-1">
                      <span className="text-[9px] text-gray-400 font-bold uppercase block">Global Customers</span>
                      <h4 className="text-lg font-black text-slate-800 mt-1">
                        {lifetimeCustomers} Buyers
                      </h4>
                      <span className="text-[9px] text-gray-400 font-semibold mt-1 block">Registered profiles</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB: Order dispatch and status management desk */}
            {adminTab === 'orders' && (
              <AdminOrderManager 
                orders={orders} 
                handleUpdateOrderStatus={handleUpdateOrderStatus} 
              />
            )}

            {/* TAB: Product catalog management workspace */}
            {adminTab === 'products' && (
              <AdminProductManager 
                products={products} 
                onUpdateProducts={onUpdateProducts} 
              />
            )}

            {/* TAB: User management & roles control */}
            {adminTab === 'roles' && (
              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
                <h2 className="heading-display text-base font-black text-gray-900 uppercase mb-6 flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#2fae4e]" /> REGISTERED CLIENTS & PRIVILEGES
                </h2>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-100 text-[10px] text-gray-400 font-bold uppercase">
                        <th className="pb-3 pr-2">NAME</th>
                        <th className="pb-3 pr-2">EMAIL ADDRESS</th>
                        <th className="pb-3 pr-2">PHONE</th>
                        <th className="pb-3 pr-2">ACTIVE PRIVILEGE ROLE</th>
                        <th className="pb-3 text-right">ELEVATE / DEMOTE COMMANDS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 font-semibold text-gray-700">
                      {usersList.map(u => (
                        <tr key={u.email} className="hover:bg-gray-50/50">
                          <td className="py-4 font-black text-gray-800">{u.name}</td>
                          <td className="py-4 text-gray-500">{u.email}</td>
                          <td className="py-4 text-gray-400">{u.phone}</td>
                          <td className="py-4">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${
                              u.role === 'admin' ? 'bg-blue-50 text-blue-600' :
                              u.role === 'sub_admin' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                            }`}>
                              {u.role}
                            </span>
                          </td>
                          <td className="py-4 text-right flex gap-1.5 justify-end">
                            <button 
                              onClick={() => handleToggleUserRole(u.email, 'user')}
                              disabled={u.role === 'user'}
                              className={`px-2 py-1 rounded text-[9px] font-bold uppercase border cursor-pointer transition-colors ${
                                u.role === 'user' 
                                  ? 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed' 
                                  : 'bg-white hover:bg-amber-50 border-amber-200 text-amber-600'
                              }`}
                            >
                              Buyer
                            </button>
                            <button 
                              onClick={() => handleToggleUserRole(u.email, 'sub_admin')}
                              disabled={u.role === 'sub_admin'}
                              className={`px-2 py-1 rounded text-[9px] font-bold uppercase border cursor-pointer transition-colors ${
                                u.role === 'sub_admin' 
                                  ? 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed' 
                                  : 'bg-white hover:bg-emerald-50 border-emerald-200 text-emerald-600'
                              }`}
                            >
                              Sub-Admin
                            </button>
                            <button 
                              onClick={() => handleToggleUserRole(u.email, 'admin')}
                              disabled={u.role === 'admin'}
                              className={`px-2 py-1 rounded text-[9px] font-bold uppercase border cursor-pointer transition-colors ${
                                u.role === 'admin' 
                                  ? 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed' 
                                  : 'bg-white hover:bg-blue-50 border-blue-200 text-blue-600'
                              }`}
                            >
                              Admin
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB: Product creator form */}
            {adminTab === 'new-product' && (
              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm text-left">
                <h2 className="heading-display text-base font-black text-gray-900 uppercase mb-6 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-[#2fae4e]" /> ADD A NEW PRODUCT TO CATALOG
                </h2>

                {newProdSaved && (
                  <div className="bg-green-50 border border-green-100 text-[#2fae4e] text-xs font-bold p-4 rounded-xl mb-6 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 animate-bounce" />
                    Product registered successfully! It is now active on the store Home and Shop pages.
                  </div>
                )}

                {newProdError && (
                  <div className="bg-red-50 border border-red-100 text-red-600 text-xs font-bold p-4 rounded-xl mb-6 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {newProdError}
                  </div>
                )}

                <form onSubmit={handleCreateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Product Name *</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g. Premium Silk Scarf Combo Pack"
                      value={newProdName} 
                      onChange={e => setNewProdName(e.target.value)}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Product Category</label>
                    <select 
                      value={newProdCat} 
                      onChange={e => setNewProdCat(e.target.value)}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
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

                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Price ($) *</label>
                    <input 
                      type="number" 
                      required 
                      step="0.01"
                      placeholder="e.g. 299.00"
                      value={newProdPrice} 
                      onChange={e => setNewProdPrice(e.target.value)}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">MSRP Original Price ($)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      placeholder="e.g. 350.00"
                      value={newProdOrigPrice} 
                      onChange={e => setNewProdOrigPrice(e.target.value)}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Brand Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Luxury, GadgetPro, Swoo Mart"
                      value={newProdBrand} 
                      onChange={e => setNewProdBrand(e.target.value)}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Fallback preset image asset (Used if no custom images uploaded)</label>
                    <select 
                      value={newProdImage} 
                      onChange={e => setNewProdImage(e.target.value)}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-bold"
                    >
                      <option value="/src/assets/images/mini_fan_product_1783801510598.jpg">Rechargeable Hand Mini Fan</option>
                      <option value="/src/assets/images/unisex_attar_perfume_1783801523109.jpg">Amber Oud Unisex Attar</option>
                      <option value="/src/assets/images/love_pillow_heart_1783801538048.jpg">Heart Fluffy Plush Pillow</option>
                      <option value="/src/assets/images/gift_pack_box_1783801550582.jpg">Premium Teddy Ribbon Gift Hamper</option>
                      <option value="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80">Pink Heart Jewelry Set</option>
                      <option value="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&auto=format&fit=crop&q=80">Emerald Butterfly Earrings</option>
                    </select>
                  </div>

                  {/* 4 Image Upload slots section */}
                  <div className="md:col-span-2 bg-slate-50 border border-slate-200/60 p-5 rounded-2xl mb-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                      <div>
                        <label className="block text-xs font-black text-slate-800 uppercase tracking-tight">
                          CUSTOM PRODUCT IMAGES UPLOAD (4 SLOTS)
                        </label>
                        <p className="text-[10px] text-slate-500 font-medium mt-0.5 leading-relaxed">
                          Drag and drop or browse to upload custom product images. Images are securely saved in ImgBB cloud storage. First uploaded image serves as main product thumbnail.
                        </p>
                      </div>
                      <span className="self-start sm:self-center text-[9px] bg-emerald-50 text-[#2fae4e] font-black px-2.5 py-1 rounded-full border border-emerald-100 uppercase tracking-wider">
                        SECURE IMGBB API
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {[0, 1, 2, 3].map((idx) => (
                        <div key={idx} className="relative flex flex-col items-center">
                          <div className="w-full h-28 border-2 border-dashed border-slate-200 rounded-xl bg-white hover:border-[#2fae4e] transition-colors overflow-hidden flex flex-col items-center justify-center text-center p-2">
                            {uploadedImages[idx] ? (
                              <div className="w-full h-full relative group">
                                <img 
                                  src={uploadedImages[idx]} 
                                  alt={`Custom uploaded ${idx + 1}`} 
                                  className="w-full h-full object-cover rounded-lg"
                                  referrerPolicy="no-referrer"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleRemoveImage(idx)}
                                  className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full shadow transition-colors cursor-pointer"
                                  title="Remove Image"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                                <div className="absolute bottom-1 left-1 bg-black/60 text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase">
                                  {idx === 0 ? 'Cover Image' : `Slot ${idx + 1}`}
                                </div>
                              </div>
                            ) : uploadingIndices[idx] ? (
                              <div className="flex flex-col items-center justify-center gap-1">
                                <RefreshCw className="w-5 h-5 text-[#2fae4e] animate-spin" />
                                <span className="text-[9px] text-slate-400 font-black uppercase">Uploading...</span>
                              </div>
                            ) : (
                              <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer gap-1.5 p-1 group">
                                <Upload className="w-5 h-5 text-slate-400 group-hover:text-[#2fae4e] transition-colors" />
                                <span className="text-[9px] text-slate-500 font-bold uppercase group-hover:text-[#2fae4e] transition-colors">
                                  {idx === 0 ? 'Upload Cover' : `Upload Slot ${idx + 1}`}
                                </span>
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                      handleImageUpload(idx, e.target.files[0]);
                                    }
                                  }}
                                  className="hidden" 
                                />
                              </label>
                            )}
                          </div>
                          {uploadErrors[idx] && (
                            <span className="text-[8px] text-red-500 font-bold mt-1.5 text-center leading-tight">
                              {uploadErrors[idx]}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Add Feature Bullet specs</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="Type spec (e.g. 100% Combed Organic Cotton) and click add"
                        value={newProdSpec} 
                        onChange={e => setNewProdSpec(e.target.value)}
                        className="flex-1 text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-semibold"
                      />
                      <button 
                        type="button" 
                        onClick={addSpecCreator}
                        className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-black px-5 rounded-xl cursor-pointer uppercase"
                      >
                        Add Spec
                      </button>
                    </div>
                    {newProdSpecsList.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {newProdSpecsList.map((spec, sIdx) => (
                          <span key={sIdx} className="bg-gray-100 text-slate-700 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                            {spec}
                            <X className="w-3 h-3 text-red-500 cursor-pointer" onClick={() => setNewProdSpecsList(p => p.filter((_, idx) => idx !== sIdx))} />
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Product Description</label>
                    <textarea 
                      rows={3} 
                      placeholder="Type thorough details about standard options, color guarantees, and premium quality metrics..."
                      value={newProdDesc} 
                      onChange={e => setNewProdDesc(e.target.value)}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#2fae4e] bg-white font-semibold animate-none"
                    />
                  </div>

                  <div className="md:col-span-2 text-right mt-3">
                    <button type="submit" className="bg-[#2fae4e] hover:bg-[#228b3c] text-white text-xs font-black uppercase py-3 px-8 rounded-xl shadow cursor-pointer transition-colors">
                      Register & Release Product
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB: Global Settings config */}
            {adminTab === 'settings' && (
              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm text-left">
                <h2 className="heading-display text-base font-black text-gray-900 uppercase mb-6 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-[#2fae4e]" /> SYSTEM REGULATION RULES
                </h2>

                {configSaved && (
                  <div className="bg-green-50 border border-green-100 text-[#2fae4e] text-xs font-bold p-4 rounded-xl mb-6 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 animate-bounce" />
                    Global store configurations successfully applied!
                  </div>
                )}

                <div className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">VAT/Tax Rate Percentage (%)</label>
                      <input 
                        type="number" 
                        value={vatPercent}
                        onChange={e => setVatPercent(e.target.value)}
                        className="w-full text-xs border border-gray-200 rounded-xl px-4 py-2.5 bg-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Free Shipping Threshold ($)</label>
                      <input 
                        type="number" 
                        value={shippingThreshold}
                        onChange={e => setShippingThreshold(e.target.value)}
                        className="w-full text-xs border border-gray-200 rounded-xl px-4 py-2.5 bg-white font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-1">Header Top Bar Promotion Notice Banner Message</label>
                    <input 
                      type="text" 
                      value={storeNotice}
                      onChange={e => setStoreNotice(e.target.value)}
                      className="w-full text-xs border border-gray-200 rounded-xl px-4 py-2.5 bg-white font-bold"
                    />
                  </div>

                  {/* Toggle switches */}
                  <div className="border-t border-gray-100 pt-4">
                    <label className="flex items-center justify-between cursor-pointer py-2">
                      <div>
                        <h4 className="text-xs font-black text-gray-800 uppercase">STORE MAINTENANCE MODE</h4>
                        <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">Restrict visitors from viewing catalog lists while doing schema migrations.</p>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={maintenanceMode}
                        onChange={() => setMaintenanceMode(!maintenanceMode)}
                        className="w-10 h-6 text-[#2fae4e] focus:ring-[#2fae4e] rounded-full cursor-pointer"
                      />
                    </label>
                  </div>

                  <div className="text-right border-t border-gray-100 pt-4">
                    <button 
                      onClick={() => {
                        setConfigSaved(true);
                        setTimeout(() => setConfigSaved(false), 3000);
                      }} 
                      className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-black uppercase py-2.5 px-6 rounded-xl shadow cursor-pointer transition-colors"
                    >
                      Save Configuration
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: MongoDB Database Status */}
            {adminTab === 'mongodb' && (
              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm text-left animate-fade-in">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-5 mb-6">
                  <div>
                    <h2 className="heading-display text-base font-black text-gray-900 uppercase flex items-center gap-2">
                      <Globe className="w-5 h-5 text-emerald-500 animate-pulse" /> MONGODB DATABASE CONTROL
                    </h2>
                    <p className="text-xs text-gray-400 font-semibold mt-1">Configure and synchronize your live database collections dynamically.</p>
                  </div>
                  <button 
                    onClick={fetchDbStatus}
                    className="flex items-center gap-1.5 text-xs font-black text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-200 px-4 py-2 rounded-xl cursor-pointer uppercase transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Refresh Status
                  </button>
                </div>

                {dbStatus ? (
                  <div className="flex flex-col gap-6">
                    {/* Connection Status Banner */}
                    <div className={`p-5 rounded-2xl border ${
                      dbStatus.connected 
                        ? 'bg-emerald-50/50 border-emerald-100 text-emerald-800' 
                        : 'bg-amber-50/50 border-amber-100 text-amber-800'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className="relative flex h-3 w-3">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dbStatus.connected ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                          <span className={`relative inline-flex rounded-full h-3 w-3 ${dbStatus.connected ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                        </span>
                        <div>
                          <h4 className="text-sm font-black uppercase">
                            {dbStatus.connected ? '🟢 DATABASE CONNECTED SUCCESSFULLY' : '🟡 USING LOCAL BACKUP (OFFLINE)'}
                          </h4>
                          <p className="text-xs mt-1 font-semibold opacity-90 leading-relaxed">
                            {dbStatus.connected 
                              ? `Your application is successfully linked to MongoDB Atlas! All active product inventories and catalog metadata are fetched live.`
                              : `MongoDB URI is not configured yet or the connection failed. The application is running smoothly using the integrated local catalog backup.`}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* DB Configuration Parameters Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                        <span className="text-[9px] font-black uppercase text-slate-400 block mb-1">Target Connection URI</span>
                        <code className="text-xs font-mono font-bold text-slate-700 block break-all bg-white border border-slate-100 px-3 py-2 rounded-xl">
                          {dbStatus.uriConfigured 
                            ? 'mongodb+srv://******:******@cluster.mongodb.net/...' 
                            : 'No URI supplied. Add MONGODB_URI in secrets.'}
                        </code>
                      </div>

                      <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                        <span className="text-[9px] font-black uppercase text-slate-400 block mb-1">Database Name</span>
                        <code className="text-xs font-mono font-bold text-slate-700 block bg-white border border-slate-100 px-3 py-2 rounded-xl">
                          {dbStatus.database || 'Not configured'}
                        </code>
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-3">Active Database Collections</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                        <div className="bg-white border border-slate-100 p-3 rounded-xl flex justify-between items-center">
                          <span className="text-gray-400 font-sans font-bold">Products Collection:</span>
                          <span className="text-slate-800 font-bold">{dbStatus.collections.products}</span>
                        </div>
                        <div className="bg-white border border-slate-100 p-3 rounded-xl flex justify-between items-center">
                          <span className="text-gray-400 font-sans font-bold">Categories Collection:</span>
                          <span className="text-slate-800 font-bold">{dbStatus.collections.categories}</span>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Database Verification section */}
                    <div className="bg-white border border-slate-200/60 p-6 rounded-2xl shadow-sm text-left">
                      <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-5 h-5 text-[#2fae4e]" />
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">DATABASE INTEGRITY VERIFICATION</h3>
                      </div>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4">
                        Do you want to verify your active MongoDB database connection and count the number of live items? Clicking the button below will perform a direct check on your remote collections.
                      </p>

                      <div className="flex items-center gap-4">
                        <button
                          onClick={handleSeedDatabase}
                          disabled={seedingLoading || !dbStatus.connected}
                          className={`text-xs font-black uppercase py-2.5 px-6 rounded-xl shadow transition-colors flex items-center gap-2 ${
                            dbStatus.connected 
                              ? 'bg-[#2fae4e] hover:bg-[#228b3c] text-white cursor-pointer' 
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          {seedingLoading ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Checking Database...
                            </>
                          ) : (
                            <>
                              <Check className="w-3.5 h-3.5" /> Verify Remote Collections
                            </>
                          )}
                        </button>
                        {!dbStatus.connected && (
                          <span className="text-[10px] text-amber-600 font-bold">⚠️ Connection required to perform integrity checks</span>
                        )}
                      </div>

                      {seedingResult && (
                        <div className={`mt-4 p-4 rounded-xl border text-xs font-mono font-bold ${seedingResult.success ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-red-50 border-red-100 text-red-800'}`}>
                          {seedingResult.success ? (
                            <div>
                              <p className="text-emerald-700 font-sans font-black mb-1">🎉 SUCCESS! Database Integrity Check Passed!</p>
                              <p>• Connected to remote MongoDB atlas cluster</p>
                              <p>• Real products count in database: {seedingResult.stats?.existingProducts ?? 0}</p>
                              <p>• Real categories count in database: {seedingResult.stats?.existingCategories ?? 0}</p>
                            </div>
                          ) : (
                            <div>
                              <p className="text-red-700 font-sans font-black mb-1">❌ ERROR Verification Failed:</p>
                              <p>{seedingResult.error || seedingResult.message}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* 🗑️ Database Cleaning Section */}
                    <div className="bg-red-50/30 border border-red-200/60 p-6 rounded-2xl shadow-sm text-left">
                      <div className="flex items-center gap-2 mb-3">
                        <Trash2 className="w-5 h-5 text-red-500" />
                        <h3 className="text-sm font-black text-red-800 uppercase tracking-tight">CLEAN ALL DEMO & MOCK DATA</h3>
                      </div>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4">
                        Do you want to wipe/clean all active demo data from your database? Clicking the button below will permanently delete all products, categories, orders, support tickets, and guest users from MongoDB to make your store fresh.
                      </p>

                      <div className="flex items-center gap-4">
                        <button
                          onClick={handleClearDatabase}
                          disabled={clearLoading || !dbStatus.connected}
                          className={`text-xs font-black uppercase py-2.5 px-6 rounded-xl shadow transition-colors flex items-center gap-2 ${
                            dbStatus.connected 
                              ? 'bg-red-600 hover:bg-red-700 text-white cursor-pointer' 
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          {clearLoading ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Clearing Database...
                            </>
                          ) : (
                            <>
                              <Trash2 className="w-3.5 h-3.5" /> Wipe/Delete All Data
                            </>
                          )}
                        </button>
                        {!dbStatus.connected && (
                          <span className="text-[10px] text-amber-600 font-bold">⚠️ Connection required to clear remote data</span>
                        )}
                      </div>

                      {clearResult && (
                        <div className={`mt-4 p-4 rounded-xl border text-xs font-mono font-bold ${clearResult.success ? 'bg-green-50 border-green-100 text-green-800' : 'bg-red-50 border-red-100 text-red-800'}`}>
                          {clearResult.success ? (
                            <div>
                              <p className="text-green-700 font-sans font-black mb-1">🎉 SUCCESS! All Database Collections Wiped!</p>
                              <p className="font-sans mb-2">{clearResult.message}</p>
                              <div className="text-[11px] grid grid-cols-2 gap-2 mt-2 bg-white/50 p-2 rounded-lg">
                                {Object.entries(clearResult.results || {}).map(([col, deleted]) => (
                                  <div key={col} className="flex justify-between border-b border-gray-100/50 pb-1">
                                    <span className="text-gray-500 font-sans font-bold">{col}:</span>
                                    <span className="text-slate-800">
                                      {deleted === -1 ? 'Collection skipped/not found' : `${deleted} deleted`}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div>
                              <p className="text-red-700 font-sans font-black mb-1">❌ ERROR Clearing Database:</p>
                              <p>{clearResult.error || clearResult.message}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Step-by-Step setup guide */}
                    <div className="bg-slate-50/50 border border-dashed border-slate-200 p-5 rounded-2xl text-left">
                      <h4 className="text-xs font-black text-slate-800 uppercase mb-3">🔧 How to set your MongoDB Connection Secrets:</h4>
                      <ol className="text-xs text-slate-600 space-y-2 list-decimal list-inside font-medium leading-relaxed">
                        <li>Open the <b className="text-slate-900">Settings</b> menu in the top-right of your AI Studio Workspace.</li>
                        <li>Add your database secrets as Environment Variables:
                          <ul className="pl-5 list-disc space-y-1 mt-1 text-[11px] text-slate-500 font-semibold">
                            <li><code className="bg-white px-1.5 py-0.5 rounded border border-slate-200 font-black">MONGODB_URI</code> : Your connection string containing username and password.</li>
                            <li><code className="bg-white px-1.5 py-0.5 rounded border border-slate-200 font-black">MONGODB_DB_NAME</code> : Your chosen database name (e.g. <code className="text-[#2fae4e]">swoo_mart</code>).</li>
                          </ul>
                        </li>
                        <li>Refresh this status view to confirm the dynamic connection is active!</li>
                      </ol>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <RefreshCw className="w-8 h-8 text-gray-300 animate-spin mx-auto mb-2" />
                    <p className="text-xs text-gray-500 font-bold">Querying backend database connection state...</p>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
