(function (root) {
  function filterAndSortProducts(products, category, query, favoriteIds, sortBy) {
    const normalizedQuery = String(query ?? "").trim().toLocaleLowerCase("id-ID");
    const matchingProducts = products.filter((product) => {
      const matchesCategory =
        category === "Semua" ||
        (category === "Favorit" ? favoriteIds.has(product.id) : product.category === category);
      const searchableText = `${product.name} ${product.category} ${product.description ?? ""} ${product.badge ?? ""}`
        .toLocaleLowerCase("id-ID");
      return matchesCategory && searchableText.includes(normalizedQuery);
    });

    if (sortBy === "price-low") matchingProducts.sort((first, second) => first.price - second.price);
    if (sortBy === "price-high") matchingProducts.sort((first, second) => second.price - first.price);
    if (sortBy === "name") matchingProducts.sort((first, second) => first.name.localeCompare(second.name, "id"));
    return matchingProducts;
  }

  function normalizePromoCode(code) {
    return String(code ?? "").trim().toLocaleUpperCase("id-ID");
  }

  function calculateDemoDiscount(subtotal, promoCode) {
    const safeSubtotal = Math.max(0, Number(subtotal) || 0);
    return normalizePromoCode(promoCode) === "DEMO10" ? Math.round(safeSubtotal * 0.1) : 0;
  }

  function calculateCheckoutTotals(subtotal, shippingFee, discount) {
    const safeSubtotal = Math.max(0, Number(subtotal) || 0);
    const safeShipping = Math.max(0, Number(shippingFee) || 0);
    const safeDiscount = Math.max(0, Number(discount) || 0);
    return {
      subtotal: safeSubtotal,
      shippingFee: safeShipping,
      discount: safeDiscount,
      total: Math.max(0, safeSubtotal + safeShipping - safeDiscount),
    };
  }

  const api = Object.freeze({
    calculateCheckoutTotals,
    calculateDemoDiscount,
    filterAndSortProducts,
    normalizePromoCode,
  });
  root.StorefrontUtils = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(globalThis);