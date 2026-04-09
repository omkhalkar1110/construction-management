import { Material, Project, Transaction, Supplier, Labor } from '../types';

export const MOCK_PROJECTS: Project[] = [
  { id: '1', name: 'Skyline Towers', location: 'Downtown', budget: 5000000, spent: 3200000, progress: 65, status: 'Active' },
  { id: '2', name: 'Green Valley Residency', location: 'Suburbs', budget: 2500000, spent: 1800000, progress: 72, status: 'Active' },
  { id: '3', name: 'Oceanic Bridge', location: 'Coastal Road', budget: 12000000, spent: 4500000, progress: 38, status: 'Active' },
];

export const MOCK_MATERIALS: Material[] = [
  { id: '1', name: 'Cement (OPC)', quantity: 450, unit: 'Bags', usage: 85, minThreshold: 100, status: 'In Stock', lastUpdated: '2024-03-20' },
  { id: '2', name: 'Steel Rods (12mm)', quantity: 12, unit: 'Tons', usage: 45, minThreshold: 15, status: 'Low Stock', lastUpdated: '2024-03-19' },
  { id: '3', name: 'Bricks (Red)', quantity: 25000, unit: 'Units', usage: 60, minThreshold: 5000, status: 'In Stock', lastUpdated: '2024-03-20' },
  { id: '4', name: 'Sand (Coarse)', quantity: 5, unit: 'Trucks', usage: 30, minThreshold: 10, status: 'Low Stock', lastUpdated: '2024-03-18' },
  { id: '5', name: 'Aggregates (20mm)', quantity: 80, unit: 'm³', usage: 55, minThreshold: 20, status: 'In Stock', lastUpdated: '2024-03-20' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'Expense', category: 'Materials', amount: 15000, date: '2024-03-15', status: 'Paid', recipient: 'Apex Steel Ltd' },
  { id: '2', type: 'Expense', category: 'Labor', amount: 8000, date: '2024-03-16', status: 'Pending', recipient: 'City Labor Union' },
  { id: '3', type: 'Expense', category: 'Equipment', amount: 12000, date: '2024-03-17', status: 'Paid', recipient: 'Heavy Lift Rentals' },
  { id: '4', type: 'Expense', category: 'Logistics', amount: 4500, date: '2024-03-18', status: 'Paid', recipient: 'Swift Logistics' },
];

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: '1', name: 'Apex Steel Ltd', contact: '+1 234 567 890', email: 'sales@apexsteel.com', category: 'Steel', rating: 4.8, totalOrders: 45, pendingPayments: 0 },
  { id: '2', name: 'UltraTech Cement', contact: '+1 345 678 901', email: 'support@ultratech.com', category: 'Cement', rating: 4.5, totalOrders: 120, pendingPayments: 15000 },
  { id: '3', name: 'Brick Masters', contact: '+1 456 789 012', email: 'info@brickmasters.net', category: 'Bricks', rating: 4.2, totalOrders: 32, pendingPayments: 5000 },
  { id: '4', name: 'Swift Logistics', contact: '+1 567 890 123', email: 'dispatch@swiftlogistics.com', category: 'Logistics', rating: 4.7, totalOrders: 88, pendingPayments: 1200 },
  { id: '5', name: 'Heavy Lift Rentals', contact: '+1 678 901 234', email: 'rentals@heavylift.com', category: 'Equipment', rating: 4.6, totalOrders: 15, pendingPayments: 8500 },
  { id: '6', name: 'Global Glass & Aluminum', contact: '+1 789 012 345', email: 'sales@globalglass.net', category: 'Glass', rating: 4.4, totalOrders: 22, pendingPayments: 0 },
];

export const MOCK_LABOR: Labor[] = [
  { id: '1', name: 'John Doe', role: 'Foreman', site: 'Skyline Towers', status: 'Present', dailyWage: 150 },
  { id: '2', name: 'Mike Smith', role: 'Mason', site: 'Skyline Towers', status: 'Present', dailyWage: 100 },
  { id: '3', name: 'Sarah Wilson', role: 'Architect', site: 'Skyline Towers', status: 'Present', dailyWage: 300 },
];
