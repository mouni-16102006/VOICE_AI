// Safe localStorage database with in-memory fallback and duplicate prevention
import {
  initialCustomers,
  initialProducts,
  initialSuppliers,
  initialSales,
  initialExpenses,
  initialPayments,
  initialPurchases
} from './sampleData.js';

// In-memory fallback store
const memoryStore = {};
let isStorageAvailable = true;
let storageErrorMessage = null;

// Test if localStorage is functional
function checkStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      isStorageAvailable = false;
      return false;
    }
    const testKey = '__dukaan_storage_test__';
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    isStorageAvailable = true;
    return true;
  } catch (err) {
    console.warn('LocalStorage unavailable, falling back to in-memory store:', err);
    isStorageAvailable = false;
    storageErrorMessage = 'Storage is running in memory mode. Data will reset on browser close.';
    return false;
  }
}

// Universal ID generator with fallback
export function generateId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    try {
      return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
    } catch (e) {
      // Fallback if randomUUID fails in older environments
    }
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 7)}`;
}

// Low-level safe storage getItem
export function safeGet(key, defaultValue = null) {
  try {
    if (isStorageAvailable && typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        return JSON.parse(raw);
      }
    }
    return memoryStore[key] !== undefined ? memoryStore[key] : defaultValue;
  } catch (e) {
    console.error(`Error reading ${key} from storage:`, e);
    return memoryStore[key] !== undefined ? memoryStore[key] : defaultValue;
  }
}

// Low-level safe storage setItem
export function safeSet(key, value) {
  try {
    memoryStore[key] = value;
    if (isStorageAvailable && typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
    return true;
  } catch (e) {
    console.warn(`Error writing ${key} to localStorage, kept in memory:`, e);
    storageErrorMessage = 'Storage quota reached or blocked. Kept in memory safely.';
    return false;
  }
}

// Storage keys
const KEYS = {
  PRODUCTS: 'dukaan_products',
  CUSTOMERS: 'dukaan_customers',
  SUPPLIERS: 'dukaan_suppliers',
  SALES: 'dukaan_sales',
  PURCHASES: 'dukaan_purchases',
  EXPENSES: 'dukaan_expenses',
  PAYMENTS: 'dukaan_payments',
  SETTINGS: 'dukaan_settings',
  LAST_SUBMISSION: 'dukaan_last_submission'
};

// Initialize database with sample data if first run
export function initDb() {
  checkStorage();

  if (!safeGet(KEYS.CUSTOMERS)) {
    safeSet(KEYS.CUSTOMERS, initialCustomers);
  }
  if (!safeGet(KEYS.PRODUCTS)) {
    safeSet(KEYS.PRODUCTS, initialProducts);
  }
  if (!safeGet(KEYS.SUPPLIERS)) {
    safeSet(KEYS.SUPPLIERS, initialSuppliers);
  }
  if (!safeGet(KEYS.SALES)) {
    safeSet(KEYS.SALES, initialSales);
  }
  if (!safeGet(KEYS.EXPENSES)) {
    safeSet(KEYS.EXPENSES, initialExpenses);
  }
  if (!safeGet(KEYS.PAYMENTS)) {
    safeSet(KEYS.PAYMENTS, initialPayments);
  }
  if (!safeGet(KEYS.PURCHASES)) {
    safeSet(KEYS.PURCHASES, initialPurchases);
  }
  if (!safeGet(KEYS.SETTINGS)) {
    safeSet(KEYS.SETTINGS, {
      language: 'auto',
      lastLocale: 'en-IN',
      theme: 'cherry',
      themeVersion: 2,
      hasPickedLanguage: false,
      shopName: 'Sri Balaji Kirana & Provision'
    });
  }

  return {
    isStorageAvailable,
    storageErrorMessage
  };
}

// Reset to clean demo data
export function resetDemoData() {
  safeSet(KEYS.CUSTOMERS, initialCustomers);
  safeSet(KEYS.PRODUCTS, initialProducts);
  safeSet(KEYS.SUPPLIERS, initialSuppliers);
  safeSet(KEYS.SALES, initialSales);
  safeSet(KEYS.EXPENSES, initialExpenses);
  safeSet(KEYS.PAYMENTS, initialPayments);
  safeSet(KEYS.PURCHASES, initialPurchases);
  const prevSettings = getSettings();
  safeSet(KEYS.SETTINGS, {
    language: prevSettings.language || 'auto',
    lastLocale: prevSettings.lastLocale || 'en-IN',
    theme: prevSettings.theme || 'cherry',
    themeVersion: 2,
    hasPickedLanguage: true,
    shopName: 'Sri Balaji Kirana & Provision'
  });
}

// Duplicate prevention: rejects identical transaction submitted within 10 seconds
let lastActionCache = {
  hash: null,
  timestamp: 0
};

export function isDuplicateSubmission(type, payload, windowSeconds = 10) {
  const now = Date.now();
  const normalized = JSON.stringify({
    type,
    customer: (payload.customerName || payload.customer || '').toLowerCase().trim(),
    total: payload.total || 0,
    paid: payload.paid || 0,
    items: (payload.items || []).map(i => `${i.name || ''}-${i.qty || 0}-${i.unit || ''}`).sort().join(';')
  });

  if (lastActionCache.hash === normalized && (now - lastActionCache.timestamp) < (windowSeconds * 1000)) {
    return true;
  }

  lastActionCache = {
    hash: normalized,
    timestamp: now
  };
  return false;
}

// Products API
export function getProducts() {
  return safeGet(KEYS.PRODUCTS, []);
}

export function saveProducts(products) {
  return safeSet(KEYS.PRODUCTS, products);
}

export function addProduct(product) {
  const products = getProducts();
  const newProduct = {
    ...product,
    id: product.id || generateId('prod'),
    stock: Number(product.stock) || 0,
    minStock: Number(product.minStock) || 0,
    price: Number(product.price) || 0
  };
  products.push(newProduct);
  saveProducts(products);
  return newProduct;
}

export function updateProduct(id, updates) {
  const products = getProducts();
  const idx = products.findIndex(p => p.id === id);
  if (idx !== -1) {
    products[idx] = { ...products[idx], ...updates };
    saveProducts(products);
    return products[idx];
  }
  return null;
}

// Customers API
export function getCustomers() {
  return safeGet(KEYS.CUSTOMERS, []);
}

export function saveCustomers(customers) {
  return safeSet(KEYS.CUSTOMERS, customers);
}

export function addCustomer(customer) {
  const customers = getCustomers();
  const newCustomer = {
    ...customer,
    id: customer.id || generateId('cust'),
    name: customer.name.trim(),
    pendingCredit: Number(customer.pendingCredit) || 0,
    createdAt: customer.createdAt || new Date().toISOString()
  };
  customers.push(newCustomer);
  saveCustomers(customers);
  return newCustomer;
}

export function updateCustomer(id, updates) {
  const customers = getCustomers();
  const idx = customers.findIndex(c => c.id === id);
  if (idx !== -1) {
    customers[idx] = { ...customers[idx], ...updates };
    saveCustomers(customers);
    return customers[idx];
  }
  return null;
}

// Suppliers API
export function getSuppliers() {
  return safeGet(KEYS.SUPPLIERS, []);
}

export function saveSuppliers(suppliers) {
  return safeSet(KEYS.SUPPLIERS, suppliers);
}

export function addSupplier(supplier) {
  const suppliers = getSuppliers();
  const newSupplier = {
    ...supplier,
    id: supplier.id || generateId('sup'),
    balance: Number(supplier.balance) || 0,
    createdAt: supplier.createdAt || new Date().toISOString()
  };
  suppliers.push(newSupplier);
  saveSuppliers(suppliers);
  return newSupplier;
}

// Sales API
export function getSales() {
  return safeGet(KEYS.SALES, []);
}

export function saveSales(sales) {
  return safeSet(KEYS.SALES, sales);
}

export function addSale(sale) {
  const sales = getSales();
  const newSale = {
    ...sale,
    id: sale.id || generateId('sale'),
    timestamp: sale.timestamp || new Date().toISOString(),
    status: sale.status || 'completed'
  };
  sales.unshift(newSale);
  saveSales(sales);
  return newSale;
}

export function updateSale(id, updates) {
  const sales = getSales();
  const idx = sales.findIndex(s => s.id === id);
  if (idx !== -1) {
    sales[idx] = { ...sales[idx], ...updates };
    saveSales(sales);
    return sales[idx];
  }
  return null;
}

// Purchases API
export function getPurchases() {
  return safeGet(KEYS.PURCHASES, []);
}

export function savePurchases(purchases) {
  return safeSet(KEYS.PURCHASES, purchases);
}

export function addPurchase(purchase) {
  const purchases = getPurchases();
  const newPurchase = {
    ...purchase,
    id: purchase.id || generateId('pur'),
    timestamp: purchase.timestamp || new Date().toISOString(),
    status: purchase.status || 'completed'
  };
  purchases.unshift(newPurchase);
  savePurchases(purchases);
  return newPurchase;
}

export function updatePurchase(id, updates) {
  const purchases = getPurchases();
  const idx = purchases.findIndex(p => p.id === id);
  if (idx !== -1) {
    purchases[idx] = { ...purchases[idx], ...updates };
    savePurchases(purchases);
    return purchases[idx];
  }
  return null;
}

// Expenses API
export function getExpenses() {
  return safeGet(KEYS.EXPENSES, []);
}

export function saveExpenses(expenses) {
  return safeSet(KEYS.EXPENSES, expenses);
}

export function addExpense(expense) {
  const expenses = getExpenses();
  const newExpense = {
    ...expense,
    id: expense.id || generateId('exp'),
    timestamp: expense.timestamp || new Date().toISOString(),
    status: expense.status || 'completed'
  };
  expenses.unshift(newExpense);
  saveExpenses(expenses);
  return newExpense;
}

export function updateExpense(id, updates) {
  const expenses = getExpenses();
  const idx = expenses.findIndex(e => e.id === id);
  if (idx !== -1) {
    expenses[idx] = { ...expenses[idx], ...updates };
    saveExpenses(expenses);
    return expenses[idx];
  }
  return null;
}

// Payments API
export function getPayments() {
  return safeGet(KEYS.PAYMENTS, []);
}

export function savePayments(payments) {
  return safeSet(KEYS.PAYMENTS, payments);
}

export function addPayment(payment) {
  const payments = getPayments();
  const newPayment = {
    ...payment,
    id: payment.id || generateId('pay'),
    timestamp: payment.timestamp || new Date().toISOString(),
    status: payment.status || 'completed'
  };
  payments.unshift(newPayment);
  savePayments(payments);
  return newPayment;
}

export function updatePayment(id, updates) {
  const payments = getPayments();
  const idx = payments.findIndex(p => p.id === id);
  if (idx !== -1) {
    payments[idx] = { ...payments[idx], ...updates };
    savePayments(payments);
    return payments[idx];
  }
  return null;
}

// Settings API
export function getSettings() {
  return safeGet(KEYS.SETTINGS, {
    language: 'auto',
    lastLocale: 'en-IN',
    theme: 'cherry',
    themeVersion: 2,
    hasPickedLanguage: false,
    shopName: 'Sri Balaji Kirana & Provision'
  });
}

export function saveSettings(settings) {
  return safeSet(KEYS.SETTINGS, settings);
}
