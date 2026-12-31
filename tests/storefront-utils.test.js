const assert = require("node:assert/strict");
const test = require("node:test");
const {
  calculateCheckoutTotals,
  calculateDemoDiscount,
  filterAndSortProducts,
  normalizePromoCode,
} = require("../storefront-utils.js");

const products = [
  { id: "vas", name: "Vas Senja", category: "Dekorasi", price: 185000, badge: "Pilihan favorit", description: "Vas keramik hangat." },
  { id: "notebook", name: "Buku Catatan", category: "Alat tulis", price: 68000, badge: "", description: "Catatan harian." },
  { id: "cup", name: "Cangkir Pagi", category: "Peralatan rumah", price: 115000, badge: "Stok terbatas", description: "Cangkir kopi." },
];

test("filtering combines category, favorite, and case-insensitive search", () => {
  assert.deepEqual(
    filterAndSortProducts(products, "Dekorasi", "VAS", new Set(), "featured").map((product) => product.id),
    ["vas"],
  );
  assert.deepEqual(
    filterAndSortProducts(products, "Semua", "kopi", new Set(), "featured").map((product) => product.id),
    ["cup"],
  );
  assert.deepEqual(
    filterAndSortProducts(products, "Favorit", "", new Set(["cup"]), "featured").map((product) => product.id),
    ["cup"],
  );
  assert.deepEqual(filterAndSortProducts(products, "Favorit", "", new Set(), "featured"), []);
});

test("sorting returns products in the requested order without changing source data", () => {
  assert.deepEqual(
    filterAndSortProducts(products, "Semua", "", new Set(), "price-low").map((product) => product.id),
    ["notebook", "cup", "vas"],
  );
  assert.deepEqual(
    filterAndSortProducts(products, "Semua", "", new Set(), "price-high").map((product) => product.id),
    ["vas", "cup", "notebook"],
  );
  assert.deepEqual(
    filterAndSortProducts(products, "Semua", "", new Set(), "name").map((product) => product.id),
    ["notebook", "cup", "vas"],
  );
  assert.deepEqual(products.map((product) => product.id), ["vas", "notebook", "cup"]);
});

test("demo promo is normalized and only applies to the demo code", () => {
  assert.equal(normalizePromoCode(" demo10 "), "DEMO10");
  assert.equal(calculateDemoDiscount(185000, "demo10"), 18500);
  assert.equal(calculateDemoDiscount(185000, "unknown"), 0);
  assert.equal(calculateDemoDiscount(-5000, "DEMO10"), 0);
});

test("checkout total includes shipping, subtracts discount, and clamps at zero", () => {
  assert.deepEqual(calculateCheckoutTotals(185000, 25000, 18500), {
    subtotal: 185000,
    shippingFee: 25000,
    discount: 18500,
    total: 191500,
  });
  assert.deepEqual(calculateCheckoutTotals(10000, 0, 50000), {
    subtotal: 10000,
    shippingFee: 0,
    discount: 50000,
    total: 0,
  });
});