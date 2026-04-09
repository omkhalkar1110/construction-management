import React, { createContext, useContext, useState, ReactNode } from 'react';
import { MOCK_MATERIALS, MOCK_TRANSACTIONS } from '../data/mockData';
import { Material, Transaction } from '../types';

interface AppContextType {
  materials: Material[];
  setMaterials: React.Dispatch<React.SetStateAction<Material[]>>;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  updateInventory: (data: any) => void;
  addInvoice: (data: any) => void;
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [materials, setMaterials] = useState<Material[]>(MOCK_MATERIALS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const updateInventory = (data: any) => {
    setMaterials(prev => {
      const existingIndex = prev.findIndex(m => m.name.toLowerCase() === data.materialName.toLowerCase());
      
      if (existingIndex > -1) {
        const updated = [...prev];
        const item = updated[existingIndex];
        let newQty = item.quantity;
        
        if (data.action === 'received') newQty += data.quantity;
        else if (data.action === 'removed') newQty = Math.max(0, newQty - data.quantity);
        else newQty = data.quantity;

        updated[existingIndex] = {
          ...item,
          quantity: newQty,
          status: newQty === 0 ? 'Out of Stock' : newQty < item.minThreshold ? 'Low Stock' : 'In Stock',
          lastUpdated: 'Just now (Voice)'
        };
        return updated;
      } else {
        const newMaterial: Material = {
          id: `MAT-${Math.floor(Math.random() * 10000)}`,
          name: data.materialName,
          quantity: data.quantity,
          unit: data.unit || 'Units',
          usage: 0,
          minThreshold: 100,
          status: data.quantity === 0 ? 'Out of Stock' : data.quantity < 100 ? 'Low Stock' : 'In Stock',
          lastUpdated: 'Just now (Voice)'
        };
        return [newMaterial, ...prev];
      }
    });
  };

  const addInvoice = (data: any) => {
    const newTransaction: Transaction = {
      id: `INV-${Math.floor(Math.random() * 10000)}`,
      type: 'Expense',
      category: 'Materials',
      amount: data.amount,
      date: data.dueDate || new Date().toISOString().split('T')[0],
      status: 'Pending',
      recipient: data.supplierName
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  return (
    <AppContext.Provider value={{ 
      materials, 
      setMaterials, 
      transactions, 
      setTransactions,
      updateInventory,
      addInvoice,
      sidebarOpen,
      setSidebarOpen
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
