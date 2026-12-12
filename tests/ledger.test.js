import { describe, it, expect, beforeEach } from 'vitest';
import {
  initDb,
  resetDemoData,
  getCustomers,
  getProducts,
  getSales,
  getPayments
} from '../src/lib/db.js';
import {
  applySale,
  applyPayment,
  undoTransaction,
  getTodaySales,
  getTotalPendingCredit,
  getLowStockItems,
  getReports
} from '../src/lib/ledger.js';

describe('DukaanAI Ledger & Calculations', () => {
  beforeEach(() => {
    initDb();
    resetDemoData();
  });

  it('should apply a credit sale, decrease inventory, and increase customer pending credit', () => {
    const productsBefore = getProducts();
    const riceBefore = productsBefore.find(p => p.name.includes('Rice'));
    const initialStock = riceBefore.stock;

    const customersBefore = getCustomers();
    const rameshBefore = customersBefore.find(c => c.name === 'Ramesh');
    const initialCredit = rameshBefore.pendingCredit;

    // Execute credit sale: ₹300 total, ₹100 paid, ₹200 pending
    const result = applySale({
      customerName: 'Ramesh',
      items: [{ name: 'arisi', qty: 2, unit: 'kg' }],
      total: 300,
      paid: 100
    });

    expect(result.sale.total).toBe(300);
    expect(result.sale.paid).toBe(100);
    expect(result.sale.pending).toBe(200);

    const customersAfter = getCustomers();
    const rameshAfter = customersAfter.find(c => c.name === 'Ramesh');
    expect(rameshAfter.pendingCredit).toBe(initialCredit + 200);

    const productsAfter = getProducts();
    const riceAfter = productsAfter.find(p => p.name.includes('Rice'));
    expect(riceAfter.stock).toBe(initialStock - 2);
  });

  it('should apply a payment and decrease customer pending credit', () => {
    const customersBefore = getCustomers();
    const lakshmiBefore = customersBefore.find(c => c.name === 'Lakshmi');
    const initialCredit = lakshmiBefore.pendingCredit;

    const result = applyPayment({
      customerName: 'Lakshmi',
      amount: 100
    });

    expect(result.payment.amount).toBe(100);

    const customersAfter = getCustomers();
    const lakshmiAfter = customersAfter.find(c => c.name === 'Lakshmi');
    expect(lakshmiAfter.pendingCredit).toBe(Math.max(0, initialCredit - 100));
  });

  it('should prevent identical duplicate submissions within 10 seconds', () => {
    const salePayload = {
      customerName: 'Kavitha',
      items: [{ name: 'sugar', qty: 1, unit: 'kg' }],
      total: 44,
      paid: 44
    };

    // First submission succeeds
    const firstResult = applySale(salePayload);
    expect(firstResult.sale).toBeDefined();

    // Second identical submission within 10 seconds throws duplicate error
    expect(() => {
      applySale(salePayload);
    }).toThrow(/Duplicate transaction detected/);
  });

  it('should accurately undo a sale, restoring both inventory stock and customer credit', () => {
    const salePayload = {
      customerName: 'Murugan',
      items: [{ name: 'Rice', qty: 3, unit: 'kg' }],
      total: 180,
      paid: 50
    };

    const customersBefore = getCustomers();
    const muruganBefore = customersBefore.find(c => c.name === 'Murugan');
    const creditBefore = muruganBefore.pendingCredit;

    const riceBefore = getProducts().find(p => p.name.includes('Rice'));
    const stockBefore = riceBefore.stock;

    // 1. Perform sale
    const { sale } = applySale(salePayload);

    // Verify state changed
    const riceMid = getProducts().find(p => p.name.includes('Rice'));
    expect(riceMid.stock).toBe(stockBefore - 3);

    const muruganMid = getCustomers().find(c => c.name === 'Murugan');
    expect(muruganMid.pendingCredit).toBe(creditBefore + 130);

    // 2. Undo the sale
    const undoResult = undoTransaction(sale.id);
    expect(undoResult.success).toBe(true);

    // 3. Verify restored
    const riceFinal = getProducts().find(p => p.name.includes('Rice'));
    expect(riceFinal.stock).toBe(stockBefore);

    const muruganFinal = getCustomers().find(c => c.name === 'Murugan');
    expect(muruganFinal.pendingCredit).toBe(creditBefore);

    const salesList = getSales();
    const recordedSale = salesList.find(s => s.id === sale.id);
    expect(recordedSale.status).toBe('reversed');
  });

  it('should compute KPI summaries and reports correctly', () => {
    const todaySales = getTodaySales();
    expect(todaySales).toBeGreaterThanOrEqual(0);

    const pendingCredit = getTotalPendingCredit();
    expect(pendingCredit).toBeGreaterThan(0);

    const lowStock = getLowStockItems();
    expect(Array.isArray(lowStock)).toBe(true);
    expect(lowStock.length).toBeGreaterThan(0); // Cooking Oil and Toor Dal preloaded below threshold

    const report = getReports('today');
    expect(report.totalSales).toBeGreaterThanOrEqual(0);
    expect(Array.isArray(report.topSelling)).toBe(true);
  });
});
