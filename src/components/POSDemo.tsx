import React, { useState, useEffect } from 'react';
import { 
  Search, Plus, Minus, Trash2, QrCode, Printer, Database, 
  RefreshCw, UserCheck, BarChart3, ShoppingBag, Package, 
  Users, Settings, CheckCircle2, Sparkles, Smartphone, Laptop,
  ReceiptText 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface POSItem {
  id: string;
  name: string;
  sku: string;
  price: number;
  category: string;
  stock: number;
  minStock: number;
  supplier?: string;
  rackLocation?: string;
}

interface CartItem {
  product: POSItem;
  quantity: number;
}

interface Customer {
  id: string;
  name: string;
  phone: string;
  points: number;
  totalSpent: number;
  email?: string;
  city?: string;
}

export default function POSDemo({ darkMode }: { darkMode: boolean }) {
  // Demo Catalog
  const [catalog, setCatalog] = useState<POSItem[]>([
    { id: '1', name: 'Nexus iPad Pro 12.9', sku: 'NEX-IPAD', price: 1099, category: 'Hardware', stock: 14, minStock: 3, supplier: 'Apple Authorized PK', rackLocation: 'Aisle 2-A' },
    { id: '2', name: 'Logitech MX Master 3S', sku: 'NEX-MX3S', price: 99, category: 'Accessories', stock: 42, minStock: 10, supplier: 'Logitech Asia Dist', rackLocation: 'Aisle 3-D' },
    { id: '3', name: 'UltraSharp 4K Monitor', sku: 'NEX-US4K', price: 649, category: 'Hardware', stock: 8, minStock: 2, supplier: 'Dell Premier PK', rackLocation: 'Aisle 1-B' },
    { id: '4', name: 'Keychron K2 Mechanical Keyboard', sku: 'NEX-K2KB', price: 120, category: 'Accessories', stock: 25, minStock: 5, supplier: 'Keychron PK', rackLocation: 'Aisle 4-A' },
    { id: '5', name: 'Anker PowerPort GaN III', sku: 'NEX-GAN3', price: 49, category: 'Accessories', stock: 2, minStock: 5, supplier: 'Anker PK', rackLocation: 'Aisle 4-C' },
  ]);

  // Demo Customers
  const [customers, setCustomers] = useState<Customer[]>([
    { id: 'c1', name: 'Zainab Ahmed', phone: '0321-4567891', email: 'zainab@gmail.com', city: 'Lahore', points: 1250, totalSpent: 2450 },
    { id: 'c2', name: 'Bilal Khan', phone: '0300-9876543', email: 'bilal@gmail.com', city: 'Swabi', points: 430, totalSpent: 890 },
    { id: 'c3', name: 'M. Ibrahim', phone: '0333-1234567', email: 'ibrahim@gmail.com', city: 'Peshawar', points: 3100, totalSpent: 6200 },
  ]);

  const [activeTab, setActiveTab] = useState<'billing' | 'inventory' | 'customers' | 'analytics'>('billing');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [barcodeInput, setBarcodeInput] = useState('');
  const [barcodeAlert, setBarcodeAlert] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncTime, setSyncTime] = useState('Just Now');
  const [isMobileMode, setIsMobileMode] = useState(false);
  
  // New Item State for Inventory Tab
  const [newItemName, setNewItemName] = useState('');
  const [newItemSku, setNewItemSku] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemStock, setNewItemStock] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Hardware');
  const [newItemMinStock, setNewItemMinStock] = useState('5');
  const [newItemSupplier, setNewItemSupplier] = useState('');
  const [newItemRack, setNewItemRack] = useState('');

  // New Customer State for Customers CRM Tab
  const [newCustName, setNewCustName] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');
  const [newCustEmail, setNewCustEmail] = useState('');
  const [newCustCity, setNewCustCity] = useState('Swabi');
  const [newCustPoints, setNewCustPoints] = useState('0');

  // Checkout Billing states
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [cashPaid, setCashPaid] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Card' | 'EasyPaisa' | 'Bank Transfer'>('Cash');

  // Receipt & Payment states
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [receiptDetails, setReceiptDetails] = useState<{
    items: CartItem[];
    subtotal: number;
    discountPercent?: number;
    discountAmount?: number;
    tax: number;
    total: number;
    invoiceNo: string;
    customer: Customer | null;
    cashPaid?: number;
    changeDue?: number;
    paymentMethod?: string;
  } | null>(null);

  // Cart operations
  const addToCart = (item: POSItem) => {
    if (item.stock <= 0) return;
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.product.id === item.id);
      if (existing) {
        return prevCart.map((c) =>
          c.product.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prevCart, { product: item, quantity: 1 }];
    });
  };

  const updateCartQuantity = (itemId: string, change: number) => {
    setCart((prevCart) =>
      prevCart
        .map((c) => {
          if (c.product.id === itemId) {
            const newQty = c.quantity + change;
            return { ...c, quantity: newQty };
          }
          return c;
        })
        .filter((c) => c.quantity > 0)
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((c) => c.product.id !== itemId));
  };

  // Barcode Scanning Simulation
  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSku = barcodeInput.trim().toUpperCase();
    const foundItem = catalog.find((item) => item.sku.toUpperCase() === cleanSku || item.id === cleanSku);
    
    if (foundItem) {
      addToCart(foundItem);
      setBarcodeInput('');
      setBarcodeAlert(true);
      // Play a quick beep visual effect or sound equivalent if needed, but simple state is best
      setTimeout(() => setBarcodeAlert(false), 800);
    } else {
      alert(`SKU "${cleanSku}" not found. Try typing: "NEX-IPAD", "NEX-MX3S", or "NEX-K2KB"`);
    }
  };

  // Sync Cloud simulation
  const handleCloudSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      const now = new Date();
      setSyncTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1500);
  };

  // Pricing calculations
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const tax = Math.round(taxableAmount * 0.15); // 15% Tax standard
  const total = taxableAmount + tax;
  const changeDue = cashPaid ? Math.max(0, parseFloat(cashPaid) - total) : 0;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    const invoiceNo = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceiptDetails({
      items: [...cart],
      subtotal,
      discountPercent,
      discountAmount,
      tax,
      total,
      invoiceNo,
      customer: selectedCustomer,
      cashPaid: cashPaid ? parseFloat(cashPaid) : total,
      changeDue,
      paymentMethod
    });

    // Update stock in Catalog
    setCatalog((prevCatalog) =>
      prevCatalog.map((item) => {
        const cartItem = cart.find((c) => c.product.id === item.id);
        if (cartItem) {
          return { ...item, stock: Math.max(0, item.stock - cartItem.quantity) };
        }
        return item;
      })
    );

    // Update customer loyalty points and spending
    if (selectedCustomer) {
      setCustomers((prevCustomers) =>
        prevCustomers.map((cust) => {
          if (cust.id === selectedCustomer.id) {
            return {
              ...cust,
              points: cust.points + Math.floor(total / 10),
              totalSpent: cust.totalSpent + total
            };
          }
          return cust;
        })
      );
    }

    setCart([]);
    setSelectedCustomer(null);
    setDiscountPercent(0);
    setCashPaid('');
    setShowReceiptModal(true);
  };

  // Inventory item creation
  const handleAddNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName || !newItemSku || !newItemPrice || !newItemStock) return;

    const newItem: POSItem = {
      id: `item-${Date.now()}`,
      name: newItemName,
      sku: newItemSku.toUpperCase(),
      price: parseFloat(newItemPrice),
      category: newItemCategory,
      stock: parseInt(newItemStock),
      minStock: parseInt(newItemMinStock) || 5,
      supplier: newItemSupplier || 'Local Vendor',
      rackLocation: newItemRack || 'Shelf A'
    };

    setCatalog((prev) => [...prev, newItem]);
    setNewItemName('');
    setNewItemSku('');
    setNewItemPrice('');
    setNewItemStock('');
    setNewItemCategory('Hardware');
    setNewItemMinStock('5');
    setNewItemSupplier('');
    setNewItemRack('');
    alert('Item successfully added to POS Catalog!');
  };

  // Register Customer CRM Profile
  const handleAddNewCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName || !newCustPhone) return;

    const newCustomer: Customer = {
      id: `cust-${Date.now()}`,
      name: newCustName,
      phone: newCustPhone,
      email: newCustEmail,
      city: newCustCity,
      points: parseInt(newCustPoints) || 0,
      totalSpent: 0
    };

    setCustomers((prev) => [...prev, newCustomer]);
    setNewCustName('');
    setNewCustPhone('');
    setNewCustEmail('');
    setNewCustCity('Swabi');
    setNewCustPoints('0');
    alert('Customer registered in CRM directory!');
  };

  return (
    <div className={`relative rounded-3xl overflow-hidden shadow-2xl border ${
      darkMode ? 'bg-brand-darker border-slate-800' : 'bg-slate-50 border-slate-200'
    }`}>
      {/* Top POS Header bar */}
      <div className={`px-6 py-4 border-b flex flex-wrap items-center justify-between gap-4 ${
        darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-brand-royal/10 text-brand-royal">
            <ReceiptText className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className={`text-lg font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                NexusPOS v3.2
              </h4>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                LIVE DEMO
              </span>
            </div>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Interactive Sandbox Play Area
            </p>
          </div>
        </div>

        {/* Sync, Simulator Options & Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileMode(!isMobileMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
              isMobileMode 
                ? 'bg-brand-royal text-white border-brand-royal shadow-sm'
                : darkMode 
                  ? 'border-slate-800 hover:bg-slate-800 text-slate-300' 
                  : 'border-slate-200 hover:bg-slate-100 text-slate-600'
            }`}
          >
            {isMobileMode ? <Laptop className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
            {isMobileMode ? 'Switch to Desktop Mode' : 'Simulate Mobile POS'}
          </button>

          <button
            onClick={handleCloudSync}
            disabled={isSyncing}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
              darkMode 
                ? 'border-slate-800 hover:bg-slate-800 text-slate-300' 
                : 'border-slate-200 hover:bg-slate-100 text-slate-600'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-brand-royal' : ''}`} />
            {isSyncing ? 'Syncing...' : `Cloud Backuped (${syncTime})`}
          </button>
        </div>
      </div>

      {/* POS Sandbox Screen container */}
      <div className={`flex flex-col ${isMobileMode ? 'max-w-md mx-auto border-x border-slate-700/50' : 'lg:flex-row'} min-h-[580px]`}>
        
        {/* Left Operations Menu */}
        <div className={`p-4 border-r flex flex-row lg:flex-col gap-2 overflow-x-auto ${
          darkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-slate-100/50 border-slate-200'
        } ${isMobileMode ? 'w-full flex-row justify-around border-r-0 border-b' : 'w-full lg:w-56'}`}>
          
          <button
            onClick={() => setActiveTab('billing')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'billing'
                ? 'bg-brand-royal text-white shadow-md'
                : darkMode 
                  ? 'text-slate-400 hover:bg-slate-800/50 hover:text-white' 
                  : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Smart Billing</span>
          </button>

          <button
            onClick={() => setActiveTab('inventory')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'inventory'
                ? 'bg-brand-royal text-white shadow-md'
                : darkMode 
                  ? 'text-slate-400 hover:bg-slate-800/50 hover:text-white' 
                  : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Stock & Inventory</span>
            {catalog.some(i => i.stock <= i.minStock) && (
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping ml-auto" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('customers')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'customers'
                ? 'bg-brand-royal text-white shadow-md'
                : darkMode 
                  ? 'text-slate-400 hover:bg-slate-800/50 hover:text-white' 
                  : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Customers CRM</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'analytics'
                ? 'bg-brand-royal text-white shadow-md'
                : darkMode 
                  ? 'text-slate-400 hover:bg-slate-800/50 hover:text-white' 
                  : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Sales Analytics</span>
          </button>
        </div>

        {/* Dynamic Sandbox Workspace Area */}
        <div className="flex-1 p-5 flex flex-col gap-4 overflow-hidden">
          
          {/* TAB 1: SMART BILLING */}
          {activeTab === 'billing' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 h-full">
              
              {/* Product Grid selection */}
              <div className="xl:col-span-7 flex flex-col gap-4">
                {/* Barcode Simulator input */}
                <form onSubmit={handleBarcodeSubmit} className="flex gap-2">
                  <div className="relative flex-1">
                    <QrCode className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Simulate Barcode Scan (e.g. 'NEX-IPAD', 'NEX-MX3S')"
                      value={barcodeInput}
                      onChange={(e) => setBarcodeInput(e.target.value)}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                        barcodeAlert
                          ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 animate-bounce'
                          : darkMode
                            ? 'bg-slate-900 border-slate-800 text-white focus:border-brand-royal'
                            : 'bg-white border-slate-200 text-slate-900 focus:border-brand-royal'
                      }`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-brand-royal text-white rounded-xl text-sm font-medium hover:bg-brand-royal/90 transition-all shadow-sm flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    Scan
                  </button>
                </form>

                {/* Categories and Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 overflow-y-auto max-h-[400px] pr-1">
                  {catalog.map((item) => {
                    const isLowStock = item.stock <= item.minStock;
                    const isOutOfStock = item.stock === 0;

                    return (
                      <div
                        key={item.id}
                        onClick={() => !isOutOfStock && addToCart(item)}
                        className={`group p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                          isOutOfStock
                            ? 'opacity-50 cursor-not-allowed border-slate-800'
                            : darkMode
                              ? 'bg-slate-900/40 border-slate-800/80 hover:border-brand-royal/50 hover:bg-slate-900'
                              : 'bg-white border-slate-200 hover:border-brand-royal/50 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1 mb-2">
                          <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                            darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {item.sku}
                          </span>
                          
                          {isOutOfStock ? (
                            <span className="text-[10px] font-bold text-red-500 bg-red-500/15 px-1.5 py-0.5 rounded">
                              OUT
                            </span>
                          ) : isLowStock ? (
                            <span className="text-[10px] font-bold text-amber-500 bg-amber-500/15 px-1.5 py-0.5 rounded">
                              {item.stock} LEFT
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/15 px-1.5 py-0.5 rounded">
                              In Stock
                            </span>
                          )}
                        </div>

                        <h5 className={`text-sm font-bold truncate ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                          {item.name}
                        </h5>
                        <p className="text-xs text-brand-royal font-bold font-mono mt-1">
                          ${item.price.toLocaleString()}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Side billing cart panel */}
              <div className={`xl:col-span-5 rounded-2xl border p-4 flex flex-col gap-4 ${
                darkMode ? 'bg-slate-900/20 border-slate-800/60' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center justify-between border-b pb-3 border-slate-800/50">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-brand-royal" />
                    <h5 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      Active Ticket
                    </h5>
                  </div>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                    darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {cart.reduce((sum, c) => sum + c.quantity, 0)} Items
                  </span>
                </div>

                {/* Customer Link selection */}
                <div className="flex gap-2">
                  <select
                    className={`flex-1 text-xs py-2 px-3 rounded-lg border outline-none ${
                      darkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                    value={selectedCustomer ? selectedCustomer.id : ''}
                    onChange={(e) => {
                      const matched = customers.find(c => c.id === e.target.value);
                      setSelectedCustomer(matched || null);
                    }}
                  >
                    <option value="">Walk-in Customer</option>
                    {customers.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>
                    ))}
                  </select>
                </div>

                {/* Cart list items */}
                <div className="flex-1 overflow-y-auto max-h-[180px] space-y-2.5 pr-1">
                  {cart.length === 0 ? (
                    <div className="text-center py-8 text-slate-500 text-xs">
                      Cart is empty. Tap items on catalog grid or scan barcodes to begin checkout.
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.product.id}
                        className={`flex items-center justify-between gap-2 p-2 rounded-xl ${
                          darkMode ? 'bg-slate-900/50' : 'bg-slate-50'
                        }`}
                      >
                        <div className="flex-1 min-w-0">
                          <h6 className={`text-xs font-semibold truncate ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                            {item.product.name}
                          </h6>
                          <span className="text-[10px] text-slate-500 font-mono">
                            ${item.product.price} x {item.quantity}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, -1)}
                            className="p-1 rounded bg-slate-800 text-slate-400 hover:bg-slate-700"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold font-mono px-1 w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, 1)}
                            className="p-1 rounded bg-slate-800 text-slate-400 hover:bg-slate-700"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1 rounded text-red-500 hover:bg-red-500/10 ml-1"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Additional Billing Input Fields */}
                <div className="grid grid-cols-2 gap-2.5 border-t pt-3 border-slate-800/10 dark:border-slate-800">
                  <div>
                    <label className="block text-[9px] uppercase font-extrabold text-slate-400 mb-1">Discount (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="0"
                      value={discountPercent || ''}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 0;
                        setDiscountPercent(Math.min(100, Math.max(0, val)));
                      }}
                      className={`w-full text-xs px-2 py-1.5 rounded-lg border outline-none ${
                        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-extrabold text-slate-400 mb-1">Pay Mode</label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value as any)}
                      className={`w-full text-xs px-2 py-1.5 rounded-lg border outline-none ${
                        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <option value="Cash">Cash</option>
                      <option value="Card">Card</option>
                      <option value="EasyPaisa">EasyPaisa</option>
                      <option value="Bank Transfer">Bank Transfer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] uppercase font-extrabold text-slate-400 mb-1">Cash Paid ($)</label>
                  <input
                    type="number"
                    placeholder="Enter cash received"
                    value={cashPaid}
                    onChange={(e) => setCashPaid(e.target.value)}
                    className={`w-full text-xs px-2.5 py-1.5 rounded-lg border outline-none ${
                      darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                </div>

                {/* Summary calculation */}
                <div className="border-t pt-3 space-y-1.5 border-slate-800/50">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Subtotal:</span>
                    <span className="font-mono">${subtotal.toLocaleString()}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-xs text-rose-500">
                      <span>Discount ({discountPercent}%):</span>
                      <span className="font-mono">-${discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>GST Tax (15%):</span>
                    <span className="font-mono">${tax.toLocaleString()}</span>
                  </div>
                  <div className={`flex justify-between text-sm font-bold border-t pt-2 mt-1 ${
                    darkMode ? 'text-white border-slate-800' : 'text-slate-900 border-slate-100'
                  }`}>
                    <span>Grand Total:</span>
                    <span className="font-mono text-brand-royal">${total.toLocaleString()}</span>
                  </div>
                  {cashPaid && parseFloat(cashPaid) >= total && (
                    <div className="flex justify-between text-xs text-emerald-500 font-bold">
                      <span>Change Due:</span>
                      <span className="font-mono">${changeDue.toLocaleString()}</span>
                    </div>
                  )}
                </div>

                {/* Checkout Trigger */}
                <button
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className={`w-full py-3 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 transition-all ${
                    cart.length === 0
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : 'bg-brand-royal text-white hover:bg-brand-royal/95 shadow-md hover:shadow-brand-royal/10'
                  }`}
                >
                  <Printer className="w-4 h-4" />
                  Print Receipt & Pay
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: INVENTORY */}
          {activeTab === 'inventory' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 h-full">
              
              {/* Left list table */}
              <div className="xl:col-span-8 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h5 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    Active Stock Register
                  </h5>
                  <span className="text-xs text-slate-500">Total Items: {catalog.length}</span>
                </div>

                <div className={`border rounded-2xl overflow-hidden overflow-x-auto ${
                  darkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-200'
                }`}>
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className={`border-b ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                        <th className="p-3 font-semibold">Product SKU</th>
                        <th className="p-3 font-semibold">Name</th>
                        <th className="p-3 font-semibold text-center">Category</th>
                        <th className="p-3 font-semibold text-right">Price</th>
                        <th className="p-3 font-semibold text-center">Stock</th>
                        <th className="p-3 font-semibold">Rack & Supplier</th>
                        <th className="p-3 font-semibold text-center">Alerts</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                      {catalog.map((item) => {
                        const isLow = item.stock <= item.minStock;
                        return (
                          <tr key={item.id} className={darkMode ? 'hover:bg-slate-800/10' : 'hover:bg-slate-50'}>
                            <td className="p-3 font-mono font-medium text-brand-royal">{item.sku}</td>
                            <td className="p-3 font-semibold">{item.name}</td>
                            <td className="p-3 text-center text-slate-500 font-medium">{item.category}</td>
                            <td className="p-3 text-right font-mono font-semibold">${item.price}</td>
                            <td className="p-3 text-center font-bold font-mono">{item.stock}</td>
                            <td className="p-3 text-slate-400 font-semibold text-[10px]">
                              {item.rackLocation || 'Shelf A'} ({item.supplier || 'Local Vendor'})
                            </td>
                            <td className="p-3 text-center">
                              {item.stock === 0 ? (
                                <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-400 font-bold text-[10px]">
                                  OUT OF STOCK
                                </span>
                              ) : isLow ? (
                                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-bold text-[10px] animate-pulse">
                                  CRITICAL STOCK
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold text-[10px]">
                                  SECURE
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Add Custom Item Sandbox Form */}
              <div className={`xl:col-span-4 rounded-2xl border p-4 flex flex-col gap-4 ${
                darkMode ? 'bg-slate-900/20 border-slate-800/60' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center gap-2 border-b pb-3 border-slate-800/50">
                  <Package className="w-4 h-4 text-brand-royal" />
                  <h5 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    Add Sandbox Item
                  </h5>
                </div>

                 <form onSubmit={handleAddNewItem} className="space-y-3">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Item Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Logitech Mouse"
                      value={newItemName}
                      onChange={(e) => setNewItemName(e.target.value)}
                      className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${
                        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">SKU Code</label>
                      <input
                        type="text"
                        required
                        placeholder="NEX-M1"
                        value={newItemSku}
                        onChange={(e) => setNewItemSku(e.target.value)}
                        className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Category</label>
                      <select
                        value={newItemCategory}
                        onChange={(e) => setNewItemCategory(e.target.value)}
                        className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <option value="Hardware">Hardware</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Pharmacy">Pharmacy</option>
                        <option value="Grocery">Grocery</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Garments">Garments</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Price ($)</label>
                      <input
                        type="number"
                        required
                        placeholder="120"
                        value={newItemPrice}
                        onChange={(e) => setNewItemPrice(e.target.value)}
                        className={`w-full text-xs px-2 py-2 rounded-lg border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Stock</label>
                      <input
                        type="number"
                        required
                        placeholder="20"
                        value={newItemStock}
                        onChange={(e) => setNewItemStock(e.target.value)}
                        className={`w-full text-xs px-2 py-2 rounded-lg border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Min Alert</label>
                      <input
                        type="number"
                        placeholder="5"
                        value={newItemMinStock}
                        onChange={(e) => setNewItemMinStock(e.target.value)}
                        className={`w-full text-xs px-2 py-2 rounded-lg border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Supplier</label>
                      <input
                        type="text"
                        placeholder="e.g. Logitech Dist"
                        value={newItemSupplier}
                        onChange={(e) => setNewItemSupplier(e.target.value)}
                        className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Rack / Shelf</label>
                      <input
                        type="text"
                        placeholder="e.g. Aisle 3-D"
                        value={newItemRack}
                        onChange={(e) => setNewItemRack(e.target.value)}
                        className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-brand-royal hover:bg-brand-royal/90 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm mt-1"
                  >
                    <Plus className="w-4 h-4" />
                    Insert to register
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOMERS */}
          {activeTab === 'customers' && (
            <div className="flex flex-col gap-4 text-left">
              <div className="flex items-center justify-between">
                <h5 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  CRM Directory (Loyalty Tracker)
                </h5>
                <span className="text-xs text-slate-500">Registered: {customers.length}</span>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 h-full">
                {/* Left list of customers */}
                <div className="xl:col-span-8 flex flex-col gap-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {customers.map((cust) => (
                      <div
                        key={cust.id}
                        className={`p-4 rounded-2xl border flex flex-col gap-3 ${
                          darkMode ? 'bg-slate-900/40 border-slate-800 hover:border-brand-royal/40' : 'bg-white border-slate-200 hover:border-brand-royal/40'
                        } transition-all`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-brand-royal/10 text-brand-royal font-bold text-sm flex items-center justify-center shrink-0">
                            {cust.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h6 className={`text-sm font-bold truncate ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                              {cust.name}
                            </h6>
                            <p className="text-xs text-slate-500 font-mono">{cust.phone}</p>
                            {cust.email && <p className="text-[10px] text-slate-400 truncate mt-0.5">{cust.email}</p>}
                            {cust.city && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-royal/5 border border-brand-royal/10 text-brand-royal mt-1.5 inline-block font-bold">
                                {cust.city}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 border-t border-slate-800/40 pt-2.5 text-xs">
                          <div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">Loyalty Points</span>
                            <span className="font-mono font-bold text-emerald-400">{cust.points} pts</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">Total Spend</span>
                            <span className="font-mono font-bold text-brand-royal">${cust.totalSpent.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right register form */}
                <div className={`xl:col-span-4 rounded-2xl border p-4 flex flex-col gap-4 ${
                  darkMode ? 'bg-slate-900/20 border-slate-800/60' : 'bg-white border-slate-200'
                }`}>
                  <div className="flex items-center gap-2 border-b pb-3 border-slate-800/50">
                    <Users className="w-4 h-4 text-brand-royal" />
                    <h5 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      Register CRM Customer
                    </h5>
                  </div>

                  <form onSubmit={handleAddNewCustomer} className="space-y-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Customer Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Muhammad Bilal"
                        value={newCustName}
                        onChange={(e) => setNewCustName(e.target.value)}
                        className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Phone Number</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 0318-9105623"
                        value={newCustPhone}
                        onChange={(e) => setNewCustPhone(e.target.value)}
                        className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="e.g. customer@gmail.com"
                        value={newCustEmail}
                        onChange={(e) => setNewCustEmail(e.target.value)}
                        className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">City</label>
                        <select
                          value={newCustCity}
                          onChange={(e) => setNewCustCity(e.target.value)}
                          className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${
                            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        >
                          <option value="Swabi">Swabi</option>
                          <option value="Lahore">Lahore</option>
                          <option value="Peshawar">Peshawar</option>
                          <option value="Islamabad">Islamabad</option>
                          <option value="Karachi">Karachi</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Opening Pts</label>
                        <input
                          type="number"
                          placeholder="0"
                          value={newCustPoints}
                          onChange={(e) => setNewCustPoints(e.target.value)}
                          className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${
                            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-brand-royal hover:bg-brand-royal/90 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm mt-2"
                    >
                      <Plus className="w-4 h-4" />
                      Register CRM Profile
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-4">
              <h5 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Executive Sales Performance
              </h5>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-slate-500">Gross Sales</span>
                  <h4 className="text-2xl font-bold font-mono text-brand-royal mt-1">$45,390</h4>
                  <span className="text-emerald-400 text-xs font-bold font-mono flex items-center gap-1 mt-1">
                    ↑ 18.2% vs last month
                  </span>
                </div>
                <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-slate-500">Transactions Count</span>
                  <h4 className="text-2xl font-bold font-mono mt-1">482</h4>
                  <span className="text-emerald-400 text-xs font-bold font-mono flex items-center gap-1 mt-1">
                    ↑ 4.5% vs last week
                  </span>
                </div>
                <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-slate-500">Avg Ticket Value</span>
                  <h4 className="text-2xl font-bold font-mono text-cyan-400 mt-1">$94.17</h4>
                  <span className="text-slate-500 text-xs font-bold font-mono flex items-center gap-1 mt-1">
                    Consistent
                  </span>
                </div>
              </div>

              {/* Custom styled mock bar chart */}
              <div className={`p-4 rounded-2xl border ${
                darkMode ? 'bg-slate-900/20 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <h6 className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Hourly Inflow Trend (Simulated)</h6>
                <div className="flex items-end justify-between gap-2 h-28 pt-4">
                  {[35, 45, 20, 65, 80, 50, 95, 70, 85, 40, 60, 75].map((val, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 group">
                      <div className="w-full relative rounded-t bg-slate-800 overflow-hidden h-full">
                        <div
                          style={{ height: `${val}%` }}
                          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-royal to-cyan-400 group-hover:from-brand-royal/80 group-hover:to-cyan-400/80 transition-all rounded-t"
                        />
                      </div>
                      <span className="text-[9px] font-mono text-slate-500">
                        {idx + 9}:00
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* RECEIPT MODAL SIMULATION */}
      <AnimatePresence>
        {showReceiptModal && receiptDetails && (
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`max-w-sm w-full rounded-2xl p-5 shadow-2xl border text-slate-900 ${
                darkMode ? 'bg-white' : 'bg-white'
              }`}
            >
              <div className="text-center border-b border-dashed border-slate-300 pb-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-2.5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-extrabold text-slate-900 tracking-tight font-display">
                  NEXUSDEV POS
                </h4>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                  Main Bazar, KPK Swabi Headquarter, Swabi
                </p>
                <p className="text-[10px] text-slate-500 font-mono">
                  Tel: +92-318-9105623
                </p>
              </div>

              <div className="py-4 border-b border-dashed border-slate-300 text-xs font-mono text-slate-700 space-y-1">
                <div className="flex justify-between">
                  <span>INVOICE:</span>
                  <span className="font-bold text-slate-900">{receiptDetails.invoiceNo}</span>
                </div>
                <div className="flex justify-between">
                  <span>DATE:</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>CASHIER:</span>
                  <span>M. Umair (Founder)</span>
                </div>
                <div className="flex justify-between">
                  <span>PAY METHOD:</span>
                  <span className="font-bold">{receiptDetails.paymentMethod || 'Cash'}</span>
                </div>
                {receiptDetails.customer && (
                  <div className="flex flex-col border-t border-slate-100 pt-1 mt-1">
                    <div className="flex justify-between text-brand-royal font-bold">
                      <span>CUSTOMER:</span>
                      <span>{receiptDetails.customer.name}</span>
                    </div>
                    {receiptDetails.customer.phone && (
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>PHONE:</span>
                        <span>{receiptDetails.customer.phone}</span>
                      </div>
                    )}
                    {receiptDetails.customer.city && (
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>CITY:</span>
                        <span>{receiptDetails.customer.city}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Items Register */}
              <div className="py-3 text-xs font-mono text-slate-800 space-y-2 border-b border-dashed border-slate-300 max-h-[140px] overflow-y-auto">
                {receiptDetails.items.map((item) => (
                  <div key={item.product.id} className="flex justify-between gap-4">
                    <span className="truncate flex-1 text-left">
                      {item.product.name} (x{item.quantity})
                    </span>
                    <span className="shrink-0">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Cash accounting */}
              <div className="py-3 text-xs font-mono text-slate-800 space-y-1.5 border-b border-dashed border-slate-300">
                <div className="flex justify-between">
                  <span>SUBTOTAL:</span>
                  <span>${receiptDetails.subtotal.toLocaleString()}</span>
                </div>
                {receiptDetails.discountAmount && receiptDetails.discountAmount > 0 ? (
                  <div className="flex justify-between text-rose-600 font-bold">
                    <span>DISCOUNT ({receiptDetails.discountPercent}%):</span>
                    <span>-${receiptDetails.discountAmount.toLocaleString()}</span>
                  </div>
                ) : null}
                <div className="flex justify-between">
                  <span>GST SALES TAX (15%):</span>
                  <span>${receiptDetails.tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-slate-950 pt-1 border-t border-dotted">
                  <span>NET TOTAL:</span>
                  <span>${receiptDetails.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="py-3 text-xs font-mono text-slate-800 space-y-1">
                <div className="flex justify-between">
                  <span>CASH RECEIVED:</span>
                  <span>${(receiptDetails.cashPaid || receiptDetails.total).toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-emerald-600">
                  <span>CHANGE DUE:</span>
                  <span>${(receiptDetails.changeDue || 0).toLocaleString()}</span>
                </div>
              </div>

              <div className="text-center text-[10px] text-slate-400 font-mono border-t border-slate-200 pt-3 mt-1 space-y-1">
                <p className="font-bold text-slate-600 flex items-center justify-center gap-1">
                  <Sparkles className="w-3 h-3 text-brand-royal" /> Powered by NexusDev Systems
                </p>
                <p>Thank you for shopping with us!</p>
              </div>

              <button
                onClick={() => setShowReceiptModal(false)}
                className="w-full mt-5 py-2.5 bg-slate-950 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-all shadow-md text-center"
              >
                Close Ticket
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
