// Core ledger computation, stock adjustments, and undo engine
import {
  getProducts,
  saveProducts,
  updateProduct,
  getCustomers,
  saveCustomers,
  updateCustomer,
  addCustomer,
  getSuppliers,
  saveSuppliers,
  getSales,
  addSale,
  updateSale,
  getPayments,
  addPayment,
  updatePayment,
  getExpenses,
  addExpense,
  updateExpense,
  getPurchases,
  addPurchase,
  updatePurchase,
  isDuplicateSubmission
} from './db.js';

// Helper: match or create customer by name
export function findOrCreateCustomer(customerName) {
  if (!customerName || !customerName.trim()) {
    return null;
  }
  const cleanName = customerName.trim();
  const customers = getCustomers();
  const lower = cleanName.toLowerCase();

  // Try exact or case-insensitive match
  let customer = customers.find(c => c.name.toLowerCase() === lower);
  if (!customer) {
    // Try substring / prefix match (e.g. "Ramesh" matching "Ramesh Kumar")
    customer = customers.find(c => c.name.toLowerCase().includes(lower) || lower.includes(c.name.toLowerCase()));
  }

  if (!customer) {
    // Create new customer
    customer = addCustomer({
      name: cleanName,
      phone: '',
      pendingCredit: 0
    });
  }
  return customer;
}

// Helper: find product by name or alias
export function findProductByName(productName) {
  if (!productName) return null;
  const products = getProducts();
  const target = productName.toLowerCase().trim();

  // Exact name or alias match
  for (const prod of products) {
    if (prod.name.toLowerCase().includes(target) || target.includes(prod.name.toLowerCase())) {
      return prod;
    }
    if (prod.aliases && prod.aliases.some(alias => target.includes(alias) || alias.includes(target))) {
      return prod;
    }
  }
  return null;
}

// 1. Apply a Sale
export function applySale(saleData) {
  if (isDuplicateSubmission('sale', saleData)) {
    throw new Error('Duplicate transaction detected within 10 seconds. Ignored.');
  }

  const { customerName, items = [], total = 0, paid = 0, notes = '' } = saleData;
  const computedPending = Math.max(0, Number(total) - Number(paid));

  let customer = null;
  if (customerName) {
    customer = findOrCreateCustomer(customerName);
    if (customer && computedPending > 0) {
      const newBalance = Number(customer.pendingCredit || 0) + computedPending;
      updateCustomer(customer.id, { pendingCredit: newBalance });
      customer.pendingCredit = newBalance;
    }
  }

  // Deduct stock for items
  const allProducts = getProducts();
  const updatedProducts = [];

  for (const item of items) {
    const matched = findProductByName(item.name);
    if (matched) {
      const qtyToDeduct = Number(item.qty) || 1;
      const newStock = Math.max(0, Number(matched.stock) - qtyToDeduct);
      updateProduct(matched.id, { stock: newStock });
      matched.stock = newStock;
      updatedProducts.push(matched);
    }
  }

  // Save sale record
  const savedSale = addSale({
    customerId: customer ? customer.id : null,
    customerName: customer ? customer.name : (customerName || 'Cash Customer'),
    items,
    total: Number(total),
    paid: Number(paid),
    pending: computedPending,
    notes: notes || (computedPending > 0 ? `Udhaar ₹${computedPending}` : 'Paid in full'),
    status: 'completed'
  });

  return {
    sale: savedSale,
    customer,
    updatedProducts
  };
}

// 2. Apply a Payment Received
export function applyPayment(paymentData) {
  if (isDuplicateSubmission('payment', paymentData)) {
    throw new Error('Duplicate transaction detected within 10 seconds. Ignored.');
  }

  const { customerName, amount = 0, notes = '' } = paymentData;
  const numAmount = Number(amount);

  if (!customerName) {
    throw new Error('Customer name is required to record a payment');
  }

  const customer = findOrCreateCustomer(customerName);
  const currentCredit = Number(customer.pendingCredit || 0);
  const newBalance = Math.max(0, currentCredit - numAmount);
  updateCustomer(customer.id, { pendingCredit: newBalance });
  customer.pendingCredit = newBalance;

  const savedPayment = addPayment({
    customerId: customer.id,
    customerName: customer.name,
    amount: numAmount,
    notes: notes || `Received ₹${numAmount}. Previous Udhaar: ₹${currentCredit}, New: ₹${newBalance}`,
    status: 'completed'
  });

  return {
    payment: savedPayment,
    customer,
    previousBalance: currentCredit,
    newBalance
  };
}

// 3. Apply an Expense
export function applyExpense(expenseData) {
  if (isDuplicateSubmission('expense', expenseData)) {
    throw new Error('Duplicate transaction detected within 10 seconds. Ignored.');
  }

  const savedExpense = addExpense({
    category: expenseData.category || 'General',
    description: expenseData.description || 'Shop expense',
    amount: Number(expenseData.amount) || 0,
    status: 'completed'
  });

  return savedExpense;
}

// 4. Undo a Transaction
export function undoTransaction(transactionId) {
  if (!transactionId) {
    throw new Error('Transaction ID is required to undo');
  }

  // Check Sales
  const sales = getSales();
  const sale = sales.find(s => s.id === transactionId);
  if (sale) {
    if (sale.status === 'reversed') {
      throw new Error('Transaction has already been reversed');
    }

    // Restore stock
    if (sale.items && sale.items.length) {
      for (const item of sale.items) {
        const prod = findProductByName(item.name);
        if (prod) {
          const restoredStock = Number(prod.stock) + (Number(item.qty) || 1);
          updateProduct(prod.id, { stock: restoredStock });
        }
      }
    }

    // Restore customer credit
    if (sale.customerId && sale.pending > 0) {
      const customers = getCustomers();
      const customer = customers.find(c => c.id === sale.customerId);
      if (customer) {
        const restoredBalance = Math.max(0, Number(customer.pendingCredit) - Number(sale.pending));
        updateCustomer(customer.id, { pendingCredit: restoredBalance });
      }
    }

    updateSale(sale.id, { status: 'reversed' });
    return { success: true, type: 'sale', transaction: sale };
  }

  // Check Payments
  const payments = getPayments();
  const payment = payments.find(p => p.id === transactionId);
  if (payment) {
    if (payment.status === 'reversed') {
      throw new Error('Payment has already been reversed');
    }

    // Restore customer credit (add back the payment amount that was deducted)
    if (payment.customerId) {
      const customers = getCustomers();
      const customer = customers.find(c => c.id === payment.customerId);
      if (customer) {
        const restoredBalance = Number(customer.pendingCredit) + Number(payment.amount);
        updateCustomer(customer.id, { pendingCredit: restoredBalance });
      }
    }

    updatePayment(payment.id, { status: 'reversed' });
    return { success: true, type: 'payment', transaction: payment };
  }

  // Check Expenses
  const expenses = getExpenses();
  const expense = expenses.find(e => e.id === transactionId);
  if (expense) {
    if (expense.status === 'reversed') {
      throw new Error('Expense has already been reversed');
    }
    updateExpense(expense.id, { status: 'reversed' });
    return { success: true, type: 'expense', transaction: expense };
  }

  throw new Error(`Transaction ${transactionId} not found`);
}

// 5. Query & KPI Calculations
export function getTodaySales() {
  const sales = getSales();
  const todayStr = new Date().toISOString().slice(0, 10);
  return sales
    .filter(s => s.status !== 'reversed' && s.timestamp && s.timestamp.slice(0, 10) === todayStr)
    .reduce((sum, s) => sum + (Number(s.total) || 0), 0);
}

export function getTotalPendingCredit() {
  const customers = getCustomers();
  return customers.reduce((sum, c) => sum + (Number(c.pendingCredit) || 0), 0);
}

export function getLowStockItems() {
  const products = getProducts();
  return products.filter(p => Number(p.stock) <= Number(p.minStock));
}

// Get top debtors
export function getTopDebtors(limit = 3) {
  const customers = getCustomers();
  return customers
    .filter(c => Number(c.pendingCredit) > 0)
    .sort((a, b) => Number(b.pendingCredit) - Number(a.pendingCredit))
    .slice(0, limit);
}

// Comprehensive reports for Today, This Week, This Month
export function getReports(timeframe = 'today') {
  const now = new Date();
  let startTime = 0;

  if (timeframe === 'today') {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    startTime = today.getTime();
  } else if (timeframe === 'week') {
    const weekAgo = new Date(now.getTime() - 7 * 24 * 3600 * 1000);
    startTime = weekAgo.getTime();
  } else if (timeframe === 'month') {
    const monthAgo = new Date(now.getTime() - 30 * 24 * 3600 * 1000);
    startTime = monthAgo.getTime();
  }

  const isWithin = (iso) => {
    if (!iso) return false;
    return new Date(iso).getTime() >= startTime;
  };

  const sales = getSales().filter(s => s.status !== 'reversed' && isWithin(s.timestamp));
  const payments = getPayments().filter(p => p.status !== 'reversed' && isWithin(p.timestamp));
  const expenses = getExpenses().filter(e => e.status !== 'reversed' && isWithin(e.timestamp));

  const totalSales = sales.reduce((sum, s) => sum + Number(s.total || 0), 0);
  const creditGiven = sales.reduce((sum, s) => sum + Number(s.pending || 0), 0);
  const paidAtSale = sales.reduce((sum, s) => sum + Number(s.paid || 0), 0);
  const directPayments = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const totalCollected = paidAtSale + directPayments;
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);

  // Compute item sales & estimate cost of goods sold (COGS)
  const itemMap = {};
  const products = getProducts();
  const prodCostMap = {};
  products.forEach(p => {
    prodCostMap[p.name.toLowerCase()] = p.costPrice || (p.price * 0.8);
  });

  let estimatedCogs = 0;
  sales.forEach(sale => {
    if (sale.items && Array.isArray(sale.items)) {
      sale.items.forEach(item => {
        const key = item.name;
        if (!itemMap[key]) {
          itemMap[key] = { name: key, qty: 0, revenue: 0, unit: item.unit || 'units' };
        }
        const q = Number(item.qty) || 1;
        itemMap[key].qty += q;
        itemMap[key].revenue += Number(item.total) || (Number(item.price || 0) * q);

        const lower = key.toLowerCase();
        const cost = prodCostMap[lower] || 0;
        estimatedCogs += cost * q;
      });
    }
  });

  // If items didn't have explicit breakdown, fallback margin
  if (estimatedCogs === 0 && totalSales > 0) {
    estimatedCogs = totalSales * 0.82; // 18% standard kirana gross margin
  }

  const estimatedProfit = Math.round(totalSales - estimatedCogs - totalExpenses);

  // Top selling items
  const topSelling = Object.values(itemMap).sort((a, b) => b.qty - a.qty);
  const maxQty = topSelling.length ? Math.max(...topSelling.map(i => i.qty)) : 1;

  // Add bar percentage for CSS bars
  const topItemsWithPct = topSelling.map(item => ({
    ...item,
    percent: Math.min(100, Math.round((item.qty / maxQty) * 100))
  }));

  // Reorder suggestions (estimate badge)
  const lowStock = getLowStockItems();
  const reorderSuggestions = lowStock.map(p => ({
    name: p.name,
    stock: p.stock,
    minStock: p.minStock,
    unit: p.unit,
    suggestedQty: Math.max(10, (p.minStock * 2) - p.stock),
    isEstimate: true
  }));

  return {
    timeframe,
    totalSales,
    totalCollected,
    creditGiven,
    totalExpenses,
    estimatedProfit,
    topSelling: topItemsWithPct,
    reorderSuggestions
  };
}

// Generate offline CSV export of all shop transactions
export function generateLedgerCsv() {
  const rows = [
    ['ID', 'Timestamp', 'Type', 'Party', 'Total_INR', 'Paid_INR', 'Pending_INR', 'Status', 'Details']
  ];

  const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

  getSales().forEach(s => {
    const itemDesc = (s.items || []).map(i => `${i.qty} ${i.unit} ${i.name}`).join('; ');
    rows.push([
      s.id, s.timestamp, 'SALE', s.customerName || 'Cash', s.total, s.paid, s.pending, s.status, itemDesc
    ].map(escapeCsv));
  });

  getPayments().forEach(p => {
    rows.push([
      p.id, p.timestamp, 'PAYMENT_IN', p.customerName, p.amount, p.amount, 0, p.status, p.notes || ''
    ].map(escapeCsv));
  });

  getExpenses().forEach(e => {
    rows.push([
      e.id, e.timestamp, 'EXPENSE', e.category, e.amount, e.amount, 0, e.status, e.description || ''
    ].map(escapeCsv));
  });

  return rows.map(r => r.join(',')).join('\n');
}
