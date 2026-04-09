import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, Cell, PieChart, Pie
} from 'recharts';
import { 
  Wallet, 
  TrendingUp, 
  Package, 
  Clock, 
  AlertTriangle, 
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Building2,
  User,
  X,
  Plus,
  IndianRupee
} from 'lucide-react';
import { StatCard, Card } from '../components/UI';
import { formatCurrency, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const budgetData = [
  { name: 'Jan', budget: 4000000, actual: 3800000 },
  { name: 'Feb', budget: 4500000, actual: 4200000 },
  { name: 'Mar', budget: 5000000, actual: 5500000 },
  { name: 'Apr', budget: 4800000, actual: 4600000 },
  { name: 'May', budget: 5200000, actual: 5100000 },
  { name: 'Jun', budget: 6000000, actual: 5800000 },
];

const inventoryData = [
  { name: 'Cement', value: 450, color: '#3b82f6' },
  { name: 'Steel', value: 120, color: '#8b5cf6' },
  { name: 'Bricks', value: 800, color: '#f59e0b' },
  { name: 'Sand', value: 300, color: '#10b981' },
];

const INITIAL_PROJECTS = [
  { id: 1, name: 'Skyline Towers (Phase 1)', progress: 65, manager: 'Alex Rivera', status: 'On Track', budget: 25000000, spent: 16250000 },
  { id: 2, name: 'Horizon Heights', progress: 42, manager: 'Sarah Chen', status: 'Delayed', budget: 18000000, spent: 8500000 },
  { id: 3, name: 'Coastal Bridge', progress: 88, manager: 'Marcus Thorne', status: 'On Track', budget: 42000000, spent: 36000000 },
  { id: 4, name: 'Urban Plaza', progress: 15, manager: 'Elena Vance', status: 'On Track', budget: 12000000, spent: 1800000 },
];

export function Dashboard() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    manager: '',
    status: 'On Track' as const,
    progress: 0,
    budget: '',
    spent: ''
  });

  const updateProgress = (id: number, newProgress: number) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, progress: newProgress } : p));
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.name || !newProject.manager) return;

    const project = {
      id: projects.length + 1,
      ...newProject,
      budget: parseFloat(newProject.budget) || 0,
      spent: parseFloat(newProject.spent) || 0
    };

    setProjects(prev => [...prev, project]);
    setIsModalOpen(false);
    setNewProject({ name: '', manager: '', status: 'On Track', progress: 0, budget: '', spent: '' });
  };

  const handleExport = () => {
    const data = projects.map(p => ({
      Name: p.name,
      Manager: p.manager,
      Progress: `${p.progress}%`,
      Status: p.status,
      Budget: p.budget,
      Spent: p.spent
    }));
    const csv = [
      ['Name', 'Manager', 'Progress', 'Status', 'Budget', 'Spent'],
      ...data.map(d => Object.values(d))
    ].map(e => e.join(",")).join("\n");
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'projects_report.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Project Overview</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Real-time insights for Skyline Towers</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleExport}
            className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
          >
            Export Report
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add New Project
          </button>
        </div>
      </div>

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
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Add New Project</h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <form onSubmit={handleAddProject} className="p-6 space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Project Name</label>
                  <input 
                    required
                    type="text" 
                    value={newProject.name}
                    onChange={(e) => setNewProject(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Skyline Towers Phase 2"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Project Manager</label>
                  <input 
                    required
                    type="text" 
                    value={newProject.manager}
                    onChange={(e) => setNewProject(prev => ({ ...prev, manager: e.target.value }))}
                    placeholder="Enter manager name"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Initial Progress (%)</label>
                    <input 
                      type="number" 
                      min="0"
                      max="100"
                      value={newProject.progress}
                      onChange={(e) => setNewProject(prev => ({ ...prev, progress: parseInt(e.target.value) || 0 }))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Status</label>
                    <select 
                      value={newProject.status}
                      onChange={(e) => setNewProject(prev => ({ ...prev, status: e.target.value as any }))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    >
                      <option value="On Track">On Track</option>
                      <option value="Delayed">Delayed</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Budget (₹)</label>
                    <input 
                      required
                      type="number" 
                      value={newProject.budget}
                      onChange={(e) => setNewProject(prev => ({ ...prev, budget: e.target.value }))}
                      placeholder="Total budget"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Current Spent (₹)</label>
                    <input 
                      required
                      type="number" 
                      value={newProject.spent}
                      onChange={(e) => setNewProject(prev => ({ ...prev, spent: e.target.value }))}
                      placeholder="Amount spent"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Create Project
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Budget" 
          value={formatCurrency(50000000)} 
          icon={IndianRupee} 
          color="blue"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard 
          title="Current Spending" 
          value={formatCurrency(32000000)} 
          icon={TrendingUp} 
          color="purple"
          trend={{ value: 8, isPositive: false }}
        />
        <StatCard 
          title="Inventory Status" 
          value="85%" 
          icon={Package} 
          color="orange"
        />
        <StatCard 
          title="Pending Payments" 
          value={formatCurrency(450000)} 
          icon={Clock} 
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2" title="Budget vs Actual Spending" subtitle="Monthly financial comparison">
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={budgetData}>
                <defs>
                  <linearGradient id="colorBudget" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="budget" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorBudget)" />
                <Area type="monotone" dataKey="actual" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Material Distribution" subtitle="Current stock levels">
          <div className="h-[350px] w-full flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="250">
              <PieChart>
                <Pie
                  data={inventoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {inventoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-full space-y-3 mt-4">
              {inventoryData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-slate-600 dark:text-slate-400">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{item.value} units</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card title="Active Projects Progress" subtitle="Monitor and update project completion status">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 transition-all hover:shadow-lg hover:shadow-slate-200/20 dark:hover:shadow-none">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">{project.name}</h4>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-1">
                      <User className="w-3 h-3" />
                      {project.manager}
                    </div>
                  </div>
                </div>
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold",
                  project.status === 'On Track' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
                )}>
                  {project.status}
                </span>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">Completion</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">{project.progress}%</span>
                  </div>
                  
                  <div className="relative h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="absolute top-0 left-0 h-full bg-blue-500 transition-all duration-500 ease-out"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={project.progress}
                      onChange={(e) => updateProgress(project.id, parseInt(e.target.value))}
                      className="flex-1 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Budget Utilization</span>
                    <span className={cn(
                      "text-xs font-bold",
                      (project.spent / project.budget) > 0.9 ? "text-red-500" : "text-slate-600 dark:text-slate-300"
                    )}>
                      {Math.round((project.spent / project.budget) * 100)}%
                    </span>
                  </div>
                  
                  <div className="relative h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-3">
                    <div 
                      className={cn(
                        "absolute top-0 left-0 h-full transition-all duration-500 ease-out",
                        (project.spent / project.budget) > 0.9 ? "bg-red-500" : 
                        (project.spent / project.budget) > 0.7 ? "bg-orange-500" : "bg-emerald-500"
                      )}
                      style={{ width: `${Math.min(100, (project.spent / project.budget) * 100)}%` }}
                    />
                  </div>

                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Spent</p>
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{formatCurrency(project.spent)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Budget</p>
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{formatCurrency(project.budget)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card title="Smart Alerts" subtitle="AI-powered notifications" className="bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none">
          <div className="space-y-4">
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex gap-4">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="text-white w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-red-400">Low Inventory Alert</p>
                <p className="text-sm text-slate-300">Steel Rods (12mm) are below threshold. Reorder suggested.</p>
              </div>
            </div>
            <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl flex gap-4">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="text-white w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-orange-400">Cost Overrun Warning</p>
                <p className="text-sm text-slate-300">Cement usage is 15% higher than predicted for Phase 2.</p>
              </div>
            </div>
            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl flex gap-4">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="text-white w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-blue-400">Pending Invoices</p>
                <p className="text-sm text-slate-300">3 invoices from Apex Steel are due in 48 hours.</p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Recent Transactions" subtitle="Latest financial activities" className="lg:col-span-2">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-sm border-b border-slate-100 dark:border-slate-800">
                  <th className="pb-4 font-medium">Recipient</th>
                  <th className="pb-4 font-medium">Category</th>
                  <th className="pb-4 font-medium">Date</th>
                  <th className="pb-4 font-medium">Amount</th>
                  <th className="pb-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {[
                  { name: 'Apex Steel Ltd', cat: 'Materials', date: 'Mar 20, 2024', amount: '₹1,50,000', status: 'Paid', icon: ArrowUpRight, color: 'emerald' },
                  { name: 'City Labor Union', cat: 'Labor', date: 'Mar 19, 2024', amount: '₹80,000', status: 'Pending', icon: Clock, color: 'orange' },
                  { name: 'Swift Logistics', cat: 'Transport', date: 'Mar 18, 2024', amount: '₹45,000', status: 'Paid', icon: ArrowUpRight, color: 'emerald' },
                  { name: 'Heavy Lift Rentals', cat: 'Equipment', date: 'Mar 17, 2024', amount: '₹1,20,000', status: 'Paid', icon: ArrowUpRight, color: 'emerald' },
                ].map((tx, i) => (
                  <tr key={i} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-4 font-bold text-slate-700 dark:text-slate-200">{tx.name}</td>
                    <td className="py-4 text-slate-500 dark:text-slate-400">{tx.cat}</td>
                    <td className="py-4 text-slate-500 dark:text-slate-400">{tx.date}</td>
                    <td className="py-4 font-bold text-slate-700 dark:text-slate-200">{tx.amount}</td>
                    <td className="py-4">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-bold",
                        tx.status === 'Paid' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
                      )}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
