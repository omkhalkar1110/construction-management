export interface Material {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  usage: number;
  minThreshold: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  lastUpdated: string;
}

export interface Project {
  id: string;
  name: string;
  location: string;
  budget: number;
  spent: number;
  progress: number;
  status: 'Active' | 'Completed' | 'On Hold';
}

export interface Transaction {
  id: string;
  type: 'Income' | 'Expense';
  category: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Pending';
  recipient: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  category: string;
  rating: number;
  totalOrders: number;
  pendingPayments: number;
}

export interface Labor {
  id: string;
  name: string;
  role: string;
  site: string;
  status: 'Present' | 'Absent' | 'On Leave';
  dailyWage: number;
}
