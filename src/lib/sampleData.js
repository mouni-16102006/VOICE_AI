// Sample data for DukaanAI kirana shop demo

export const initialCustomers = [
  { id: 'cust-1', name: 'Ramesh', phone: '9840112345', pendingCredit: 450, createdAt: '2026-11-20T10:00:00.000Z' },
  { id: 'cust-2', name: 'Lakshmi', phone: '9840223456', pendingCredit: 180, createdAt: '2026-11-21T11:30:00.000Z' },
  { id: 'cust-3', name: 'Sharma ji', phone: '9840334567', pendingCredit: 620, createdAt: '2026-11-22T09:15:00.000Z' },
  { id: 'cust-4', name: 'Kavitha', phone: '9840445678', pendingCredit: 90, createdAt: '2026-11-23T16:45:00.000Z' },
  { id: 'cust-5', name: 'Murugan', phone: '9840556789', pendingCredit: 350, createdAt: '2026-11-24T14:20:00.000Z' }
];

export const initialProducts = [
  { id: 'prod-1', name: 'Arisi (Rice)', category: 'Grains', price: 60, costPrice: 48, stock: 45, minStock: 20, unit: 'kg', aliases: ['arisi', 'rice', 'chawal', 'biyyam', 'akki'] },
  { id: 'prod-2', name: 'Ennai (Cooking Oil)', category: 'Oils', price: 140, costPrice: 120, stock: 8, minStock: 15, unit: 'packet', aliases: ['ennai', 'oil', 'tel', 'thailam'] },
  { id: 'prod-3', name: 'Sakkarai (Sugar)', category: 'Grocery', price: 44, costPrice: 36, stock: 35, minStock: 15, unit: 'kg', aliases: ['sakkarai', 'sugar', 'cheeni', 'shakkar'] },
  { id: 'prod-4', name: 'Paruppu (Toor Dal)', category: 'Pulses', price: 160, costPrice: 135, stock: 6, minStock: 12, unit: 'kg', aliases: ['paruppu', 'dal', 'daal', 'toor'] },
  { id: 'prod-5', name: 'Paal (Milk)', category: 'Dairy', price: 30, costPrice: 25, stock: 24, minStock: 10, unit: 'packet', aliases: ['paal', 'milk', 'doodh', 'dudh'] },
  { id: 'prod-6', name: 'Godhumai (Atta)', category: 'Flour', price: 48, costPrice: 38, stock: 28, minStock: 10, unit: 'kg', aliases: ['godhumai', 'wheat', 'atta', 'gehu'] },
  { id: 'prod-7', name: 'Tea Powder', category: 'Beverage', price: 95, costPrice: 78, stock: 18, minStock: 8, unit: 'packet', aliases: ['tea', 'chai', 'theeneer'] },
  { id: 'prod-8', name: 'Uppu (Salt)', category: 'Grocery', price: 20, costPrice: 14, stock: 40, minStock: 15, unit: 'packet', aliases: ['uppu', 'salt', 'namak'] },
  { id: 'prod-9', name: 'Biscuits', category: 'Snacks', price: 10, costPrice: 8, stock: 50, minStock: 20, unit: 'packet', aliases: ['biscuit', 'biskut'] },
  { id: 'prod-10', name: 'Soap', category: 'Personal Care', price: 35, costPrice: 28, stock: 30, minStock: 10, unit: 'piece', aliases: ['soap', 'sabun'] }
];

export const initialSuppliers = [
  { id: 'sup-1', name: 'Murugan Wholesale', phone: '9841100001', category: 'Grains & Pulses', balance: 3500, createdAt: '2026-11-01T10:00:00.000Z' },
  { id: 'sup-2', name: 'Sri Krishna Oil Traders', phone: '9841100002', category: 'Edible Oils', balance: 2200, createdAt: '2026-11-01T10:00:00.000Z' },
  { id: 'sup-3', name: 'Annapoorna Agencies', phone: '9841100003', category: 'FMCG & Dairy', balance: 1400, createdAt: '2026-11-01T10:00:00.000Z' }
];

const now = new Date();
const todayISO = now.toISOString();
const yesterdayISO = new Date(now.getTime() - 24 * 3600 * 1000).toISOString();
const twoDaysAgoISO = new Date(now.getTime() - 48 * 3600 * 1000).toISOString();
const threeDaysAgoISO = new Date(now.getTime() - 72 * 3600 * 1000).toISOString();

export const initialSales = [
  {
    id: 'sale-101',
    timestamp: todayISO,
    customerId: 'cust-1',
    customerName: 'Ramesh',
    items: [
      { name: 'Arisi (Rice)', qty: 5, unit: 'kg', price: 60, total: 300 },
      { name: 'Ennai (Cooking Oil)', qty: 1, unit: 'packet', price: 140, total: 140 }
    ],
    total: 440,
    paid: 200,
    pending: 240,
    notes: 'Credit sale - Ramesh',
    status: 'completed'
  },
  {
    id: 'sale-102',
    timestamp: todayISO,
    customerId: 'cust-2',
    customerName: 'Lakshmi',
    items: [
      { name: 'Paal (Milk)', qty: 2, unit: 'packet', price: 30, total: 60 },
      { name: 'Tea Powder', qty: 1, unit: 'packet', price: 95, total: 95 }
    ],
    total: 155,
    paid: 155,
    pending: 0,
    notes: 'Cash sale',
    status: 'completed'
  },
  {
    id: 'sale-103',
    timestamp: yesterdayISO,
    customerId: 'cust-3',
    customerName: 'Sharma ji',
    items: [
      { name: 'Godhumai (Atta)', qty: 5, unit: 'kg', price: 48, total: 240 },
      { name: 'Sakkarai (Sugar)', qty: 2, unit: 'kg', price: 44, total: 88 }
    ],
    total: 328,
    paid: 100,
    pending: 228,
    notes: 'Partial payment',
    status: 'completed'
  },
  {
    id: 'sale-104',
    timestamp: twoDaysAgoISO,
    customerId: 'cust-5',
    customerName: 'Murugan',
    items: [
      { name: 'Paruppu (Toor Dal)', qty: 2, unit: 'kg', price: 160, total: 320 },
      { name: 'Uppu (Salt)', qty: 1, unit: 'packet', price: 20, total: 20 }
    ],
    total: 340,
    paid: 340,
    pending: 0,
    notes: 'Paid fully',
    status: 'completed'
  },
  {
    id: 'sale-105',
    timestamp: threeDaysAgoISO,
    customerId: 'cust-4',
    customerName: 'Kavitha',
    items: [
      { name: 'Arisi (Rice)', qty: 10, unit: 'kg', price: 60, total: 600 }
    ],
    total: 600,
    paid: 500,
    pending: 100,
    notes: 'Udhaar given',
    status: 'completed'
  }
];

export const initialExpenses = [
  { id: 'exp-1', timestamp: todayISO, category: 'Tea & Snacks', description: 'Morning tea for helper', amount: 40, status: 'completed' },
  { id: 'exp-2', timestamp: yesterdayISO, category: 'Electricity', description: 'Shop shoplight bulb', amount: 120, status: 'completed' },
  { id: 'exp-3', timestamp: twoDaysAgoISO, category: 'Transport', description: 'Auto charge for rice sacks', amount: 150, status: 'completed' }
];

export const initialPayments = [
  { id: 'pay-1', timestamp: todayISO, customerId: 'cust-1', customerName: 'Ramesh', amount: 200, notes: 'Morning cash payment', status: 'completed' },
  { id: 'pay-2', timestamp: yesterdayISO, customerId: 'cust-2', customerName: 'Lakshmi', amount: 200, notes: 'GPay payment', status: 'completed' }
];

export const initialPurchases = [
  {
    id: 'pur-1',
    timestamp: threeDaysAgoISO,
    supplierId: 'sup-1',
    supplierName: 'Murugan Wholesale',
    items: [{ name: 'Arisi (Rice)', qty: 50, unit: 'kg', costPrice: 48, total: 2400 }],
    total: 2400,
    paid: 2000,
    pending: 400,
    status: 'completed'
  }
];
