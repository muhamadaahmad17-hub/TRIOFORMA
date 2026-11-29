import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addOrUpdateQuoteItem,
  buildQuoteSummaryText,
  calculateQuoteTotals,
  calculateVolumeProgress,
  filterAndSortProducts,
  formatBRL,
  updateQuoteItemQuantity,
  validateCorporateInquiry,
  validateOrderCustomer,
} from './catalogLogic';
import { PRODUCTS } from '../data/catalog';

test('catalog contains all 59 authentic Trioforma products across 3 categories', () => {
  assert.equal(PRODUCTS.length, 59);
  assert.equal(PRODUCTS.filter((p) => p.category === 'Natal').length, 45);
  assert.equal(PRODUCTS.filter((p) => p.category === 'Decoração').length, 11);
  assert.equal(PRODUCTS.filter((p) => p.category === 'Acessórios').length, 3);
});

test('formatBRL formats Brazilian currency accurately', () => {
  const formatted = formatBRL(45).replace(/\u00a0/g, ' ');
  assert.equal(formatted, 'R$ 45,00');
  const decimals = formatBRL(27.9).replace(/\u00a0/g, ' ');
  assert.equal(decimals, 'R$ 27,90');
});

test('filterAndSortProducts supports category filter, diacritic-insensitive search, and price sorting', () => {
  const decorOnly = filterAndSortProducts(PRODUCTS, 'Decoração', '', 'default');
  assert.equal(decorOnly.length, 11);

  const searchDiacritic = filterAndSortProducts(PRODUCTS, 'Todas', 'arvore', 'price-asc');
  assert.ok(searchDiacritic.length >= 6);
  for (let i = 1; i < searchDiacritic.length; i++) {
    assert.ok(searchDiacritic[i].price >= searchDiacritic[i - 1].price);
  }

  const japandi = filterAndSortProducts(PRODUCTS, 'Decoração', 'Japandi', 'price-desc');
  assert.equal(japandi.length, 2);
  assert.equal(japandi[0].name, 'Bandeja Japandi');
  assert.equal(japandi[1].name, 'Bandeja Oval Japandi');
});

test('quote cart accumulates identical variants and applies B2B volume discount tiers', () => {
  const tray = PRODUCTS.find((p) => p.name === 'Bandeja Japandi')!;
  let items = addOrUpdateQuoteItem([], tray, 'Areia Travertino', '', 4);
  items = addOrUpdateQuoteItem(items, tray, 'Areia Travertino', '', 2);
  assert.equal(items.length, 1);
  assert.equal(items[0].quantity, 6);

  // Under 10 units -> 0% discount, 4 needed for 5% tier
  const t1 = calculateQuoteTotals(items);
  assert.equal(t1.totalUnits, 6);
  assert.equal(t1.subtotal, 270);
  assert.equal(t1.discountRate, 0);
  assert.equal(t1.nextTierUnitsNeeded, 4);

  // Reach 10 units -> 5% wholesale discount
  items = updateQuoteItemQuantity(items, items[0].key, 10, 'set');
  const t2 = calculateQuoteTotals(items);
  assert.equal(t2.totalUnits, 10);
  assert.equal(t2.subtotal, 450);
  assert.equal(t2.discountRate, 0.05);
  assert.equal(t2.discountAmount, 22.5);
  assert.equal(t2.total, 427.5);
  assert.equal(t2.nextTierUnitsNeeded, 20);

  // Reach 30 units -> 12% corporate discount
  items = updateQuoteItemQuantity(items, items[0].key, 30, 'set');
  const t3 = calculateQuoteTotals(items);
  assert.equal(t3.discountRate, 0.12);
  assert.equal(t3.total, 1188);
  assert.equal(t3.nextTierUnitsNeeded, null);
});

test('buildQuoteSummaryText includes protocol, items, customization, and totals', () => {
  const phoneStand = PRODUCTS.find((p) => p.name === 'Porta celular com nome')!;
  const items = addOrUpdateQuoteItem([], phoneStand, 'Grafite Mineral', 'Estúdio Norte', 10);
  const totals = calculateQuoteTotals(items);
  const text = buildQuoteSummaryText(
    'TF-2026-1042',
    {
      fullName: 'Marina Silva',
      cityState: 'Porto Alegre/RS',
      companyName: 'Estúdio Norte',
      orderType: 'Corporativo',
    },
    items,
    totals
  );

  assert.ok(text.includes('TF-2026-1042'));
  assert.ok(text.includes('Porta celular com nome'));
  assert.ok(text.includes('Estúdio Norte'));
  assert.ok(text.includes('Condição Atacado'));
});

test('validation rejects incomplete customer and corporate forms and accepts valid data', () => {
  const badCustomer = validateOrderCustomer({
    fullName: '',
    cityState: '',
    companyName: '',
    orderType: 'Corporativo',
  });
  assert.equal(badCustomer.valid, false);
  assert.ok(badCustomer.errors.fullName);
  assert.ok(badCustomer.errors.cityState);
  assert.ok(badCustomer.errors.companyName);

  const badB2B = validateCorporateInquiry({
    contactName: 'A',
    companyName: '',
    email: 'invalid-email',
    phone: '123',
    estimatedQuantity: '2',
    projectType: '',
    notes: '',
  });
  assert.equal(badB2B.valid, false);
  assert.equal(Object.keys(badB2B.errors).length, 6);

  const goodB2B = validateCorporateInquiry({
    contactName: 'Carlos Mendes',
    companyName: 'Mendes Arquitetura',
    email: 'carlos@mendesarq.com.br',
    phone: '(53) 98405-2451',
    estimatedQuantity: '35',
    projectType: 'Brindes Executivos',
    notes: 'Entrega para novembro',
  });
  assert.equal(goodB2B.valid, true);
});

test('calculateVolumeProgress tracks standard, wholesale, and corporate tier thresholds accurately', () => {
  const tier0 = calculateVolumeProgress(0);
  assert.equal(tier0.currentTierName, 'Tabela Padrão');
  assert.equal(tier0.currentDiscountPercent, 0);
  assert.equal(tier0.unitsRemaining, 10);
  assert.equal(tier0.progressPercent, 0);

  const tierStandard = calculateVolumeProgress(4);
  assert.equal(tierStandard.currentTierName, 'Tabela Padrão');
  assert.equal(tierStandard.nextTierTarget, 10);
  assert.equal(tierStandard.unitsRemaining, 6);
  assert.equal(tierStandard.progressPercent, 40);

  const tierWholesale = calculateVolumeProgress(20);
  assert.equal(tierWholesale.currentTierName, 'Condição Atacado');
  assert.equal(tierWholesale.currentDiscountPercent, 5);
  assert.equal(tierWholesale.nextTierTarget, 30);
  assert.equal(tierWholesale.unitsRemaining, 10);
  assert.equal(tierWholesale.progressPercent, 50);

  const tierCorp = calculateVolumeProgress(35);
  assert.equal(tierCorp.currentTierName, 'Lote Corporativo');
  assert.equal(tierCorp.currentDiscountPercent, 12);
  assert.equal(tierCorp.nextTierTarget, null);
  assert.equal(tierCorp.unitsRemaining, 0);
  assert.equal(tierCorp.progressPercent, 100);
});
