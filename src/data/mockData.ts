import { Material, Project, Transaction, Supplier, Labor } from '../types';

export const MOCK_PROJECTS: Project[] = [
  { id: '1', name: 'Skyline Towers', location: 'Mumbai', budget: 50000000, spent: 32000000, progress: 65, status: 'Active' },
  { id: '2', name: 'Green Valley Residency', location: 'Pune', budget: 25000000, spent: 18000000, progress: 72, status: 'Active' },
  { id: '3', name: 'Oceanic Bridge', location: 'Kochi', budget: 120000000, spent: 45000000, progress: 38, status: 'Active' },
];

export const MOCK_MATERIALS: Material[] = [
  { id: '1', name: 'Cement (OPC)', quantity: 450, unit: 'Bags', usage: 85, minThreshold: 100, status: 'In Stock', lastUpdated: '2024-03-20' },
  { id: '2', name: 'Steel Rods (12mm)', quantity: 12, unit: 'Tons', usage: 45, minThreshold: 15, status: 'Low Stock', lastUpdated: '2024-03-19' },
  { id: '3', name: 'Bricks (Red)', quantity: 25000, unit: 'Units', usage: 60, minThreshold: 5000, status: 'In Stock', lastUpdated: '2024-03-20' },
  { id: '4', name: 'Sand (Coarse)', quantity: 5, unit: 'Trucks', usage: 30, minThreshold: 10, status: 'Low Stock', lastUpdated: '2024-03-18' },
  { id: '5', name: 'Aggregates (20mm)', quantity: 80, unit: 'm³', usage: 55, minThreshold: 20, status: 'In Stock', lastUpdated: '2024-03-20' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'Expense', category: 'Materials', amount: 150000, date: '2024-03-15', status: 'Paid', recipient: 'Apex Steel Ltd' },
  { id: '2', type: 'Expense', category: 'Labor', amount: 80000, date: '2024-03-16', status: 'Pending', recipient: 'City Labor Union' },
  { id: '3', type: 'Expense', category: 'Equipment', amount: 120000, date: '2024-03-17', status: 'Paid', recipient: 'Heavy Lift Rentals' },
  { id: '4', type: 'Expense', category: 'Logistics', amount: 45000, date: '2024-03-18', status: 'Paid', recipient: 'Swift Logistics' },
];

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: '1', name: 'Apex Steel Ltd', contact: '+91 98765 43210', email: 'sales@apexsteel.in', category: 'Steel', rating: 4.8, totalOrders: 45, pendingPayments: 0 },
  { id: '2', name: 'UltraTech Cement', contact: '+91 98765 43211', email: 'support@ultratech.in', category: 'Cement', rating: 4.5, totalOrders: 120, pendingPayments: 150000 },
  { id: '3', name: 'Brick Masters', contact: '+91 98765 43212', email: 'info@brickmasters.in', category: 'Bricks', rating: 4.2, totalOrders: 32, pendingPayments: 50000 },
  { id: '4', name: 'Swift Logistics', contact: '+91 98765 43213', email: 'dispatch@swiftlogistics.in', category: 'Logistics', rating: 4.7, totalOrders: 88, pendingPayments: 12000 },
  { id: '5', name: 'Heavy Lift Rentals', contact: '+91 98765 43214', email: 'rentals@heavylift.in', category: 'Equipment', rating: 4.6, totalOrders: 15, pendingPayments: 85000 },
  { id: '6', name: 'Global Glass & Aluminum', contact: '+91 98765 43215', email: 'sales@globalglass.in', category: 'Glass', rating: 4.4, totalOrders: 22, pendingPayments: 0 },
];

export const MOCK_LABOR: Labor[] = [
  { id: '1', name: 'John Doe', role: 'Foreman', site: 'Skyline Towers', status: 'Present', dailyWage: 1500 },
  { id: '2', name: 'Mike Smith', role: 'Mason', site: 'Skyline Towers', status: 'Present', dailyWage: 1000 },
  { id: '3', name: 'Sarah Wilson', role: 'Architect', site: 'Skyline Towers', status: 'Present', dailyWage: 3000 },
];
