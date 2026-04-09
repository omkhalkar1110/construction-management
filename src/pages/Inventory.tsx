import React, { useState, useMemo } from 'react';
import { Package, Plus, Search, Filter, AlertCircle, QrCode, MoreVertical, Download, ChevronDown, X, Mic } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Card } from '../components/UI';
import { MOCK_MATERIALS } from '../data/mockData';
import { cn, formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { VoiceInput } from '../components/VoiceInput';
import { ParsedInventoryAction, parseInventoryVoiceInput } from '../services/geminiService';

export function Inventory() {
  const { materials, setMaterials, updateInventory } = useApp();
  const [selectedMaterialId, setSelectedMaterialId] = useState(materials[0]?.id);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [showScanToast, setShowScanToast] = useState(false);
  const [statusFilter, setStatusFilter] = useState('All');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    unit: 'Bags',
    minThreshold: ''
  });

  const filteredMaterials = useMemo(() => {
    return materials.filter(m => {
      const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           m.status.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || m.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter, materials]);

  const selectedMaterial = useMemo(() => 
    materials.find(m => m.id === selectedMaterialId) || materials[0]
  , [selectedMaterialId, materials]);

  const historicalData = useMemo(() => {
    // Generate mock historical data based on current quantity
    const baseQty = selectedMaterial.quantity;
    const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
    return months.map((month, i) => ({
      name: month,
      stock: Math.max(0, baseQty + (Math.random() * 40 - 20) * (i + 1))
    }));
  }, [selectedMaterial]);

  const exportToCSV = () => {
    const headers = ['ID', 'Name', 'Quantity', 'Unit', 'Usage', 'Min Threshold', 'Status', 'Last Updated'];
    const rows = filteredMaterials.map(m => [
      m.id,
      m.name,
      m.quantity,
      m.unit,
      m.usage,
      m.minThreshold,
      m.status,
      m.lastUpdated
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `inventory_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleScan = () => {
    setShowScanToast(true);
    // Simulate finding a QR code after 1.5 seconds
    setTimeout(() => {
      const scannedItem = {
        id: `MAT-${Math.floor(Math.random() * 10000)}`,
        name: `Scanned Item ${Math.floor(Math.random() * 100)}`,
        quantity: Math.floor(Math.random() * 500) + 100,
        unit: 'Units',
        usage: Math.floor(Math.random() * 100),
        minThreshold: 100,
        status: 'In Stock' as const,
        lastUpdated: 'Just now'
      };
      setMaterials(prev => [scannedItem, ...prev]);
      setShowScanToast(false);
    }, 2000);
  };

  const handleDelete = (id: string) => {
    setMaterials(prev => prev.filter(m => m.id !== id));
    setDeleteConfirmId(null);
  };

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.quantity) return;

    const qty = parseInt(formData.quantity);
    const threshold = parseInt(formData.minThreshold) || 100;
    
    const newMaterial = {
      id: `MAT-${Math.floor(Math.random() * 10000)}`,
      name: formData.name,
      quantity: qty,
      unit: formData.unit,
      usage: 0,
      minThreshold: threshold,
      status: qty === 0 ? 'Out of Stock' : qty < threshold ? 'Low Stock' : 'In Stock' as const,
      lastUpdated: 'Just now'
    };

    setMaterials(prev => [newMaterial, ...prev]);
    setIsAddModalOpen(false);
    setFormData({ name: '', quantity: '', unit: 'Bags', minThreshold: '' });
  };

  const handleVoiceUpdate = (data: ParsedInventoryAction) => {
    updateInventory(data);
  };

  return (
    <div className="space-y-8 relative">
      {/* Scan Toast */}
      <AnimatePresence>
        {showScanToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-50 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700"
          >
            <QrCode className="w-5 h-5 text-blue-400" />
            <span className="font-medium">Camera initialized. Scanning for QR codes...</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Material Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Add New Material</h2>
                  <button 
                    onClick={() => setIsAddModalOpen(false)}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                  >
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>
                
                <form className="space-y-6" onSubmit={handleAddMaterial}>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Material Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. Cement (OPC)" 
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" 
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Initial Quantity</label>
                      <input 
                        type="number" 
                        required
                        value={formData.quantity}
                        onChange={e => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
                        placeholder="0" 
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Unit</label>
                      <select 
                        value={formData.unit}
                        onChange={e => setFormData(prev => ({ ...prev, unit: e.target.value }))}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                      >
                        <option>Bags</option>
                        <option>Tons</option>
                        <option>Units</option>
                        <option>Trucks</option>
                        <option>m³</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Min Threshold</label>
                    <input 
                      type="number" 
                      value={formData.minThreshold}
                      onChange={e => setFormData(prev => ({ ...prev, minThreshold: e.target.value }))}
                      placeholder="100" 
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" 
                    />
                  </div>

                  <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xl shadow-blue-600/20 transition-all mt-4">
                    Add to Inventory
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Inventory Management</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Track and manage construction materials</p>
        </div>
        <div className="flex gap-3">
          <VoiceInput onParsed={handleVoiceUpdate} />
          <button 
            onClick={handleScan}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            <QrCode className="w-4 h-4" />
            Scan QR
          </button>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium shadow-lg shadow-blue-600/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            Add Material
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="flex flex-col justify-between border-l-4 border-l-blue-500">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Items</p>
          <h3 className="text-2xl font-bold mt-2">{materials.length}</h3>
          <p className="text-xs text-emerald-500 mt-2 font-medium">+5% from last week</p>
        </Card>
        <Card className="flex flex-col justify-between border-l-4 border-l-orange-500">
          <p className="text-sm text-slate-500 dark:text-slate-400">Low Stock Items</p>
          <h3 className="text-2xl font-bold mt-2 text-orange-500">
            {materials.filter(m => m.status === 'Low Stock').length}
          </h3>
          <p className="text-xs text-slate-400 mt-2 font-medium">Requires attention</p>
        </Card>
        <Card className="flex flex-col justify-between border-l-4 border-l-red-500">
          <p className="text-sm text-slate-500 dark:text-slate-400">Out of Stock</p>
          <h3 className="text-2xl font-bold mt-2 text-red-500">
            {materials.filter(m => m.status === 'Out of Stock').length}
          </h3>
          <p className="text-xs text-slate-400 mt-2 font-medium">Critical status</p>
        </Card>
        <Card className="flex flex-col justify-between border-l-4 border-l-emerald-500">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Inventory Value</p>
          <h3 className="text-2xl font-bold mt-2">{formatCurrency(2450000)}</h3>
          <p className="text-xs text-slate-400 mt-2 font-medium">Estimated stock value</p>
        </Card>
      </div>

      <Card title="Historical Stock Levels" subtitle="Track inventory trends over time">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <select 
              value={selectedMaterialId}
              onChange={(e) => setSelectedMaterialId(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none cursor-pointer"
            >
              {materials.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold">
            <Package className="w-3 h-3" />
            {selectedMaterial.unit}
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={historicalData}>
              <defs>
                <linearGradient id="colorStock" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="stock" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorStock)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search materials or status..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-200 transition-all"
            />
          </div>
          <div className="flex gap-3">
            <button 
              onClick={exportToCSV}
              className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <div className="relative">
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none flex items-center gap-2 pl-10 pr-10 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all outline-none cursor-pointer"
              >
                <option value="All">All Status</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-sm border-b border-slate-100 dark:border-slate-800">
                <th className="pb-4 font-medium">Material Name</th>
                <th className="pb-4 font-medium">Current Stock</th>
                <th className="pb-4 font-medium">Usage (Weekly)</th>
                <th className="pb-4 font-medium">Status</th>
                <th className="pb-4 font-medium">Last Updated</th>
                <th className="pb-4 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredMaterials.length > 0 ? (
                filteredMaterials.map((material) => (
                  <tr key={material.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                          <Package className="w-5 h-5 text-blue-500" />
                        </div>
                        <span className="font-bold text-slate-700 dark:text-slate-200">{material.name}</span>
                      </div>
                    </td>
                    <td className="py-5">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-700 dark:text-slate-200">{material.quantity} {material.unit}</span>
                        <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-2 overflow-hidden">
                          <div 
                            className={cn(
                              "h-full rounded-full transition-all duration-500",
                              material.status === 'In Stock' ? "bg-emerald-500" : 
                              material.status === 'Low Stock' ? "bg-orange-500" : "bg-red-500"
                            )}
                            style={{ width: `${Math.min((material.quantity / (material.minThreshold * 3)) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 text-slate-600 dark:text-slate-400 font-medium">{material.usage}%</td>
                    <td className="py-5">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit",
                        material.status === 'In Stock' 
                          ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" 
                          : material.status === 'Low Stock'
                          ? "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
                          : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                      )}>
                        {(material.status === 'Low Stock' || material.status === 'Out of Stock') && <AlertCircle className="w-3 h-3" />}
                        {material.status}
                      </span>
                    </td>
                    <td className="py-5 text-slate-500 dark:text-slate-400">{material.lastUpdated}</td>
                    <td className="py-5 text-right">
                      <button 
                        onClick={() => setDeleteConfirmId(material.id)}
                        className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                        title="Delete material"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500 dark:text-slate-400">
                    No materials found matching "{searchQuery}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirmId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteConfirmId(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-8 border border-slate-200 dark:border-slate-800"
            >
              <div className="w-16 h-16 bg-red-50 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-center text-slate-800 dark:text-slate-100 mb-2">Delete Material?</h3>
              <p className="text-slate-500 dark:text-slate-400 text-center mb-8">
                Are you sure you want to remove this item from inventory? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setDeleteConfirmId(null)}
                  className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => handleDelete(deleteConfirmId)}
                  className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl shadow-lg shadow-red-500/20 transition-all"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
