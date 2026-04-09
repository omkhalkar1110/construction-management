import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  IndianRupee, 
  PieChart as PieChartIcon,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Download,
  Search,
  Plus as PlusIcon
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Card, StatCard } from '../components/UI';
import { formatCurrency, cn } from '../lib/utils';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, Wallet, Package, Clock } from 'lucide-react';

const expenseData = [
  { name: 'Labor', value: 45000, color: '#3b82f6' },
  { name: 'Materials', value: 85000, color: '#8b5cf6' },
  { name: 'Equipment', value: 32000, color: '#f59e0b' },
  { name: 'Logistics', value: 18000, color: '#10b981' },
  { name: 'Permits', value: 12000, color: '#ec4899' },
];

const cashFlowData = [
  { month: 'Jan', income: 120000, expense: 80000 },
  { month: 'Feb', income: 150000, expense: 95000 },
  { month: 'Mar', income: 180000, expense: 140000 },
  { month: 'Apr', income: 160000, expense: 110000 },
  { month: 'May', income: 210000, expense: 130000 },
  { month: 'Jun', income: 250000, expense: 160000 },
];

export function Finance() {
  const { transactions, setTransactions } = useApp();
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [newTx, setNewTx] = React.useState({
    recipient: '',
    category: 'Materials',
    amount: '',
    status: 'Pending' as const
  });

  const handleAddTx = (e: React.FormEvent) => {
    e.preventDefault();
    const tx = {
      id: (transactions.length + 1).toString(),
      recipient: newTx.recipient,
      category: newTx.category,
      amount: parseFloat(newTx.amount) || 0,
      date: new Date().toISOString().split('T')[0],
      status: newTx.status
    };
    setTransactions(prev => [tx, ...prev]);
    setIsModalOpen(false);
    setNewTx({ recipient: '', category: 'Materials', amount: '', status: 'Pending' });
  };

  const handleExport = () => {
    const csv = [
      ['ID', 'Recipient', 'Category', 'Date', 'Amount', 'Status'],
      ...transactions.map(tx => [tx.id, tx.recipient, tx.category, tx.date, tx.amount, tx.status])
    ].map(e => e.join(",")).join("\n");
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'transactions_report.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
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
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Add Transaction</h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <form onSubmit={handleAddTx} className="p-6 space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Recipient</label>
                  <input 
                    required
                    type="text" 
                    value={newTx.recipient}
                    onChange={(e) => setNewTx(prev => ({ ...prev, recipient: e.target.value }))}
                    placeholder="e.g. Apex Steel Ltd"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Category</label>
                  <select 
                    value={newTx.category}
                    onChange={(e) => setNewTx(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  >
                    <option>Materials</option>
                    <option>Labor</option>
                    <option>Equipment</option>
                    <option>Logistics</option>
                    <option>Permits</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Amount (₹)</label>
                    <input 
                      required
                      type="number" 
                      value={newTx.amount}
                      onChange={(e) => setNewTx(prev => ({ ...prev, amount: e.target.value }))}
                      placeholder="0.00"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Status</label>
                    <select 
                      value={newTx.status}
                      onChange={(e) => setNewTx(prev => ({ ...prev, status: e.target.value as any }))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    >
                      <option value="Paid">Paid</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                  >
                    <PlusIcon className="w-5 h-5" />
                    Add Transaction
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Financial Management</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Track budget, expenses, and cash flow</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
          >
            <Download className="w-4 h-4" />
            Download Report
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium shadow-lg shadow-blue-600/20 transition-all"
          >
            <PlusIcon className="w-4 h-4" />
            Add Transaction
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value={formatCurrency(1250000)} 
          icon={IndianRupee} 
          color="blue"
          trend={{ value: 15, isPositive: true }}
        />
        <StatCard 
          title="Total Expenses" 
          value={formatCurrency(840000)} 
          icon={TrendingDown} 
          color="orange"
          trend={{ value: 5, isPositive: false }}
        />
        <StatCard 
          title="Net Profit" 
          value={formatCurrency(410000)} 
          icon={TrendingUp} 
          color="green"
          trend={{ value: 22, isPositive: true }}
        />
        <StatCard 
          title="Profit Margin" 
          value="32.8%" 
          icon={PieChartIcon} 
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2" title="Cash Flow Analysis" subtitle="Monthly income vs expenses">
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashFlowData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                />
                <Bar dataKey="income" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="expense" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Expense Breakdown" subtitle="Spending by category">
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChartIcon className="hidden" /> 
              {/* Recharts PieChart component used here */}
              <BarChart data={expenseData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} width={80} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {expenseData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400">{item.name}</span>
                  <span className="font-bold text-slate-700 dark:text-slate-200">{formatCurrency(item.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card title="Recent Transactions">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search transactions..."
              className="w-full pl-12 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-200 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-sm border-b border-slate-100 dark:border-slate-800">
                <th className="pb-4 font-medium">Transaction ID</th>
                <th className="pb-4 font-medium">Recipient</th>
                <th className="pb-4 font-medium">Category</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Amount</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {transactions.map((tx) => (
                <tr key={tx.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-5 font-mono text-xs text-slate-500">TXN-{tx.id.padStart(6, '0')}</td>
                  <td className="py-5 font-bold text-slate-700 dark:text-slate-200">{tx.recipient}</td>
                  <td className="py-5 text-slate-500 dark:text-slate-400">{tx.category}</td>
                  <td className="py-5 text-slate-500 dark:text-slate-400">{tx.date}</td>
                  <td className="py-5 font-bold text-slate-700 dark:text-slate-200">{formatCurrency(tx.amount)}</td>
                  <td className="py-5">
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
  );
}

function Plus(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}
