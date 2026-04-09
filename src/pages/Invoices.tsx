import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Plus, 
  Search, 
  Send, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  MoreHorizontal,
  Mic,
  X
} from 'lucide-react';
import { Card } from '../components/UI';
import { cn, formatCurrency, formatDate } from '../lib/utils';
import { VoiceInput } from '../components/VoiceInput';
import { parseInvoiceVoiceInput, ParsedInvoiceAction } from '../services/geminiService';

import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export function Invoices() {
  const { transactions, addInvoice } = useApp();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    supplier: 'Select Supplier',
    projectSite: 'Skyline Towers',
    dueDate: '',
    items: [] as LineItem[]
  });

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.items.length === 0) return;
    
    const total = formData.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
    addInvoice({
      amount: total,
      supplierName: formData.supplier,
      dueDate: formData.dueDate,
      projectSite: formData.projectSite
    });
    setIsCreateModalOpen(false);
    setFormData({ supplier: 'Select Supplier', projectSite: 'Skyline Towers', dueDate: '', items: [] });
  };

  const totalAmount = formData.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);

  const addItem = () => {
    const newItem: LineItem = {
      id: Math.random().toString(36).substr(2, 9),
      description: '',
      quantity: 1,
      unitPrice: 0
    };
    setFormData(prev => ({ ...prev, items: [...prev.items, newItem] }));
  };

  const removeItem = (id: string) => {
    setFormData(prev => ({ ...prev, items: prev.items.filter(item => item.id !== id) }));
  };

  const updateItem = (id: string, updates: Partial<LineItem>) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(item => item.id === id ? { ...item, ...updates } : item)
    }));
  };

  return (
    <div className="space-y-8">
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 max-h-[90vh] flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Create New Invoice</h3>
                <button 
                  onClick={() => setIsCreateModalOpen(false)}
                  className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <form onSubmit={handleCreateInvoice} className="p-6 space-y-6 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Supplier</label>
                    <select 
                      value={formData.supplier}
                      onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    >
                      <option>Select Supplier</option>
                      <option>Apex Steel Ltd</option>
                      <option>UltraTech Cement</option>
                      <option>Brick Masters</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Due Date</label>
                    <input 
                      required
                      type="date" 
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" 
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Line Items</label>
                    <button 
                      type="button"
                      onClick={addItem}
                      className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Add Item
                    </button>
                  </div>

                  <div className="space-y-3">
                    {formData.items.map((item) => (
                      <div key={item.id} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-4">
                        <div className="flex items-start gap-3">
                          <input 
                            required
                            type="text" 
                            placeholder="Description"
                            value={item.description}
                            onChange={(e) => updateItem(item.id, { description: e.target.value })}
                            className="flex-1 bg-transparent border-none p-0 text-sm font-bold text-slate-700 dark:text-slate-200 focus:ring-0 placeholder:text-slate-400"
                          />
                          <button 
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Quantity</p>
                            <input 
                              required
                              type="number" 
                              value={item.quantity}
                              onChange={(e) => updateItem(item.id, { quantity: parseFloat(e.target.value) || 0 })}
                              className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm font-bold"
                            />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Unit Price</p>
                            <input 
                              required
                              type="number" 
                              value={item.unitPrice}
                              onChange={(e) => updateItem(item.id, { unitPrice: parseFloat(e.target.value) || 0 })}
                              className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm font-bold"
                            />
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Total</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-200 py-2">
                              {formatCurrency(item.quantity * item.unitPrice)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {formData.items.length === 0 && (
                      <div className="text-center py-8 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
                        <p className="text-slate-400 text-sm italic">No items added. Click "Add Item" to begin.</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-lg font-bold text-slate-500 dark:text-slate-400">Total Amount</span>
                    <span className="text-2xl font-black text-slate-800 dark:text-slate-100">{formatCurrency(totalAmount)}</span>
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Generate & Save Invoice
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Invoice Generator</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage and generate professional invoices</p>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all"
        >
          <Plus className="w-5 h-5" />
          Create New Invoice
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2" title="Recent Invoices">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by invoice ID or supplier..."
                className="w-full pl-12 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-200 transition-all"
              />
            </div>
          </div>

          <div className="space-y-4">
            {transactions.map((invoice) => (
              <div 
                key={invoice.id}
                className="group p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center",
                    invoice.status === 'Paid' ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500" :
                    invoice.status === 'Pending' ? "bg-orange-50 dark:bg-orange-900/20 text-orange-500" :
                    "bg-red-50 dark:bg-red-900/20 text-red-500"
                  )}>
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">{invoice.id}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{invoice.recipient} • {invoice.category}</p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-right hidden sm:block">
                    <p className="font-bold text-slate-800 dark:text-slate-100">{formatCurrency(invoice.amount)}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{formatDate(invoice.date)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5",
                      invoice.status === 'Paid' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" :
                      invoice.status === 'Pending' ? "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" :
                      "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                    )}>
                      {invoice.status === 'Paid' ? <CheckCircle2 className="w-3 h-3" /> :
                       invoice.status === 'Pending' ? <Clock className="w-3 h-3" /> :
                       <AlertCircle className="w-3 h-3" />}
                      {invoice.status}
                    </span>
                    <button className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all">
                      <Download className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-all">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-8">
          <Card title="Quick Generate" subtitle="Auto-fill invoice details">
            <div className="mb-6">
              <VoiceInput 
                customParser={parseInvoiceVoiceInput}
                onParsed={(data: ParsedInvoiceAction) => {
                  const newItem: LineItem = {
                    id: Math.random().toString(36).substr(2, 9),
                    description: 'Voice Input Item',
                    quantity: 1,
                    unitPrice: data.amount
                  };
                  setFormData({
                    ...formData,
                    supplier: data.supplierName,
                    projectSite: data.projectSite || 'Skyline Towers',
                    dueDate: data.dueDate,
                    items: [...formData.items, newItem]
                  });
                }}
              />
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Supplier</label>
                  <select 
                    value={formData.supplier}
                    onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                    className="w-full mt-1.5 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                  >
                    <option>Select Supplier</option>
                    <option>Apex Steel Ltd</option>
                    <option>UltraTech Cement</option>
                    <option>Brick Masters</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Project Site</label>
                  <select 
                    value={formData.projectSite}
                    onChange={(e) => setFormData({ ...formData, projectSite: e.target.value })}
                    className="w-full mt-1.5 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                  >
                    <option>Skyline Towers</option>
                    <option>Green Valley Residency</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Due Date</label>
                  <input 
                    type="date" 
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full mt-1.5 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none" 
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Line Items</label>
                  <button 
                    onClick={addItem}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> Add Item
                  </button>
                </div>

                <div className="space-y-3">
                  {formData.items.map((item) => (
                    <div key={item.id} className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 space-y-3">
                      <div className="flex items-start gap-2">
                        <input 
                          type="text" 
                          placeholder="Description"
                          value={item.description}
                          onChange={(e) => updateItem(item.id, { description: e.target.value })}
                          className="flex-1 bg-transparent border-none p-0 text-sm font-medium text-slate-700 dark:text-slate-200 focus:ring-0 placeholder:text-slate-400"
                        />
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Qty</p>
                          <input 
                            type="number" 
                            value={item.quantity}
                            onChange={(e) => updateItem(item.id, { quantity: parseFloat(e.target.value) || 0 })}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs font-bold"
                          />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Price</p>
                          <input 
                            type="number" 
                            value={item.unitPrice}
                            onChange={(e) => updateItem(item.id, { unitPrice: parseFloat(e.target.value) || 0 })}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs font-bold"
                          />
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Total</p>
                          <p className="text-xs font-bold text-slate-700 dark:text-slate-200 py-1">
                            {formatCurrency(item.quantity * item.unitPrice)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {formData.items.length === 0 && (
                    <p className="text-center py-4 text-sm text-slate-400 italic">No items added yet</p>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Total Amount</span>
                  <span className="text-xl font-black text-slate-800 dark:text-slate-100">{formatCurrency(totalAmount)}</span>
                </div>
                <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  Generate & Send
                </button>
              </div>
            </div>
          </Card>

          <Card className="bg-blue-600 text-white border-none">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Download className="text-white w-5 h-5" />
              </div>
              <h4 className="font-bold">Monthly Summary</h4>
            </div>
            <p className="text-blue-100 text-sm mb-6">Download your complete financial report for March 2024.</p>
            <button className="w-full py-2.5 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all">
              Download PDF
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}
