import React from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Star, 
  Phone, 
  Mail, 
  HardHat, 
  MoreVertical,
  CheckCircle2,
  Clock,
  XCircle
} from 'lucide-react';
import { Card } from '../components/UI';
import { MOCK_SUPPLIERS, MOCK_LABOR } from '../data/mockData';
import { cn, formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export function Suppliers() {
  const [activeTab, setActiveTab] = React.useState<'suppliers' | 'labor'>('suppliers');
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [suppliers, setSuppliers] = React.useState(MOCK_SUPPLIERS);
  const [labor, setLabor] = React.useState(MOCK_LABOR);
  
  const [newSupplier, setNewSupplier] = React.useState({ name: '', contact: '', email: '', rating: 5 });
  const [newWorker, setNewWorker] = React.useState({ name: '', role: 'Mason', site: 'Skyline Towers', dailyWage: '' });

  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    const s = {
      id: (suppliers.length + 1).toString(),
      ...newSupplier,
      totalOrders: 0,
      pendingPayments: 0
    };
    setSuppliers(prev => [s, ...prev]);
    setIsModalOpen(false);
    setNewSupplier({ name: '', contact: '', email: '', rating: 5 });
  };

  const handleAddLabor = (e: React.FormEvent) => {
    e.preventDefault();
    const w = {
      id: (labor.length + 1).toString(),
      ...newWorker,
      dailyWage: parseFloat(newWorker.dailyWage) || 0,
      status: 'Present' as const
    };
    setLabor(prev => [w, ...prev]);
    setIsModalOpen(false);
    setNewWorker({ name: '', role: 'Mason', site: 'Skyline Towers', dailyWage: '' });
  };

  return (
    <div className="space-y-8">
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
            >
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                  {activeTab === 'suppliers' ? 'Add New Supplier' : 'Add New Worker'}
                </h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              {activeTab === 'suppliers' ? (
                <form onSubmit={handleAddSupplier} className="p-6 space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Supplier Name</label>
                    <input 
                      required
                      type="text" 
                      value={newSupplier.name}
                      onChange={(e) => setNewSupplier(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. Apex Steel Ltd"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Contact Number</label>
                    <input 
                      required
                      type="text" 
                      value={newSupplier.contact}
                      onChange={(e) => setNewSupplier(prev => ({ ...prev, contact: e.target.value }))}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                    <input 
                      required
                      type="email" 
                      value={newSupplier.email}
                      onChange={(e) => setNewSupplier(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="contact@supplier.com"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                  <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all">
                    Add Supplier
                  </button>
                </form>
              ) : (
                <form onSubmit={handleAddLabor} className="p-6 space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Worker Name</label>
                    <input 
                      required
                      type="text" 
                      value={newWorker.name}
                      onChange={(e) => setNewWorker(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Role</label>
                    <select 
                      value={newWorker.role}
                      onChange={(e) => setNewWorker(prev => ({ ...prev, role: e.target.value }))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    >
                      <option>Mason</option>
                      <option>Carpenter</option>
                      <option>Electrician</option>
                      <option>Plumber</option>
                      <option>Laborer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Daily Wage ($)</label>
                    <input 
                      required
                      type="number" 
                      value={newWorker.dailyWage}
                      onChange={(e) => setNewWorker(prev => ({ ...prev, dailyWage: e.target.value }))}
                      placeholder="0.00"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                  <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all">
                    Add Worker
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Suppliers & Labor</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your workforce and supply chain</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all"
        >
          <Plus className="w-5 h-5" />
          {activeTab === 'suppliers' ? 'Add Supplier' : 'Add Labor'}
        </button>
      </div>

      <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 w-fit rounded-2xl">
        <button 
          onClick={() => setActiveTab('suppliers')}
          className={cn(
            "px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
            activeTab === 'suppliers' 
              ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm" 
              : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          )}
        >
          Suppliers
        </button>
        <button 
          onClick={() => setActiveTab('labor')}
          className={cn(
            "px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
            activeTab === 'labor' 
              ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm" 
              : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          )}
        >
          Labor Force
        </button>
      </div>

      {activeTab === 'suppliers' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suppliers.map((supplier) => (
            <Card key={supplier.id} className="group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center">
                  <Users className="w-7 h-7 text-blue-500" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100">{supplier.name}</h4>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-xs font-bold">{supplier.rating}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-6 text-sm text-slate-500 dark:text-slate-400">
                <a 
                  href={`tel:${supplier.contact}`}
                  className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {supplier.contact}
                </a>
                <a 
                  href={`mailto:${supplier.email}`}
                  className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {supplier.email}
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total Orders</p>
                  <p className="text-lg font-bold text-slate-700 dark:text-slate-200">{supplier.totalOrders}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Pending</p>
                  <p className="text-lg font-bold text-red-500">{formatCurrency(supplier.pendingPayments)}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-sm border-b border-slate-100 dark:border-slate-800">
                  <th className="pb-4 font-medium">Worker Name</th>
                  <th className="pb-4 font-medium">Role</th>
                  <th className="pb-4 font-medium">Site</th>
                  <th className="pb-4 font-medium">Daily Wage</th>
                  <th className="pb-4 font-medium">Status</th>
                  <th className="pb-4 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {labor.map((worker) => (
                  <tr key={worker.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${worker.name}`} alt={worker.name} />
                        </div>
                        <span className="font-bold text-slate-700 dark:text-slate-200">{worker.name}</span>
                      </div>
                    </td>
                    <td className="py-5">
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                        <HardHat className="w-4 h-4" />
                        {worker.role}
                      </div>
                    </td>
                    <td className="py-5 text-slate-500 dark:text-slate-400">{worker.site}</td>
                    <td className="py-5 font-bold text-slate-700 dark:text-slate-200">{formatCurrency(worker.dailyWage)}</td>
                    <td className="py-5">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit",
                        worker.status === 'Present' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" :
                        worker.status === 'Absent' ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" :
                        "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
                      )}>
                        {worker.status === 'Present' ? <CheckCircle2 className="w-3 h-3" /> :
                         worker.status === 'Absent' ? <XCircle className="w-3 h-3" /> :
                         <Clock className="w-3 h-3" />}
                        {worker.status}
                      </span>
                    </td>
                    <td className="py-5 text-right">
                      <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
