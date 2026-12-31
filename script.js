const products = [
  { id: "vas-keramik-senja", name: "Vas Keramik Senja", category: "Dekorasi", price: 185000, badge: "Pilihan favorit", image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=720&q=80", alt: "Vas keramik dekoratif dengan bentuk organik", description: "Vas keramik dengan siluet organik, cocok menjadi aksen hangat di meja atau rak.", rating: 4.8, demoReview: "Warnanya memberi aksen hangat di sudut ruang." },
  { id: "tote-bag-hari-cerah", name: "Tote Bag Hari Cerah", category: "Aksesori", price: 89000, badge: "Buatan lokal", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=720&q=80", alt: "Tas kanvas minimalis untuk sehari-hari", description: "Tas kanvas serbaguna untuk menemani aktivitas dan membawa kebutuhan harian.", rating: 4.7, demoReview: "Tampilannya sederhana dan mudah dipadukan." },
  { id: "lilin-aromaterapi-hening", name: "Lilin Aromaterapi Hening", category: "Perawatan diri", price: 125000, badge: "", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=720&q=80", alt: "Lilin aromaterapi menyala di dalam wadah kaca", description: "Lilin aromaterapi untuk membantu menciptakan suasana santai di rumah.", rating: 4.9, demoReview: "Cocok untuk melengkapi suasana santai di rumah." },
  { id: "cangkir-pagi", name: "Cangkir Pagi", category: "Peralatan rumah", price: 115000, badge: "Stok terbatas", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=720&q=80", alt: "Cangkir keramik untuk menikmati kopi", description: "Cangkir keramik untuk menemani kopi, teh, atau jeda singkat di pagi hari.", rating: 4.6, demoReview: "Bentuknya pas untuk rutinitas minum teh." },
  { id: "buku-catatan-langkah", name: "Buku Catatan Langkah", category: "Alat tulis", price: 68000, badge: "", image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=720&q=80", alt: "Buku catatan dan alat tulis di atas meja", description: "Buku catatan sederhana untuk menyimpan ide, rencana, dan cerita sehari-hari.", rating: 4.8, demoReview: "Membantu merapikan ide dan catatan harian." },
  { id: "syal-rona-bumi", name: "Syal Rona Bumi", category: "Aksesori", price: 149000, badge: "Buatan lokal", image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=720&q=80", alt: "Kain aksesori berwarna hangat dengan tekstur lembut", description: "Syal bertekstur lembut dengan nuansa warna bumi yang mudah dipadukan.", rating: 4.7, demoReview: "Warna netralnya mudah dipadukan dengan pakaian." },
  { id: "piring-saji-pesisir", name: "Piring Saji Pesisir", category: "Peralatan rumah", price: 138000, badge: "", image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=720&q=80", alt: "Piring saji keramik buatan tangan", description: "Piring saji keramik untuk hidangan favorit dan momen makan bersama.", rating: 4.8, demoReview: "Tampil menarik saat menyajikan hidangan." },
  { id: "diffuser-ruang-teduh", name: "Diffuser Ruang Teduh", category: "Perawatan diri", price: 172000, badge: "Terlaris", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=720&q=80", alt: "Produk aromaterapi untuk suasana rumah yang nyaman", description: "Diffuser aromaterapi untuk menambah kesan nyaman pada ruang istirahat.", rating: 4.9, demoReview: "Menambah nuansa rileks pada ruang istirahat." },
];

const {
  calculateCheckoutTotals,
  calculateDemoDiscount,
  filterAndSortProducts,
  normalizePromoCode,
} = window.StorefrontUtils;
const categoryList = document.querySelector("#category-list");
const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const resultSummary = document.querySelector("#result-summary");
const emptyState = document.querySelector("#empty-state");
const bagCount = document.querySelector("#bag-count");
const bagButton = document.querySelector(".bag-button");
const cartDialog = document.querySelector("#cart-dialog");
const cartItems = document.querySelector("#cart-items");
const cartSubtotal = document.querySelector("#cart-subtotal");
const checkoutOpen = document.querySelector("#checkout-open");
const productDialog = document.querySelector("#product-dialog");
const productDetailContent = document.querySelector("#product-detail-content");
const checkoutDialog = document.querySelector("#checkout-dialog");
const checkoutSummary = document.querySelector("#checkout-summary");
const checkoutForm = document.querySelector("#checkout-form");
const checkoutResult = document.querySelector("#checkout-result");
const checkoutConfirmation = document.querySelector("#checkout-confirmation");
const checkoutReviewContent = document.querySelector("#checkout-review-content");
const phoneInput = checkoutForm.elements.phone;
const deliveryMethod = checkoutForm.elements.delivery;
const couponInput = document.querySelector("#coupon-code");
const couponMessage = document.querySelector("#coupon-message");
const applyCouponButton = document.querySelector("#apply-coupon");
const removeCouponButton = document.querySelector("#remove-coupon");
const appNotice = document.querySelector("#app-notice");
const appNoticeText = document.querySelector("#app-notice-text");
const newsletterForm = document.querySelector("#newsletter-form");
const newsletterEmail = document.querySelector("#newsletter-email");
const newsletterStatus = document.querySelector("#newsletter-status");
const navLinks = [...document.querySelectorAll(".main-nav .nav-link")];
let selectedCategory = "Semua";
const productById = new Map(products.map((product) => [product.id, product]));
const cartStorageKey = "ruang-rona-cart-v1";
const favoriteStorageKey = "ruang-rona-favorites-v1";
const shippingOptions = {
  regular: { name: "Reguler", fee: 12000, estimate: "3–5 hari" },
  express: { name: "Ekspres", fee: 25000, estimate: "1–2 hari" },
};
const paymentLabels = {
  "bank-transfer": "Transfer bank",
  qris: "QRIS",
  "e-wallet": "E-wallet",
  cod: "COD",
};
let appliedPromo = false;
let cart = loadCart();
let favoriteIds = loadFavorites();
const addButtonResetTimers = new WeakMap();

const formatPrice = (price) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price);

function showNotice(message) {
  appNoticeText.textContent = message;
  appNotice.hidden = false;
}

function loadCart() {
  try {
    const storedCart = localStorage.getItem(cartStorageKey);
    if (!storedCart) return Object.create(null);
    const parsedCart = JSON.parse(storedCart);
    if (!parsedCart || parsedCart.version !== 1 || !parsedCart.items || typeof parsedCart.items !== "object" || Array.isArray(parsedCart.items)) {
      throw new Error("Format keranjang tersimpan tidak valid.");
    }
    const restoredCart = Object.create(null);
    Object.entries(parsedCart.items).forEach(([productId, quantity]) => {
      if (!productById.has(productId) || !Number.isInteger(quantity) || quantity < 1) {
        throw new Error("Data produk dalam keranjang tersimpan tidak valid.");
      }
      restoredCart[productId] = quantity;
    });
    return restoredCart;
  } catch (error) {
    console.error("Keranjang sebelumnya gagal dipulihkan.", error);
    showNotice("Keranjang sebelumnya gagal dipulihkan. Anda dapat mulai dengan keranjang baru.");
    return Object.create(null);
  }
}

function saveCart() {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify({ version: 1, items: cart }));
  } catch (error) {
    console.error("Perubahan keranjang gagal disimpan di browser.", error);
    showNotice("Keranjang hanya tersedia selama halaman ini terbuka karena penyimpanan browser gagal.");
  }
}

function loadFavorites() {
  try {
    const storedFavorites = localStorage.getItem(favoriteStorageKey);
    if (!storedFavorites) return new Set();
    const parsedFavorites = JSON.parse(storedFavorites);
    if (!Array.isArray(parsedFavorites) || parsedFavorites.some((productId) => typeof productId !== "string")) {
      throw new Error("Format favorit tersimpan tidak valid.");
    }
    return new Set(parsedFavorites.filter((productId) => productById.has(productId)));
  } catch (error) {
    console.error("Favorit sebelumnya gagal dipulihkan.", error);
    showNotice("Favorit sebelumnya gagal dipulihkan. Anda dapat memilih favorit lagi.");
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(favoriteStorageKey, JSON.stringify([...favoriteIds]));
  } catch (error) {
    console.error("Perubahan favorit gagal disimpan di browser.", error);
    showNotice("Favorit hanya tersedia selama halaman ini terbuka karena penyimpanan browser gagal.");
  }
}

function getCartQuantity() {
  return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
}

function getCartSubtotal() {
  return products.reduce((total, product) => total + product.price * (cart[product.id] || 0), 0);
}

function addToCart(product) {
  cart[product.id] = (cart[product.id] || 0) + 1;
  saveCart();
  renderBagCount();
  renderCart();
}

function changeCartQuantity(productId, change) {
  const quantity = (cart[productId] || 0) + change;
  if (quantity < 1) {
    delete cart[productId];
  } else {
    cart[productId] = quantity;
  }
  saveCart();
  renderBagCount();
  renderCart();
}

function removeFromCart(productId) {
  delete cart[productId];
  saveCart();
  renderBagCount();
  renderCart();
}

function createProductImage(product, className, decorative = false) {
  const wrapper = document.createElement("div");
  wrapper.className = className;
  const image = document.createElement("img");
  image.src = product.image;
  image.alt = decorative ? "" : product.alt;
  image.loading = "lazy";
  const fallback = document.createElement("span");
  fallback.className = "image-fallback";
  fallback.textContent = "Gambar produk tidak tersedia";
  fallback.hidden = true;
  image.addEventListener("error", () => {
    image.hidden = true;
    fallback.hidden = false;
  }, { once: true });
  wrapper.append(image, fallback);
  return wrapper;
}

function renderBagCount() {
  const quantity = getCartQuantity();
  bagCount.textContent = String(quantity);
  bagCount.setAttribute("aria-label", `${quantity} produk di tas`);
  bagButton.setAttribute("aria-expanded", String(cartDialog.open));
}

function renderCategories() {
  const categories = ["Semua", ...new Set(products.map((product) => product.category)), "Favorit"];
  categoryList.replaceChildren();
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-button${category === selectedCategory ? " selected" : ""}`;
    button.textContent = category === "Favorit" ? `Favorit (${favoriteIds.size})` : category;
    button.setAttribute("aria-label", category === "Favorit" ? `Favorit, ${favoriteIds.size} produk` : category);
    button.setAttribute("aria-pressed", String(category === selectedCategory));
    button.addEventListener("click", () => {
      selectedCategory = category;
      renderCategories();
      renderProducts();
    });
    categoryList.append(button);
  });
}

function renderProducts() {
  const matchingProducts = filterAndSortProducts(
    products,
    selectedCategory,
    searchInput.value,
    favoriteIds,
    sortSelect.value,
  );
  productGrid.replaceChildren();
  matchingProducts.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.style.animationDelay = `${Math.min(index * 45, 225)}ms`;
    const imageWrap = createProductImage(product, "product-image");
    if (product.badge) {
      const badge = document.createElement("span");
      badge.className = "product-badge";
      badge.textContent = product.badge;
      imageWrap.append(badge);
    }
    const favoriteButton = document.createElement("button");
    favoriteButton.className = "favorite-button";
    favoriteButton.type = "button";
    favoriteButton.textContent = favoriteIds.has(product.id) ? "♥" : "♡";
    favoriteButton.setAttribute("aria-label", favoriteIds.has(product.id)
      ? `Hapus ${product.name} dari favorit`
      : `Simpan ${product.name} ke favorit`);
    favoriteButton.setAttribute("aria-pressed", String(favoriteIds.has(product.id)));
    favoriteButton.addEventListener("click", () => toggleFavorite(product));
    imageWrap.append(favoriteButton);
    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.type = "button";
    addButton.textContent = "+";
    addButton.setAttribute("aria-label", `Tambahkan ${product.name} ke tas`);
    addButton.addEventListener("click", () => {
      addToCart(product);
      addButton.textContent = "✓";
      const previousTimer = addButtonResetTimers.get(addButton);
      if (previousTimer) window.clearTimeout(previousTimer);
      const nextTimer = window.setTimeout(() => {
        addButton.textContent = "+";
        addButtonResetTimers.delete(addButton);
      }, 900);
      addButtonResetTimers.set(addButton, nextTimer);
    });
    imageWrap.append(addButton);
    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;
    const name = document.createElement("h3");
    name.className = "product-name";
    const detailButton = document.createElement("button");
    detailButton.className = "product-detail-button";
    detailButton.type = "button";
    detailButton.textContent = product.name;
    detailButton.addEventListener("click", () => openProductDetails(product));
    name.append(detailButton);
    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);
    const rating = document.createElement("p");
    rating.className = "product-rating";
    rating.textContent = `★ ${product.rating.toFixed(1)} · rating demo`;
    card.append(imageWrap, category, name, price, rating);
    productGrid.append(card);
  });
  resultSummary.textContent = `${matchingProducts.length} produk ditemukan`;
  emptyState.hidden = matchingProducts.length > 0;
  productGrid.hidden = matchingProducts.length === 0;
}

function toggleFavorite(product) {
  if (favoriteIds.has(product.id)) {
    favoriteIds.delete(product.id);
  } else {
    favoriteIds.add(product.id);
  }
  saveFavorites();
  renderCategories();
  renderProducts();
}

function openProductDetails(product) {
  productDetailContent.replaceChildren();
  const layout = document.createElement("div");
  layout.className = "product-detail-layout";
  const image = createProductImage(product, "detail-image");
  const details = document.createElement("div");
  details.className = "product-detail-copy";
  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;
  const title = document.createElement("h2");
  title.id = "product-dialog-title";
  title.tabIndex = -1;
  title.textContent = product.name;
  const price = document.createElement("p");
  price.className = "detail-price";
  price.textContent = formatPrice(product.price);
  const rating = document.createElement("p");
  rating.className = "detail-rating";
  rating.textContent = `★ ${product.rating.toFixed(1)} · rating demo`;
  const description = document.createElement("p");
  description.className = "detail-description";
  description.textContent = product.description;
  const review = document.createElement("blockquote");
  review.className = "demo-review";
  const reviewText = document.createElement("p");
  reviewText.textContent = `“${product.demoReview}”`;
  const reviewLabel = document.createElement("cite");
  reviewLabel.textContent = "Contoh ulasan demo";
  review.append(reviewText, reviewLabel);
  const addButton = document.createElement("button");
  addButton.className = "primary-button";
  addButton.type = "button";
  addButton.textContent = "Tambahkan ke tas";
  addButton.addEventListener("click", () => {
    addToCart(product);
    productDialog.close();
    bagButton.focus();
  });
  details.append(category, title, price, rating, description, review, addButton);
  layout.append(image, details);
  const relatedProducts = products
    .filter((candidate) => candidate.id !== product.id)
    .sort((first, second) => Number(second.category === product.category) - Number(first.category === product.category))
    .slice(0, 2);
  const recommendations = document.createElement("section");
  recommendations.className = "related-products";
  const recommendationsTitle = document.createElement("h3");
  recommendationsTitle.textContent = "Mungkin kamu suka · rekomendasi demo";
  const recommendationsList = document.createElement("div");
  recommendationsList.className = "related-products-list";
  relatedProducts.forEach((candidate) => {
    const recommendation = document.createElement("button");
    recommendation.className = "related-product-button";
    recommendation.type = "button";
    recommendation.textContent = `${candidate.name} · ${formatPrice(candidate.price)}`;
    recommendation.addEventListener("click", () => openProductDetails(candidate));
    recommendationsList.append(recommendation);
  });
  recommendations.append(recommendationsTitle, recommendationsList);
  productDetailContent.append(layout, recommendations);
  if (!productDialog.open) {
    productDialog.showModal();
  }
  title.focus();
}

function renderCart() {
  cartItems.replaceChildren();
  const entries = products.filter((product) => cart[product.id]);
  if (entries.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "cart-empty";
    emptyMessage.textContent = "Tas belanja masih kosong.";
    cartItems.append(emptyMessage);
  }
  entries.forEach((product) => {
    const quantity = cart[product.id];
    const row = document.createElement("article");
    row.className = "cart-item";
    const image = createProductImage(product, "cart-item-image", true);
    const details = document.createElement("div");
    details.className = "cart-item-details";
    const name = document.createElement("h3");
    name.textContent = product.name;
    const unitPrice = document.createElement("p");
    unitPrice.textContent = formatPrice(product.price);
    const controls = document.createElement("div");
    controls.className = "quantity-controls";
    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.textContent = "−";
    decrease.setAttribute("aria-label", `Kurangi ${product.name}`);
    decrease.addEventListener("click", () => changeCartQuantity(product.id, -1));
    const quantityLabel = document.createElement("span");
    quantityLabel.textContent = String(quantity);
    quantityLabel.setAttribute("aria-label", `Jumlah ${quantity}`);
    const increase = document.createElement("button");
    increase.type = "button";
    increase.textContent = "+";
    increase.setAttribute("aria-label", `Tambah ${product.name}`);
    increase.addEventListener("click", () => changeCartQuantity(product.id, 1));
    controls.append(decrease, quantityLabel, increase);
    details.append(name, unitPrice, controls);
    const lineTotal = document.createElement("strong");
    lineTotal.className = "cart-item-total";
    lineTotal.textContent = formatPrice(product.price * quantity);
    const remove = document.createElement("button");
    remove.className = "cart-remove";
    remove.type = "button";
    remove.textContent = "Hapus";
    remove.setAttribute("aria-label", `Hapus ${product.name} dari tas`);
    remove.addEventListener("click", () => removeFromCart(product.id));
    const itemSummary = document.createElement("div");
    itemSummary.className = "cart-item-summary";
    itemSummary.append(lineTotal, remove);
    row.append(image, details, itemSummary);
    cartItems.append(row);
  });
  cartSubtotal.textContent = formatPrice(getCartSubtotal());
  checkoutOpen.disabled = entries.length === 0;
  renderBagCount();
}

function renderCheckoutSummary() {
  checkoutSummary.replaceChildren();
  const list = document.createElement("ul");
  list.className = "checkout-item-list";
  products.filter((product) => cart[product.id]).forEach((product) => {
    const item = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = `${product.name} × ${cart[product.id]}`;
    const price = document.createElement("strong");
    price.textContent = formatPrice(product.price * cart[product.id]);
    item.append(name, price);
    list.append(item);
  });
  const subtotal = getCartSubtotal();
  const discount = appliedPromo ? calculateDemoDiscount(subtotal, "DEMO10") : 0;
  const shipping = shippingOptions[deliveryMethod.value];
  const totals = calculateCheckoutTotals(subtotal, shipping.fee, discount);
  const rows = document.createElement("div");
  rows.className = "checkout-totals";
  rows.append(createCheckoutTotalRow("Subtotal", formatPrice(subtotal)));
  if (discount > 0) {
    rows.append(createCheckoutTotalRow("Diskon demo (DEMO10)", `−${formatPrice(discount)}`, "discount-row"));
  }
  rows.append(createCheckoutTotalRow(`Pengiriman ${shipping.name} (simulasi, ${shipping.estimate})`, formatPrice(shipping.fee)));
  rows.append(createCheckoutTotalRow("Total sementara", formatPrice(totals.total), "grand-total"));
  checkoutSummary.append(list, rows);
}

function createCheckoutTotalRow(label, value, className = "") {
  const row = document.createElement("p");
  row.className = `total-row${className ? ` ${className}` : ""}`;
  const rowLabel = document.createElement("span");
  rowLabel.textContent = label;
  const rowValue = document.createElement("strong");
  rowValue.textContent = value;
  row.append(rowLabel, rowValue);
  return row;
}

function createCheckoutReviewLine(label, value) {
  const row = document.createElement("div");
  const term = document.createElement("dt");
  term.textContent = label;
  const description = document.createElement("dd");
  description.textContent = value;
  row.append(term, description);
  return row;
}

function syncActiveNavLink() {
  const sections = navLinks
    .map((link) => ({ link, target: document.querySelector(link.getAttribute("href")) }))
    .filter((entry) => entry.target);
  const current = sections.find(({ target }) => {
    const rect = target.getBoundingClientRect();
    return rect.top <= 180 && rect.bottom > 180;
  }) ?? sections[0];
  navLinks.forEach((link) => link.classList.toggle("active", current && link === current.link));
}

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
bagButton.addEventListener("click", () => {
  renderCart();
  cartDialog.showModal();
  renderBagCount();
});
cartDialog.addEventListener("close", renderBagCount);
document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(`#${button.dataset.closeDialog}`).close();
  });
});
document.querySelector("#notice-close").addEventListener("click", () => {
  appNotice.hidden = true;
});
checkoutOpen.addEventListener("click", () => {
  if (getCartQuantity() === 0) return;
  checkoutForm.reset();
  checkoutForm.hidden = false;
  checkoutConfirmation.hidden = true;
  checkoutReviewContent.replaceChildren();
  appliedPromo = false;
  couponMessage.textContent = "";
  removeCouponButton.hidden = true;
  checkoutResult.hidden = true;
  renderCheckoutSummary();
  checkoutDialog.showModal();
  checkoutForm.elements.name.focus();
});
checkoutDialog.addEventListener("close", () => {
  checkoutForm.reset();
  checkoutForm.hidden = false;
  checkoutConfirmation.hidden = true;
  checkoutReviewContent.replaceChildren();
  appliedPromo = false;
  couponMessage.textContent = "";
  removeCouponButton.hidden = true;
  checkoutResult.hidden = true;
});
deliveryMethod.addEventListener("change", renderCheckoutSummary);
couponInput.addEventListener("input", () => {
  if (appliedPromo) {
    appliedPromo = false;
    removeCouponButton.hidden = true;
    renderCheckoutSummary();
  }
  couponMessage.textContent = "";
});
applyCouponButton.addEventListener("click", () => {
  const code = normalizePromoCode(couponInput.value);
  if (code !== "DEMO10") {
    appliedPromo = false;
    removeCouponButton.hidden = true;
    couponMessage.textContent = code ? "Kode tidak dikenal atau belum aktif." : "Masukkan kode promo terlebih dahulu.";
  } else {
    appliedPromo = true;
    removeCouponButton.hidden = false;
    couponMessage.textContent = "Kode demo diterapkan: potongan 10% dari subtotal. Ini bukan voucher aktif.";
  }
  renderCheckoutSummary();
});
removeCouponButton.addEventListener("click", () => {
  appliedPromo = false;
  couponInput.value = "";
  couponMessage.textContent = "Kode demo dihapus.";
  removeCouponButton.hidden = true;
  renderCheckoutSummary();
});
checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (getCartQuantity() === 0) {
    checkoutResult.textContent = "Tas belanja kosong. Tambahkan produk sebelum checkout.";
    checkoutResult.hidden = false;
  } else {
    const shipping = shippingOptions[deliveryMethod.value];
    const subtotal = getCartSubtotal();
    const discount = appliedPromo ? calculateDemoDiscount(subtotal, "DEMO10") : 0;
    const total = calculateCheckoutTotals(subtotal, shipping.fee, discount).total;
    const formData = new FormData(checkoutForm);
    const address = [
      formData.get("address"),
      `Kec. ${formData.get("district")}`,
      formData.get("city"),
      formData.get("province"),
      formData.get("postalCode"),
    ].map((part) => String(part).trim()).filter(Boolean).join(", ");
    const reviewDetails = document.createElement("dl");
    reviewDetails.className = "checkout-review-details";
    reviewDetails.append(
      createCheckoutReviewLine("Nama", String(formData.get("name"))),
      createCheckoutReviewLine("Telepon", String(formData.get("phone"))),
      createCheckoutReviewLine("Alamat", address),
      createCheckoutReviewLine("Catatan kurir", String(formData.get("deliveryNote") || "Tidak ada")),
      createCheckoutReviewLine("Pengiriman", `${shipping.name} — ${formatPrice(shipping.fee)} (${shipping.estimate}, simulasi)`),
      createCheckoutReviewLine("Voucher", appliedPromo ? "DEMO10 — potongan simulasi 10%" : "Tidak digunakan"),
      createCheckoutReviewLine("Pembayaran", `${paymentLabels[checkoutForm.elements.payment.value]} (simulasi)`),
      createCheckoutReviewLine("Total sementara", formatPrice(total)),
    );
    const itemsAndTotals = checkoutSummary.cloneNode(true);
    itemsAndTotals.removeAttribute("id");
    itemsAndTotals.removeAttribute("aria-live");
    itemsAndTotals.removeAttribute("aria-atomic");
    checkoutReviewContent.replaceChildren(itemsAndTotals, reviewDetails);
    checkoutResult.textContent = "Data valid. Periksa pratinjau checkout demo; tidak ada pesanan yang dibuat.";
    checkoutForm.hidden = true;
    checkoutConfirmation.hidden = false;
    checkoutConfirmation.focus();
  }
  checkoutResult.hidden = false;
});
document.querySelector("#edit-checkout").addEventListener("click", () => {
  checkoutConfirmation.hidden = true;
  checkoutReviewContent.replaceChildren();
  checkoutForm.hidden = false;
  checkoutResult.hidden = true;
  checkoutForm.elements.name.focus();
});
checkoutForm.addEventListener("reset", () => {
  phoneInput.setCustomValidity("");
});
checkoutForm.addEventListener("input", () => {
  checkoutResult.hidden = true;
});
checkoutForm.addEventListener("change", () => {
  checkoutResult.hidden = true;
});
phoneInput.addEventListener("input", () => {
  const digitCount = phoneInput.value.replace(/\D/g, "").length;
  phoneInput.setCustomValidity(digitCount < 8 || digitCount > 15 ? "Masukkan nomor telepon dengan 8 sampai 15 digit." : "");
});
document.querySelector("#reset-button").addEventListener("click", () => {
  searchInput.value = "";
  selectedCategory = "Semua";
  sortSelect.value = "featured";
  renderCategories();
  renderProducts();
  searchInput.focus();
});
newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  newsletterStatus.textContent = "Terima kasih sudah mencoba! Ini demo, email tidak disimpan atau dikirim.";
  newsletterStatus.hidden = false;
  newsletterForm.reset();
});
newsletterEmail.addEventListener("input", () => {
  newsletterStatus.hidden = true;
  newsletterStatus.textContent = "";
});
document.querySelector("#copyright-year").textContent = String(new Date().getFullYear());
document.addEventListener("keydown", (event) => {
  const activeElement = document.activeElement;
  if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey &&
    !["INPUT", "TEXTAREA"].includes(activeElement.tagName) && !activeElement.isContentEditable) {
    event.preventDefault();
    searchInput.focus();
  }
});
window.addEventListener("scroll", syncActiveNavLink, { passive: true });
navLinks.forEach((link) => link.addEventListener("click", () => {
  navLinks.forEach((item) => item.classList.toggle("active", item === link));
}));

renderCategories();
renderProducts();
renderBagCount();
renderCart();
syncActiveNavLink();