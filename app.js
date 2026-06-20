// Application State & Controller for Lumina Luxe (Multi-Page Version)

// 1. INITIAL PRODUCT INVENTORY DATABASE
const defaultProducts = [
  {
    id: 1,
    title: "Lumina SoundWave Pro",
    category: "Tech",
    price: 299.00,
    oldPrice: 349.00,
    rating: 4.8,
    ratingCount: 128,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    description: "Immerse yourself in acoustic perfection. Featuring Hybrid Active Noise Cancelling (ANC), spatial audio tracking, custom 40mm drivers, and 45-hour battery life. Handcrafted memory foam cups provide all-day luxury.",
    stock: 8,
    colors: ["#8b5cf6", "#06b6d4", "#000000"],
    sizes: ["One Size"],
    reviews: [
      { name: "John Doe", stars: 5, date: "2026-05-14", comment: "The soundstage is wide and ANC is jaw-dropping." },
      { name: "Sarah K.", stars: 4, date: "2026-06-01", comment: "Incredibly comfortable, though slightly heavy after 6 hours." }
    ]
  },
  {
    id: 2,
    title: "AeroWatch Series X",
    category: "Tech",
    price: 199.00,
    oldPrice: 249.00,
    rating: 4.7,
    ratingCount: 94,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    description: "Sleek, minimalist health tracking. Employs a curved edge-to-edge AMOLED display, custom haptic rotor, blood-oxygen monitoring, and a premium fluorocarbon sports band. Fully water-resistant up to 50m.",
    stock: 15,
    colors: ["#ffffff", "#000000", "#ec4899"],
    sizes: ["38mm", "42mm"],
    reviews: [
      { name: "Marcus V.", stars: 5, date: "2026-04-10", comment: "Battery lasts a full week. Sleekest watch I've owned." }
    ]
  },
  {
    id: 3,
    title: "Nova ChargePad Ultra",
    category: "Tech",
    price: 49.00,
    oldPrice: 59.00,
    rating: 4.5,
    ratingCount: 61,
    image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?auto=format&fit=crop&w=600&q=80",
    description: "Magnetic wireless charging reimagined. Anodized aluminum body with a genuine full-grain leather surface. Delivers up to 15W of optimized fast charging with advanced foreign object detection.",
    stock: 22,
    colors: ["#000000", "#9ca3af"],
    sizes: ["One Size"],
    reviews: []
  },
  {
    id: 4,
    title: "Veloce Ergonomic Chair",
    category: "Lifestyle",
    price: 449.00,
    oldPrice: 499.00,
    rating: 4.9,
    ratingCount: 156,
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=600&q=80",
    description: "Engineered for elite productivity. Active lumbar support system dynamically aligns with your spine. Breathable mesh backrest, high-density molded foam cushion, and 4D adjustable armrests.",
    stock: 5,
    colors: ["#000000", "#fbbf24"],
    sizes: ["Standard", "Tall"],
    reviews: [
      { name: "David L.", stars: 5, date: "2026-05-20", comment: "My back pain has vanished completely. Worth every cent." }
    ]
  },
  {
    id: 5,
    title: "Terra Terrarium Vessel",
    category: "Home",
    price: 79.00,
    oldPrice: 99.00,
    rating: 4.2,
    ratingCount: 37,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
    description: "Bring nature indoors with architectural elegance. Handblown thick borosilicate glass set on a geometric blackened brass foundation. Perfect for succulents, moss, or air plants.",
    stock: 18,
    colors: ["#000000"],
    sizes: ["Small", "Large"],
    reviews: []
  },
  {
    id: 6,
    title: "Zenith Ambient Lamp",
    category: "Home",
    price: 129.00,
    oldPrice: 149.00,
    rating: 4.6,
    ratingCount: 78,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
    description: "Symphony of light and mood. Features smartphone control, sync-to-music options, and millions of customized color spectrums. Minimalist ring design cast in brushed graphite metal.",
    stock: 12,
    colors: ["#000000", "#9ca3af"],
    sizes: ["One Size"],
    reviews: [
      { name: "Alice P.", stars: 4, date: "2026-06-05", comment: "Superb lighting presets. App setup was slightly finicky." }
    ]
  },
  {
    id: 7,
    title: "Helix Leather Backpack",
    category: "Lifestyle",
    price: 159.00,
    oldPrice: 189.00,
    rating: 4.8,
    ratingCount: 52,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate travel companion. Crafted from full-grain water-resistant leather. Features a protective 16-inch laptop pocket, hidden passport compartment, and premium heavy-duty luggage sleeve.",
    stock: 6,
    colors: ["#000000", "#8b5cf6"],
    sizes: ["Medium", "Large"],
    reviews: []
  },
  {
    id: 8,
    title: "Solaris Smart Flask",
    category: "Home",
    price: 89.00,
    oldPrice: 109.00,
    rating: 4.4,
    ratingCount: 43,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
    description: "Self-cleaning insulated hydration. Integrated UV-C LED sanitizes the inner surface and purifies water at the touch of a button. Double-wall stainless steel keeps temperature up to 24 hours cold.",
    stock: 14,
    colors: ["#ffffff", "#000000", "#06b6d4"],
    sizes: ["500ml", "750ml"],
    reviews: []
  }
];

let products = [];

// 2. COUPONS DATABASE
const coupons = {
  "LUMINA20": { type: "percent", value: 20 },
  "WELCOME10": { type: "percent", value: 10 },
  "FREESHIP": { type: "shipping", value: 15 }
};

// 3. APPLICATION STATE STORE
const defaultState = {
  cart: [],
  wishlist: [],
  appliedCoupon: null,
  activeTheme: "dark",
  filters: {
    search: "",
    category: "All",
    maxPrice: 1000,
    minRating: 0,
    sort: "popular"
  },
  userProfile: {
    name: "Aria Vance",
    email: "aria.vance@luminaluxe.com",
    address: "4428 Neon Heights Ave, Penthouse A",
    city: "New Angeles",
    zip: "90210",
    points: 1240
  },
  orders: [
    { id: "LL-9482", date: "2026-05-18", itemsCount: 2, total: 348.00, status: "Delivered" },
    { id: "LL-5182", date: "2026-06-02", itemsCount: 1, total: 199.00, status: "Shipped" }
  ]
};

let state = JSON.parse(JSON.stringify(defaultState));

// 4. LOCALSTORAGE STATE SYNCHRONIZATION ENGINE
function initGlobalState() {
  // Products DB
  const storedProducts = localStorage.getItem("lumina-products");
  if (storedProducts) {
    products = JSON.parse(storedProducts);
  } else {
    products = JSON.parse(JSON.stringify(defaultProducts));
    saveProductsState();
  }

  // Profile
  const storedProfile = localStorage.getItem("lumina-profile");
  if (storedProfile) {
    state.userProfile = JSON.parse(storedProfile);
  } else {
    saveProfileState();
  }

  // Cart
  const storedCart = localStorage.getItem("lumina-cart");
  if (storedCart) {
    state.cart = JSON.parse(storedCart);
  } else {
    saveCartState();
  }

  // Wishlist
  const storedWishlist = localStorage.getItem("lumina-wishlist");
  if (storedWishlist) {
    state.wishlist = JSON.parse(storedWishlist);
  } else {
    saveWishlistState();
  }

  // Orders
  const storedOrders = localStorage.getItem("lumina-orders");
  if (storedOrders) {
    state.orders = JSON.parse(storedOrders);
  } else {
    saveOrdersState();
  }

  // Active theme
  const storedTheme = localStorage.getItem("lumina-theme");
  if (storedTheme) {
    state.activeTheme = storedTheme;
  }
}

function saveProductsState() {
  localStorage.setItem("lumina-products", JSON.stringify(products));
}
function saveProfileState() {
  localStorage.setItem("lumina-profile", JSON.stringify(state.userProfile));
}
function saveCartState() {
  localStorage.setItem("lumina-cart", JSON.stringify(state.cart));
}
function saveWishlistState() {
  localStorage.setItem("lumina-wishlist", JSON.stringify(state.wishlist));
}
function saveOrdersState() {
  localStorage.setItem("lumina-orders", JSON.stringify(state.orders));
}

// 5. GLOBAL DOM SELECTORS (PAGE GUARDS APPLIED)
let DOM = {};
function initSelectors() {
  DOM = {
    body: document.body,
    themeToggle: document.getElementById("themeToggle"),
    brandLogo: document.getElementById("brandLogo"),
    navCatalogBtn: document.getElementById("navCatalogBtn"),
    navProfileBtn: document.getElementById("navProfileBtn"),
    navSellerBtn: document.getElementById("navSellerBtn"),
    
    // Global Drawers
    cartTriggerBtn: document.getElementById("cartTriggerBtn"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    cartDrawer: document.getElementById("cartDrawer"),
    cartBackdrop: document.getElementById("cartBackdrop"),
    cartCountBadge: document.getElementById("cartCountBadge"),
    cartDrawerContent: document.getElementById("cartDrawerContent"),
    couponInput: document.getElementById("couponInput"),
    applyCouponBtn: document.getElementById("applyCouponBtn"),
    couponFeedback: document.getElementById("couponFeedback"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    discountRow: document.getElementById("discountRow"),
    cartDiscount: document.getElementById("cartDiscount"),
    cartShipping: document.getElementById("cartShipping"),
    cartTotal: document.getElementById("cartTotal"),
    checkoutBtn: document.getElementById("checkoutBtn"),
    
    wishlistTriggerBtn: document.getElementById("wishlistTriggerBtn"),
    closeWishlistBtn: document.getElementById("closeWishlistBtn"),
    wishlistDrawer: document.getElementById("wishlistDrawer"),
    wishlistBackdrop: document.getElementById("wishlistBackdrop"),
    wishlistCountBadge: document.getElementById("wishlistCountBadge"),
    wishlistDrawerContent: document.getElementById("wishlistDrawerContent"),
    
    // Checkout Modal
    checkoutModal: document.getElementById("checkoutModal") ? new bootstrap.Modal(document.getElementById("checkoutModal")) : null,
    checkoutWizardForm: document.getElementById("checkoutWizardForm"),
    checkoutStep1: document.getElementById("checkoutStep1"),
    checkoutStep2: document.getElementById("checkoutStep2"),
    checkoutStep3: document.getElementById("checkoutStep3"),
    checkoutStep1Dot: document.getElementById("checkoutStep1Dot"),
    checkoutStep2Dot: document.getElementById("checkoutStep2Dot"),
    checkoutStep3Dot: document.getElementById("checkoutStep3Dot"),
    step1NextBtn: document.getElementById("step1NextBtn"),
    step2BackBtn: document.getElementById("step2BackBtn"),
    step2NextBtn: document.getElementById("step2NextBtn"),
    step3BackBtn: document.getElementById("step3BackBtn"),
    step3SubmitBtn: document.getElementById("step3SubmitBtn"),
    checkoutReviewSummary: document.getElementById("checkoutReviewSummary"),
    checkoutSuccessScreen: document.getElementById("checkoutSuccessScreen"),
    successOrderDetails: document.getElementById("successOrderDetails"),
    successHomeBtn: document.getElementById("successHomeBtn"),
    closeCheckoutModalX: document.getElementById("closeCheckoutModalX"),
    
    // Checkout inputs
    checkName: document.getElementById("checkName"),
    checkEmail: document.getElementById("checkEmail"),
    checkAddress: document.getElementById("checkAddress"),
    checkCity: document.getElementById("checkCity"),
    checkZip: document.getElementById("checkZip"),
    
    // Credit Card UI
    creditCardContainer: document.getElementById("creditCardContainer"),
    ccNumInput: document.getElementById("ccNumInput"),
    ccNameInput: document.getElementById("ccNameInput"),
    ccExpInput: document.getElementById("ccExpInput"),
    ccCvvInput: document.getElementById("ccCvvInput"),
    ccFrontNumber: document.getElementById("ccFrontNumber"),
    ccFrontName: document.getElementById("ccFrontName"),
    ccFrontExpiry: document.getElementById("ccFrontExpiry"),
    ccBackCvv: document.getElementById("ccBackCvv"),
    
    // Toast Container
    toastContainer: document.getElementById("toastContainer"),
    
    // Catalog View Elements (Catalog Page Only)
    catalogSearchInput: document.getElementById("catalogSearchInput"),
    categoryFilterContainer: document.getElementById("categoryFilterContainer"),
    categoryPillContainer: document.getElementById("categoryPillContainer"),
    priceRangeInput: document.getElementById("priceRangeInput"),
    priceRangeLabel: document.getElementById("priceRangeLabel"),
    sortSelect: document.getElementById("sortSelect"),
    catalogGrid: document.getElementById("catalogGrid"),
    emptyCatalogState: document.getElementById("emptyCatalogState"),
    catalogResultCount: document.getElementById("catalogResultCount"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    
    // Profile View Elements (Profile Page Only)
    profileCardName: document.getElementById("profileCardName"),
    profileRewardPoints: document.getElementById("profileRewardPoints"),
    profileForm: document.getElementById("profileForm"),
    profName: document.getElementById("profName"),
    profEmail: document.getElementById("profEmail"),
    profAddress: document.getElementById("profAddress"),
    profCity: document.getElementById("profCity"),
    profZip: document.getElementById("profZip"),
    profileOrderHistory: document.getElementById("profileOrderHistory"),
    
    // Seller Hub View Elements (Seller Page Only)
    addProductForm: document.getElementById("addProductForm"),
    prodTitle: document.getElementById("prodTitle"),
    prodCategory: document.getElementById("prodCategory"),
    prodPrice: document.getElementById("prodPrice"),
    prodOldPrice: document.getElementById("prodOldPrice"),
    prodStock: document.getElementById("prodStock"),
    prodImage: document.getElementById("prodImage"),
    prodDesc: document.getElementById("prodDesc"),
    adminTotalProducts: document.getElementById("adminTotalProducts"),
    adminInventoryList: document.getElementById("adminInventoryList")
  };
}

// 6. MAIN CONTROLLER INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  initGlobalState();
  initSelectors();
  initTheme();
  
  // Set active navbar state depending on page ID
  setActiveNavbarTab();
  
  // Render Globals
  updateCartBadges();
  updateWishlistBadges();
  renderCartDrawer();
  renderWishlistDrawer();
  
  // Setup standard global event listeners
  setupGlobalEventListeners();

  // Run page specific modules
  if (DOM.body.id === "catalog-page") {
    initCatalogPage();
  } else if (DOM.body.id === "detail-page") {
    initDetailPage();
  } else if (DOM.body.id === "profile-page") {
    initProfilePage();
  } else if (DOM.body.id === "seller-page") {
    initSellerPage();
  }
  
  // Trigger Intersection Scroll reveals
  initScrollReveal();

  // Smooth slide out load transition
  hidePageTransition();
});

// Set active navigation page helper
function setActiveNavbarTab() {
  if (!DOM.navCatalogBtn || !DOM.navProfileBtn || !DOM.navSellerBtn) return;
  DOM.navCatalogBtn.classList.remove("active");
  DOM.navProfileBtn.classList.remove("active");
  DOM.navSellerBtn.classList.remove("active");
  
  if (DOM.body.id === "catalog-page" || DOM.body.id === "detail-page") {
    DOM.navCatalogBtn.classList.add("active");
  } else if (DOM.body.id === "profile-page") {
    DOM.navProfileBtn.classList.add("active");
  } else if (DOM.body.id === "seller-page") {
    DOM.navSellerBtn.classList.add("active");
  }
}

// 7. PAGE WIPES / TRANSITIONS ENGINE
function navigateToPage(url) {
  const overlay = document.getElementById("pageTransitionOverlay");
  if (overlay) {
    overlay.classList.remove("hidden");
    overlay.classList.add("animating-out");
    setTimeout(() => {
      window.location.href = url;
    }, 550);
  } else {
    window.location.href = url;
  }
}

function hidePageTransition() {
  const overlay = document.getElementById("pageTransitionOverlay");
  if (overlay) {
    setTimeout(() => {
      overlay.classList.add("hidden");
      overlay.classList.remove("animating-out");
    }, 350);
  }
}

// 8. THEME ENGINE
function initTheme() {
  document.documentElement.setAttribute("data-theme", state.activeTheme);
  if (!DOM.themeToggle) return;
  const icon = DOM.themeToggle.querySelector("i");
  if (!icon) return;
  if (state.activeTheme === "light") {
    icon.className = "fa-solid fa-sun text-warning";
  } else {
    icon.className = "fa-solid fa-moon text-primary";
  }
}

function toggleTheme() {
  state.activeTheme = state.activeTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.activeTheme);
  localStorage.setItem("lumina-theme", state.activeTheme);
  
  if (!DOM.themeToggle) return;
  const icon = DOM.themeToggle.querySelector("i");
  
  DOM.themeToggle.classList.add("animate__animated", "animate__rotateIn");
  setTimeout(() => DOM.themeToggle.classList.remove("animate__animated", "animate__rotateIn"), 500);

  if (state.activeTheme === "light") {
    if (icon) icon.className = "fa-solid fa-sun text-warning";
    showToast("Switched to Elegant Light Mode", "info");
  } else {
    if (icon) icon.className = "fa-solid fa-moon text-primary";
    showToast("Switched to Tech Dark Mode", "success");
  }
  
  // Dispatch custom event to let details or other items react if needed
  window.dispatchEvent(new Event("themechanged"));
}

// 9. TOAST NOTIFICATIONS CONTROLLER
function showToast(message, type = "success") {
  if (!DOM.toastContainer) return;
  const toast = document.createElement("div");
  toast.className = `custom-toast ${type}`;
  
  let icon = '<i class="fa-solid fa-check-circle fs-5"></i>';
  if (type === "info") icon = '<i class="fa-solid fa-circle-info fs-5"></i>';
  if (type === "danger") icon = '<i class="fa-solid fa-triangle-exclamation fs-5"></i>';
  
  toast.innerHTML = `
    ${icon}
    <div class="fw-semibold small">${message}</div>
  `;
  
  DOM.toastContainer.appendChild(toast);
  setTimeout(() => toast.classList.add("active"), 10);
  
  setTimeout(() => {
    toast.classList.remove("active");
    setTimeout(() => toast.remove(), 600);
  }, 3500);
}

// 10. SCROLL REVEAL TRIGGERS
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const revealOnScroll = () => {
    reveals.forEach(el => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      const elementVisible = 100;
      if (elementTop < windowHeight - elementVisible) {
        el.classList.add("revealed");
      }
    });
  };
  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
}

// 11. CATALOG MODULE (INDEX PAGE ONLY)
function initCatalogPage() {
  renderCategoryFilters();
  renderCatalog();
  
  // Search
  if (DOM.catalogSearchInput) {
    DOM.catalogSearchInput.addEventListener("input", (e) => {
      state.filters.search = e.target.value;
      renderCatalog();
    });
  }
  
  // Price Range slider
  if (DOM.priceRangeInput) {
    DOM.priceRangeInput.addEventListener("input", (e) => {
      const val = parseInt(e.target.value);
      if (DOM.priceRangeLabel) DOM.priceRangeLabel.textContent = `$${val}`;
      state.filters.maxPrice = val;
      renderCatalog();
    });
  }
  
  // Rating filter
  document.querySelectorAll("input[name='ratingFilter']").forEach(radio => {
    radio.addEventListener("change", (e) => {
      state.filters.minRating = parseInt(e.target.value);
      renderCatalog();
    });
  });
  
  // Sorting select option
  if (DOM.sortSelect) {
    DOM.sortSelect.addEventListener("change", (e) => {
      state.filters.sort = e.target.value;
      renderCatalog();
    });
  }
  
  // Reset filters button
  if (DOM.resetFiltersBtn) {
    DOM.resetFiltersBtn.addEventListener("click", () => {
      if (DOM.catalogSearchInput) DOM.catalogSearchInput.value = "";
      if (DOM.priceRangeInput) {
        DOM.priceRangeInput.value = "1000";
        if (DOM.priceRangeLabel) DOM.priceRangeLabel.textContent = "$1000";
      }
      const rateAllEl = document.getElementById("rateAll");
      if (rateAllEl) rateAllEl.checked = true;
      if (DOM.sortSelect) DOM.sortSelect.value = "popular";
      
      document.querySelectorAll(".category-pill").forEach(p => {
        if (p.dataset.category === "All") p.classList.add("active");
        else p.classList.remove("active");
      });
      
      const radioAll = document.getElementById("cat-All");
      if (radioAll) radioAll.checked = true;
      
      state.filters = {
        search: "",
        category: "All",
        maxPrice: 1000,
        minRating: 0,
        sort: "popular"
      };
      renderCatalog();
      showToast("Filters reset to default", "info");
    });
  }

  // Learn more button jumps to catalog list
  const learnMoreBtn = document.getElementById("heroLearnMoreBtn");
  if (learnMoreBtn) {
    learnMoreBtn.addEventListener("click", () => {
      const target = document.getElementById("productsCatalog");
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

function renderCategoryFilters() {
  if (!DOM.categoryFilterContainer || !DOM.categoryPillContainer) return;
  const categories = ["All", "Tech", "Home", "Lifestyle"];
  
  DOM.categoryFilterContainer.innerHTML = categories.map(cat => `
    <div class="form-check">
      <input class="form-check-input category-filter-radio" type="radio" name="categoryFilter" id="cat-${cat}" value="${cat}" ${cat === "All" ? "checked" : ""}>
      <label class="form-check-label small" for="cat-${cat}">${cat}</label>
    </div>
  `).join("");
  
  DOM.categoryPillContainer.innerHTML = categories.map(cat => `
    <span class="category-pill ${cat === "All" ? "active" : ""}" data-category="${cat}">${cat}</span>
  `).join("");
  
  // Category pills event bindings
  document.querySelectorAll(".category-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".category-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      
      const cat = pill.dataset.category;
      const radio = document.getElementById(`cat-${cat}`);
      if (radio) radio.checked = true;
      
      state.filters.category = cat;
      renderCatalog();
    });
  });
  
  // Category radio buttons event bindings
  document.querySelectorAll(".category-filter-radio").forEach(radio => {
    radio.addEventListener("change", (e) => {
      const cat = e.target.value;
      document.querySelectorAll(".category-pill").forEach(p => {
        if (p.dataset.category === cat) p.classList.add("active");
        else p.classList.remove("active");
      });
      state.filters.category = cat;
      renderCatalog();
    });
  });
}

function renderCatalog() {
  if (!DOM.catalogGrid) return;
  DOM.catalogGrid.innerHTML = "";
  
  let filtered = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(state.filters.search.toLowerCase()) || 
                          p.description.toLowerCase().includes(state.filters.search.toLowerCase());
    const matchesCategory = state.filters.category === "All" || p.category === state.filters.category;
    const matchesPrice = p.price <= state.filters.maxPrice;
    const matchesRating = p.rating >= state.filters.minRating;
    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });
  
  if (DOM.catalogResultCount) {
    DOM.catalogResultCount.textContent = `Found ${filtered.length} elegant items`;
  }
  
  if (filtered.length === 0) {
    if (DOM.emptyCatalogState) DOM.emptyCatalogState.classList.remove("d-none");
    DOM.catalogGrid.classList.add("d-none");
    return;
  } else {
    if (DOM.emptyCatalogState) DOM.emptyCatalogState.classList.add("d-none");
    DOM.catalogGrid.classList.remove("d-none");
  }
  
  // Sort
  if (state.filters.sort === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.filters.sort === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.filters.sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    filtered.sort((a, b) => a.id - b.id);
  }
  
  // Cards Inject
  filtered.forEach(p => {
    const cardCol = document.createElement("div");
    cardCol.className = "col animate__animated animate__fadeInUp reveal";
    
    const isWishlisted = state.wishlist.includes(p.id);
    const wishlistClass = isWishlisted ? "fa-solid fa-heart active" : "fa-regular fa-heart";
    const discount = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
    
    cardCol.innerHTML = `
      <div class="card glass-panel product-card h-100" data-id="${p.id}" style="cursor: pointer;">
        <div class="product-img-wrapper">
          ${discount > 0 ? `<span class="product-badge bg-danger">-${discount}% OFF</span>` : ""}
          <img src="${p.image}" class="product-img" alt="${p.title}">
          <button class="wishlist-btn-trigger" data-id="${p.id}" title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
            <i class="${wishlistClass}"></i>
          </button>
        </div>
        <div class="product-details-body">
          <span class="text-uppercase small text-muted fw-bold mb-1">${p.category}</span>
          <h5 class="product-title text-truncate font-display">${p.title}</h5>
          
          <div class="d-flex align-items-center mb-3">
            <div class="rating-stars me-2">
              ${renderStars(p.rating)}
            </div>
            <span class="small text-muted">(${p.ratingCount})</span>
          </div>
          
          <div class="d-flex align-items-center justify-content-between mt-auto">
            <div class="d-flex align-items-baseline">
              <span class="product-price">$${p.price.toFixed(2)}</span>
              ${p.oldPrice ? `<span class="product-old-price">$${p.oldPrice.toFixed(2)}</span>` : ""}
            </div>
            ${p.stock > 0 ? 
              `<button class="btn btn-sm btn-premium add-to-cart-quick" data-id="${p.id}"><i class="fa-solid fa-plus"></i> Cart</button>` : 
              `<span class="badge bg-secondary p-2">SOLD OUT</span>`
            }
          </div>
        </div>
      </div>
    `;
    
    // Card redirect
    cardCol.querySelector(".card").addEventListener("click", (e) => {
      if (!e.target.closest(".wishlist-btn-trigger") && !e.target.closest(".add-to-cart-quick")) {
        navigateToPage(`product-detail.html?id=${p.id}`);
      }
    });
    
    DOM.catalogGrid.appendChild(cardCol);
  });
  
  // Bind quick add buttons
  document.querySelectorAll(".add-to-cart-quick").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      addToCart(id);
    });
  });
  
  // Bind wishlist triggers
  document.querySelectorAll(".wishlist-btn-trigger").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      toggleWishlist(id);
      
      const icon = btn.querySelector("i");
      const isSaved = state.wishlist.includes(id);
      icon.className = isSaved ? "fa-solid fa-heart active" : "fa-regular fa-heart";
    });
  });
}

function renderStars(rating) {
  let starsHTML = "";
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  for (let i = 1; i <= 5; i++) {
    if (i <= full) {
      starsHTML += '<i class="fa-solid fa-star"></i>';
    } else if (i === full + 1 && half) {
      starsHTML += '<i class="fa-solid fa-star-half-stroke"></i>';
    } else {
      starsHTML += '<i class="fa-regular fa-star"></i>';
    }
  }
  return starsHTML;
}

// 12. DEDICATED PRODUCT DETAIL MODULE (PRODUCT DETAIL PAGE ONLY)
function initDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const prodId = parseInt(params.get("id")) || 1;
  const prod = products.find(p => p.id === prodId);
  
  const container = document.getElementById("detailProductContainer");
  if (!container || !prod) {
    if (container) {
      container.innerHTML = `
        <div class="text-center py-5">
          <i class="fa-solid fa-triangle-exclamation display-2 text-danger mb-4"></i>
          <h2 class="font-display">Product Not Found</h2>
          <p class="text-muted">The luxury accessory you seek does not exist or has been removed from catalog.</p>
          <a href="index.html" class="btn btn-premium mt-3"><i class="fa-solid fa-arrow-left me-2"></i>Return to Catalog</a>
        </div>
      `;
    }
    return;
  }
  
  const isWishlisted = state.wishlist.includes(prod.id);
  const wishlistText = isWishlisted ? '<i class="fa-solid fa-heart me-2 text-danger"></i>Saved' : '<i class="fa-regular fa-heart me-2"></i>Wishlist';
  
  const images = [
    prod.image,
    prod.image + "&blur=2",
    prod.image + "&sat=-80"
  ];
  
  container.innerHTML = `
    <div class="row g-5">
      <!-- Media Showcase Gallery -->
      <div class="col-lg-6 reveal">
        <div class="product-img-wrapper rounded-4 border border-secondary" style="overflow: hidden; height: 450px;" id="detailZoomContainer">
          <img src="${prod.image}" class="w-100 h-100" id="detailMainImg" style="object-fit: cover; transition: transform 0.1s ease-out; transform-origin: center;">
        </div>
        <div class="product-detail-thumbs justify-content-center mt-3">
          ${images.map((img, i) => `
            <img src="${img}" class="thumb-img ${i === 0 ? 'active' : ''}" data-index="${i}" alt="Thumbnail">
          `).join("")}
        </div>
      </div>
      
      <!-- Content Details -->
      <div class="col-lg-6 text-start reveal">
        <span class="badge bg-secondary mb-3 py-2 px-3 border border-secondary text-uppercase tracking-wider">${prod.category}</span>
        <h1 class="font-display mb-2 display-5">${prod.title}</h1>
        
        <div class="d-flex align-items-center mb-4">
          <div class="rating-stars me-2 fs-5">
            ${renderStars(prod.rating)}
          </div>
          <span class="small text-muted">(${prod.ratingCount} Customer reviews)</span>
        </div>
        
        <div class="mb-4 d-flex align-items-baseline">
          <span class="display-6 fw-extrabold text-primary" style="color: var(--color-primary) !important;">$${prod.price.toFixed(2)}</span>
          ${prod.oldPrice ? `<span class="fs-5 text-decoration-line-through text-muted ms-3">$${prod.oldPrice.toFixed(2)}</span>` : ""}
        </div>
        
        <p class="text-muted fs-5 mb-4 leading-relaxed">${prod.description}</p>
        
        <!-- Color selects -->
        <div class="mb-4">
          <h6 class="small fw-bold text-uppercase text-muted mb-2">Select Color</h6>
          <div class="d-flex gap-2">
            ${prod.colors.map((color, idx) => `
              <label class="color-select-btn" style="cursor:pointer;">
                <input type="radio" name="detailColor" value="${color}" class="d-none" ${idx === 0 ? 'checked' : ''}>
                <span class="d-block rounded-circle border border-2 border-transparent" style="width: 32px; height: 32px; background: ${color}; padding:2px; box-shadow:0 0 6px rgba(0,0,0,0.3);"></span>
              </label>
            `).join("")}
          </div>
        </div>

        <!-- Size selects -->
        <div class="mb-4">
          <h6 class="small fw-bold text-uppercase text-muted mb-2">Select Size</h6>
          <div class="d-flex gap-2">
            ${prod.sizes.map((size, idx) => `
              <label class="btn btn-outline-secondary px-3 py-2 text-main size-select-btn ${idx === 0 ? 'active border-primary' : ''}" style="border-color: var(--card-border);">
                <input type="radio" name="detailSize" value="${size}" class="d-none" ${idx === 0 ? 'checked' : ''}>
                <span>${size}</span>
              </label>
            `).join("")}
          </div>
        </div>
        
        <!-- Add / Wishlist Actions -->
        <div class="row g-2 mb-4">
          <div class="col-sm-8">
            <button class="btn btn-premium w-100 py-3" id="detailAddToCartBtn" ${prod.stock === 0 ? 'disabled' : ''}>
              ${prod.stock > 0 ? '<i class="fa-solid fa-cart-shopping me-2"></i>Add to Cart' : 'SOLD OUT'}
            </button>
          </div>
          <div class="col-sm-4">
            <button class="btn btn-premium-outline w-100 py-3" id="detailWishlistBtn">
              ${wishlistText}
            </button>
          </div>
        </div>
        
        <div class="small ${prod.stock < 5 && prod.stock > 0 ? 'text-warning' : 'text-muted'} mb-4">
          <i class="fa-solid fa-circle-exclamation me-1"></i> Stock Status: <strong>${prod.stock > 0 ? `${prod.stock} items remaining` : 'Out of stock'}</strong>
        </div>
      </div>
    </div>
    
    <hr class="border-secondary opacity-25 my-5">
    
    <!-- Related items & customer reviews -->
    <div class="row g-5">
      <!-- Reviews Form & List -->
      <div class="col-lg-7 text-start reveal">
        <h3 class="font-display mb-4">Customer Reviews</h3>
        
        <!-- Write review container -->
        <div class="glass-panel p-4 rounded-4 mb-4">
          <h5 class="small fw-bold text-uppercase text-muted mb-3"><i class="fa-solid fa-pen-nib me-2"></i>Share Your Experience</h5>
          <form id="writeReviewForm">
            <div class="row g-3 mb-3">
              <div class="col-md-6">
                <input type="text" id="reviewAuthor" class="form-control bg-dark-subtle border-0 text-main py-2" placeholder="Your Name" required style="background-color: var(--bg-tertiary) !important; color: var(--text-main) !important;">
              </div>
              <div class="col-md-6 d-flex align-items-center gap-2">
                <span class="small text-muted">Rating:</span>
                <div class="review-stars-input text-warning cursor-pointer fs-4">
                  <i class="fa-solid fa-star write-star" data-rating="1"></i>
                  <i class="fa-solid fa-star write-star" data-rating="2"></i>
                  <i class="fa-solid fa-star write-star" data-rating="3"></i>
                  <i class="fa-solid fa-star write-star" data-rating="4"></i>
                  <i class="fa-solid fa-star write-star" data-rating="5"></i>
                </div>
                <input type="hidden" id="reviewRatingVal" value="5">
              </div>
            </div>
            <div class="mb-3">
              <textarea id="reviewComment" rows="3" class="form-control bg-dark-subtle border-0 text-main py-2" placeholder="Tell other customers about design aesthetics, comfort, materials..." required style="background-color: var(--bg-tertiary) !important; color: var(--text-main) !important;"></textarea>
            </div>
            <button type="submit" class="btn btn-premium px-4"><i class="fa-solid fa-paper-plane me-2"></i>Publish Review</button>
          </form>
        </div>
        
        <!-- Render Reviews -->
        <div class="d-flex flex-column gap-3" id="productReviewsContainer">
          ${prod.reviews.length === 0 ? `
            <p class="text-muted fs-5">Be the first to review this product!</p>
          ` : prod.reviews.map(rev => `
            <div class="p-4 rounded-4 animate__animated animate__fadeInUp" style="background: var(--bg-tertiary); border: 1px solid var(--card-border);">
              <div class="d-flex justify-content-between mb-2">
                <strong>${rev.name}</strong>
                <span class="small text-muted">${rev.date}</span>
              </div>
              <div class="rating-stars mb-2 fs-6">${renderStars(rev.stars)}</div>
              <p class="mb-0 text-muted small">${rev.comment}</p>
            </div>
          `).join("")}
        </div>
      </div>
      
      <!-- Related items side panel -->
      <div class="col-lg-5 text-start reveal">
        <h3 class="font-display mb-4">Related Luxury</h3>
        <div class="row row-cols-1 g-4" id="relatedProductsGrid">
          <!-- Dynamically populated related list -->
        </div>
      </div>
    </div>
  `;
  
  // Highlight borders of active radio buttons
  document.querySelectorAll("input[name='detailColor']").forEach(input => {
    input.addEventListener("change", (e) => {
      document.querySelectorAll("input[name='detailColor']").forEach(inp => {
        inp.nextElementSibling.classList.remove("border-primary");
        inp.nextElementSibling.classList.add("border-transparent");
      });
      e.target.nextElementSibling.classList.add("border-primary");
      e.target.nextElementSibling.classList.remove("border-transparent");
    });
  });

  // Size selections
  document.querySelectorAll(".size-select-btn").forEach(label => {
    label.addEventListener("click", () => {
      document.querySelectorAll(".size-select-btn").forEach(lbl => {
        lbl.classList.remove("active", "border-primary");
      });
      label.classList.add("active", "border-primary");
    });
  });

  // Hover Zoom magnify
  const zoomContainer = document.getElementById("detailZoomContainer");
  const mainImg = document.getElementById("detailMainImg");
  if (zoomContainer && mainImg) {
    zoomContainer.addEventListener("mousemove", (e) => {
      const rect = zoomContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      mainImg.style.transformOrigin = `${(x / rect.width) * 100}% ${(y / rect.height) * 100}%`;
      mainImg.style.transform = "scale(1.8)";
    });
    
    zoomContainer.addEventListener("mouseleave", () => {
      mainImg.style.transform = "scale(1)";
    });
  }

  // Thumb selector triggers
  document.querySelectorAll(".thumb-img").forEach(thumb => {
    thumb.addEventListener("click", () => {
      document.querySelectorAll(".thumb-img").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
      if (mainImg) {
        mainImg.src = images[thumb.dataset.index];
        mainImg.style.transform = "scale(1)";
      }
    });
  });

  // Leave review ratings hover/click
  const starsInput = document.querySelectorAll(".write-star");
  const ratingInputVal = document.getElementById("reviewRatingVal");
  starsInput.forEach(star => {
    star.addEventListener("click", () => {
      const clickVal = parseInt(star.dataset.rating);
      if (ratingInputVal) ratingInputVal.value = clickVal;
      
      starsInput.forEach((s, idx) => {
        if (idx < clickVal) {
          s.className = "fa-solid fa-star write-star text-warning";
        } else {
          s.className = "fa-regular fa-star write-star text-warning";
        }
      });
    });
  });

  // Review Form Submit handler
  const revForm = document.getElementById("writeReviewForm");
  if (revForm) {
    revForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const author = document.getElementById("reviewAuthor").value.trim();
      const stars = parseInt(ratingInputVal.value);
      const comment = document.getElementById("reviewComment").value.trim();
      const today = new Date().toISOString().split('T')[0];
      
      const newReview = { name: author, stars, date: today, comment };
      
      prod.reviews.unshift(newReview);
      
      const totalStars = prod.reviews.reduce((acc, r) => acc + r.stars, 0);
      prod.rating = parseFloat((totalStars / prod.reviews.length).toFixed(1));
      prod.ratingCount++;
      
      // Save
      saveProductsState();
      showToast("Review submitted successfully! Thank you.", "success");
      
      // Re-init Detail View
      initDetailPage();
    });
  }

  // Add to Cart action bindings
  const addBtn = document.getElementById("detailAddToCartBtn");
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      const chosenColorEl = document.querySelector("input[name='detailColor']:checked");
      const chosenSizeEl = document.querySelector("input[name='detailSize']:checked");
      const color = chosenColorEl ? chosenColorEl.value : null;
      const size = chosenSizeEl ? chosenSizeEl.value : null;
      
      addToCart(prod.id, 1, color, size);
    });
  }

  // Add to Wishlist action bindings
  const wishBtn = document.getElementById("detailWishlistBtn");
  if (wishBtn) {
    wishBtn.addEventListener("click", () => {
      toggleWishlist(prod.id);
      
      const isSaved = state.wishlist.includes(prod.id);
      wishBtn.innerHTML = isSaved ? 
        '<i class="fa-solid fa-heart me-2 text-danger"></i>Saved' : 
        '<i class="fa-regular fa-heart me-2"></i>Wishlist';
    });
  }

  // Related products catalog grid
  renderRelatedProducts(prod);
}

function renderRelatedProducts(currentProd) {
  const relatedGrid = document.getElementById("relatedProductsGrid");
  if (!relatedGrid) return;
  
  let related = products.filter(p => p.category === currentProd.category && p.id !== currentProd.id);
  if (related.length === 0) {
    related = products.filter(p => p.id !== currentProd.id);
  }
  related = related.slice(0, 3);
  
  relatedGrid.innerHTML = related.map(p => {
    const isWishlisted = state.wishlist.includes(p.id);
    const wishlistClass = isWishlisted ? "fa-solid fa-heart active" : "fa-regular fa-heart";
    const discount = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
    
    return `
      <div class="col">
        <div class="card glass-panel product-card h-100" data-id="${p.id}" style="cursor: pointer;">
          <div class="product-img-wrapper" style="height: 180px;">
            ${discount > 0 ? `<span class="product-badge bg-danger">-${discount}% OFF</span>` : ""}
            <img src="${p.image}" class="product-img" alt="${p.title}">
            <button class="wishlist-btn-trigger" data-id="${p.id}" title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
              <i class="${wishlistClass}"></i>
            </button>
          </div>
          <div class="product-details-body p-3">
            <span class="text-uppercase small text-muted fw-bold mb-1" style="font-size:0.65rem;">${p.category}</span>
            <h6 class="product-title text-truncate font-display mb-2">${p.title}</h6>
            <div class="d-flex align-items-center justify-content-between mt-auto">
              <span class="product-price fs-6">$${p.price.toFixed(2)}</span>
              ${p.stock > 0 ? 
                `<button class="btn btn-sm btn-premium py-1 px-2 add-to-cart-quick" data-id="${p.id}" style="font-size:0.75rem;"><i class="fa-solid fa-plus"></i></button>` : 
                `<span class="badge bg-secondary p-1" style="font-size:0.6rem;">SOLD OUT</span>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Card click navigations
  relatedGrid.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (!e.target.closest(".wishlist-btn-trigger") && !e.target.closest(".add-to-cart-quick")) {
        navigateToPage(`product-detail.html?id=${card.dataset.id}`);
      }
    });
  });

  // Wishlist clicks
  relatedGrid.querySelectorAll(".wishlist-btn-trigger").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      toggleWishlist(id);
      
      const icon = btn.querySelector("i");
      const isSaved = state.wishlist.includes(id);
      icon.className = isSaved ? "fa-solid fa-heart active" : "fa-regular fa-heart";
    });
  });

  // Quick adds
  relatedGrid.querySelectorAll(".add-to-cart-quick").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(parseInt(btn.dataset.id));
    });
  });
}

// 13. CART ENGINE
function addToCart(productId, qty = 1, color = null, size = null) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;
  
  if (prod.stock < qty) {
    showToast(`Insufficient stock! Only ${prod.stock} items remaining.`, "danger");
    return;
  }
  
  const chosenColor = color || prod.colors[0];
  const chosenSize = size || prod.sizes[0];
  
  const existingIndex = state.cart.findIndex(item => 
    item.productId === productId && 
    item.color === chosenColor && 
    item.size === chosenSize
  );
  
  if (existingIndex > -1) {
    const newQty = state.cart[existingIndex].quantity + qty;
    if (newQty > prod.stock) {
      showToast(`Cannot add more. Limit of ${prod.stock} stock reached.`, "danger");
      return;
    }
    state.cart[existingIndex].quantity = newQty;
  } else {
    state.cart.push({
      productId,
      quantity: qty,
      color: chosenColor,
      size: chosenSize
    });
  }
  
  saveCartState();
  showToast(`Added ${prod.title} to your Cart!`, "success");
  
  updateCartBadges();
  renderCartDrawer();
  openCartDrawer();
}

function removeFromCart(index) {
  const item = state.cart[index];
  const prod = products.find(p => p.id === item.productId);
  state.cart.splice(index, 1);
  
  saveCartState();
  updateCartBadges();
  renderCartDrawer();
  
  if (prod) {
    showToast(`Removed ${prod.title} from Cart`, "info");
  }
}

function updateCartQuantity(index, delta) {
  const item = state.cart[index];
  const prod = products.find(p => p.id === item.productId);
  if (!prod) return;
  
  const newQty = item.quantity + delta;
  if (newQty < 1) {
    removeFromCart(index);
    return;
  }
  
  if (newQty > prod.stock) {
    showToast(`Sorry, only ${prod.stock} items available in stock.`, "danger");
    return;
  }
  
  item.quantity = newQty;
  saveCartState();
  
  updateCartBadges();
  renderCartDrawer();
}

function updateCartBadges() {
  if (!DOM.cartCountBadge || !DOM.checkoutBtn) return;
  const count = state.cart.reduce((total, item) => total + item.quantity, 0);
  if (count > 0) {
    DOM.cartCountBadge.style.display = "inline";
    DOM.cartCountBadge.textContent = count;
    DOM.checkoutBtn.removeAttribute("disabled");
  } else {
    DOM.cartCountBadge.style.display = "none";
    DOM.checkoutBtn.setAttribute("disabled", "true");
  }
}

function renderCartDrawer() {
  if (!DOM.cartDrawerContent) return;
  const content = DOM.cartDrawerContent;
  content.innerHTML = "";
  
  if (state.cart.length === 0) {
    content.innerHTML = `
      <div class="text-center py-5 text-muted h-100 d-flex flex-column justify-content-center align-items-center animate__animated animate__fadeIn">
        <i class="fa-solid fa-basket-shopping display-1 mb-3 opacity-20 text-muted"></i>
        <p class="fs-5">Your cart is feeling light.</p>
        <button class="btn btn-premium btn-sm mt-2" id="cartCloseAndShopBtn">Shop Catalog</button>
      </div>
    `;
    
    const shopBtn = document.getElementById("cartCloseAndShopBtn");
    if (shopBtn) {
      shopBtn.addEventListener("click", () => {
        closeCartDrawer();
        navigateToPage("index.html");
      });
    }
    
    if (DOM.cartSubtotal) DOM.cartSubtotal.textContent = "$0.00";
    if (DOM.discountRow) DOM.discountRow.classList.add("d-none");
    if (DOM.cartShipping) DOM.cartShipping.textContent = "$0.00";
    if (DOM.cartTotal) DOM.cartTotal.textContent = "$0.00";
    return;
  }
  
  let subtotal = 0;
  state.cart.forEach((item, index) => {
    const prod = products.find(p => p.id === item.productId);
    if (!prod) return;
    
    const cost = prod.price * item.quantity;
    subtotal += cost;
    
    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML = `
      <img src="${prod.image}" class="cart-item-img" alt="${prod.title}">
      <div class="cart-item-info text-truncate">
        <h6 class="mb-0 text-truncate font-display">${prod.title}</h6>
        <div class="small text-muted mb-1 d-flex gap-2">
          <span>Size: <strong>${item.size}</strong></span>
          <span class="d-flex align-items-center gap-1">Color: <span class="d-inline-block rounded-circle" style="width: 10px; height: 10px; background: ${item.color};"></span></span>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn dec-qty" data-index="${index}"><i class="fa-solid fa-minus"></i></button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn inc-qty" data-index="${index}"><i class="fa-solid fa-plus"></i></button>
        </div>
      </div>
      <div class="text-end">
        <button class="btn text-danger p-1 mb-2 delete-cart-item" data-index="${index}"><i class="fa-regular fa-trash-can"></i></button>
        <div class="fw-bold text-primary" style="color: var(--color-primary) !important;">$${cost.toFixed(2)}</div>
      </div>
    `;
    content.appendChild(row);
  });
  
  // Calculate Totals
  let discountVal = 0;
  let shippingVal = subtotal > 300 ? 0 : 15.00; // Free shipping threshold $300
  
  if (state.appliedCoupon) {
    if (state.appliedCoupon.type === "percent") {
      discountVal = subtotal * (state.appliedCoupon.value / 100);
    } else if (state.appliedCoupon.type === "shipping") {
      shippingVal = 0;
    }
  }
  
  const finalTotal = subtotal - discountVal + shippingVal;
  
  if (DOM.cartSubtotal) DOM.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  if (DOM.cartShipping) DOM.cartShipping.textContent = shippingVal === 0 ? "FREE" : `$${shippingVal.toFixed(2)}`;
  
  if (discountVal > 0) {
    if (DOM.discountRow) DOM.discountRow.classList.remove("d-none");
    if (DOM.cartDiscount) DOM.cartDiscount.textContent = `-$${discountVal.toFixed(2)}`;
  } else {
    if (DOM.discountRow) DOM.discountRow.classList.add("d-none");
  }
  
  if (DOM.cartTotal) DOM.cartTotal.textContent = `$${Math.max(0, finalTotal).toFixed(2)}`;
  
  // Bind events inside drawers
  document.querySelectorAll(".dec-qty").forEach(btn => {
    btn.addEventListener("click", () => updateCartQuantity(parseInt(btn.dataset.index), -1));
  });
  document.querySelectorAll(".inc-qty").forEach(btn => {
    btn.addEventListener("click", () => updateCartQuantity(parseInt(btn.dataset.index), 1));
  });
  document.querySelectorAll(".delete-cart-item").forEach(btn => {
    btn.addEventListener("click", () => removeFromCart(parseInt(btn.dataset.index)));
  });
}

function applyCouponCode() {
  if (!DOM.couponInput || !DOM.couponFeedback) return;
  const code = DOM.couponInput.value.trim().toUpperCase();
  const feedback = DOM.couponFeedback;
  
  if (!code) {
    feedback.className = "small mt-1 text-danger";
    feedback.textContent = "Please enter a valid coupon code.";
    return;
  }
  
  const discountObj = coupons[code];
  if (discountObj) {
    state.appliedCoupon = discountObj;
    feedback.className = "small mt-1 text-success animate__animated animate__pulse";
    if (discountObj.type === "percent") {
      feedback.textContent = `Success! ${discountObj.value}% discount applied.`;
    } else if (discountObj.type === "shipping") {
      feedback.textContent = `Success! Free shipping applied.`;
    }
    renderCartDrawer();
  } else {
    state.appliedCoupon = null;
    feedback.className = "small mt-1 text-danger";
    feedback.textContent = "Invalid coupon code. Try LUMINA20.";
    renderCartDrawer();
  }
}

// 14. WISHLIST SYSTEM
function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  const prod = products.find(p => p.id === productId);
  if (!prod) return;
  
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed ${prod.title} from Wishlist`, "info");
  } else {
    state.wishlist.push(productId);
    showToast(`Saved ${prod.title} to your Wishlist!`, "success");
  }
  
  saveWishlistState();
  updateWishlistBadges();
  renderWishlistDrawer();
  
  // Re-render catalog or details if we are on that page to update matching heart icons
  if (DOM.body.id === "catalog-page") {
    renderCatalog();
  }
}

function updateWishlistBadges() {
  if (!DOM.wishlistCountBadge) return;
  const count = state.wishlist.length;
  if (count > 0) {
    DOM.wishlistCountBadge.style.display = "inline";
    DOM.wishlistCountBadge.textContent = count;
  } else {
    DOM.wishlistCountBadge.style.display = "none";
  }
}

function renderWishlistDrawer() {
  if (!DOM.wishlistDrawerContent) return;
  const content = DOM.wishlistDrawerContent;
  content.innerHTML = "";
  
  if (state.wishlist.length === 0) {
    content.innerHTML = `
      <div class="text-center py-5 text-muted h-100 d-flex flex-column justify-content-center align-items-center animate__animated animate__fadeIn">
        <i class="fa-regular fa-heart display-1 mb-3 opacity-20 text-muted"></i>
        <p class="fs-5">Your wishlist is empty.</p>
      </div>
    `;
    return;
  }
  
  state.wishlist.forEach(id => {
    const prod = products.find(p => p.id === id);
    if (!prod) return;
    
    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML = `
      <img src="${prod.image}" class="cart-item-img" alt="${prod.title}">
      <div class="cart-item-info text-truncate">
        <h6 class="mb-1 text-truncate font-display">${prod.title}</h6>
        <div class="fw-bold text-primary mb-2" style="color: var(--color-primary) !important;">$${prod.price.toFixed(2)}</div>
        <button class="btn btn-sm btn-premium w-100 add-from-wishlist" data-id="${prod.id}"><i class="fa-solid fa-cart-shopping me-1"></i> Add to Cart</button>
      </div>
      <div class="text-end">
        <button class="btn text-danger p-1 remove-from-wishlist-trash" data-id="${prod.id}"><i class="fa-regular fa-trash-can"></i></button>
      </div>
    `;
    content.appendChild(row);
  });
  
  // Bind actions
  document.querySelectorAll(".add-from-wishlist").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      addToCart(id);
      toggleWishlist(id); // remove from wishlist on cart add
    });
  });
  
  document.querySelectorAll(".remove-from-wishlist-trash").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      toggleWishlist(id);
    });
  });
}

// 15. CHECKOUT FLOW WIZARD & 3D CREDIT CARD
let checkoutStep = 1;
function openCheckout() {
  checkoutStep = 1;
  if (DOM.checkoutSuccessScreen) DOM.checkoutSuccessScreen.classList.add("d-none");
  if (DOM.checkoutWizardForm) DOM.checkoutWizardForm.classList.remove("d-none");
  
  // Sync inputs with profile data
  if (DOM.checkName) DOM.checkName.value = state.userProfile.name;
  if (DOM.checkEmail) DOM.checkEmail.value = state.userProfile.email;
  if (DOM.checkAddress) DOM.checkAddress.value = state.userProfile.address;
  if (DOM.checkCity) DOM.checkCity.value = state.userProfile.city;
  if (DOM.checkZip) DOM.checkZip.value = state.userProfile.zip;
  
  updateCheckoutStepUI();
  if (DOM.checkoutModal) DOM.checkoutModal.show();
}

function updateCheckoutStepUI() {
  if (!DOM.checkoutStep1 || !DOM.checkoutStep2 || !DOM.checkoutStep3) return;
  DOM.checkoutStep1.classList.remove("active");
  DOM.checkoutStep2.classList.remove("active");
  DOM.checkoutStep3.classList.remove("active");
  
  if (DOM.checkoutStep1Dot) DOM.checkoutStep1Dot.className = "step-dot";
  if (DOM.checkoutStep2Dot) DOM.checkoutStep2Dot.className = "step-dot";
  if (DOM.checkoutStep3Dot) DOM.checkoutStep3Dot.className = "step-dot";
  
  if (checkoutStep === 1) {
    DOM.checkoutStep1.classList.add("active");
    DOM.checkoutStep1Dot.classList.add("active");
  } else if (checkoutStep === 2) {
    DOM.checkoutStep2.classList.add("active");
    DOM.checkoutStep1Dot.classList.add("completed");
    DOM.checkoutStep1Dot.innerHTML = '<i class="fa-solid fa-check"></i>';
    DOM.checkoutStep2Dot.classList.add("active");
  } else if (checkoutStep === 3) {
    DOM.checkoutStep3.classList.add("active");
    DOM.checkoutStep1Dot.classList.add("completed");
    DOM.checkoutStep1Dot.innerHTML = '<i class="fa-solid fa-check"></i>';
    DOM.checkoutStep2Dot.classList.add("completed");
    DOM.checkoutStep2Dot.innerHTML = '<i class="fa-solid fa-check"></i>';
    DOM.checkoutStep3Dot.classList.add("active");
    
    renderReviewSummary();
  }
}

function validateStep1() {
  if (DOM.checkName.value.trim() === "" || 
      DOM.checkEmail.value.trim() === "" || 
      DOM.checkAddress.value.trim() === "" || 
      DOM.checkCity.value.trim() === "" || 
      DOM.checkZip.value.trim() === "") {
    showToast("Please fill in all shipping details.", "danger");
    return false;
  }
  return true;
}

function validateStep2() {
  if (DOM.ccNumInput.value.length < 19 || 
      DOM.ccNameInput.value.trim() === "" || 
      DOM.ccExpInput.value.length < 5 || 
      DOM.ccCvvInput.value.length < 3) {
    showToast("Please enter valid, complete card payment details.", "danger");
    return false;
  }
  return true;
}

function renderReviewSummary() {
  if (!DOM.checkoutReviewSummary) return;
  let subtotal = 0;
  
  let listHTML = `<ul class="list-unstyled d-flex flex-column gap-2 mb-3">`;
  state.cart.forEach(item => {
    const prod = products.find(p => p.id === item.productId);
    if (!prod) return;
    const cost = prod.price * item.quantity;
    subtotal += cost;
    listHTML += `
      <li class="d-flex justify-content-between align-items-center small">
        <span>${prod.title} <span class="text-muted">x${item.quantity}</span></span>
        <strong class="text-main">$${cost.toFixed(2)}</strong>
      </li>
    `;
  });
  listHTML += `</ul><hr class="border-secondary opacity-25">`;
  
  let discountVal = 0;
  let shippingVal = subtotal > 300 ? 0 : 15.00;
  
  if (state.appliedCoupon) {
    if (state.appliedCoupon.type === "percent") {
      discountVal = subtotal * (state.appliedCoupon.value / 100);
    } else if (state.appliedCoupon.type === "shipping") {
      shippingVal = 0;
    }
  }
  const total = subtotal - discountVal + shippingVal;
  
  listHTML += `
    <div class="d-flex justify-content-between mb-1 small">
      <span class="text-muted">Subtotal:</span>
      <span>$${subtotal.toFixed(2)}</span>
    </div>
    ${discountVal > 0 ? `
    <div class="d-flex justify-content-between mb-1 small text-success">
      <span>Discount applied:</span>
      <span>-$${discountVal.toFixed(2)}</span>
    </div>` : ""}
    <div class="d-flex justify-content-between mb-2 small">
      <span class="text-muted">Shipping:</span>
      <span>${shippingVal === 0 ? 'FREE' : `$${shippingVal.toFixed(2)}`}</span>
    </div>
    <div class="d-flex justify-content-between fs-6 fw-bold text-primary mt-2">
      <span>Total:</span>
      <span id="wizardSummaryFinalTotal">$${total.toFixed(2)}</span>
    </div>
  `;
  
  DOM.checkoutReviewSummary.innerHTML = listHTML;
}

function setupCreditCardSync() {
  if (!DOM.ccCvvInput || !DOM.creditCardContainer) return;
  
  DOM.ccCvvInput.addEventListener("focus", () => {
    DOM.creditCardContainer.classList.add("flip");
  });
  DOM.ccCvvInput.addEventListener("blur", () => {
    DOM.creditCardContainer.classList.remove("flip");
  });
  
  DOM.ccNumInput.addEventListener("input", (e) => {
    let raw = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formatted = "";
    for (let i = 0; i < raw.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += " ";
      formatted += raw[i];
    }
    e.target.value = formatted.substring(0, 19);
    if (DOM.ccFrontNumber) DOM.ccFrontNumber.textContent = e.target.value || "•••• •••• •••• ••••";
  });
  
  DOM.ccNameInput.addEventListener("input", (e) => {
    if (DOM.ccFrontName) DOM.ccFrontName.textContent = e.target.value.toUpperCase() || "YOUR NAME";
  });
  
  DOM.ccExpInput.addEventListener("input", (e) => {
    let raw = e.target.value.replace(/\//g, '').replace(/[^0-9]/gi, '');
    let formatted = raw;
    if (raw.length > 2) {
      formatted = raw.substring(0, 2) + "/" + raw.substring(2, 4);
    }
    e.target.value = formatted.substring(0, 5);
    if (DOM.ccFrontExpiry) DOM.ccFrontExpiry.textContent = e.target.value || "MM/YY";
  });
  
  DOM.ccCvvInput.addEventListener("input", (e) => {
    let raw = e.target.value.replace(/[^0-9]/gi, '');
    e.target.value = raw.substring(0, 4);
    if (DOM.ccBackCvv) DOM.ccBackCvv.textContent = "•".repeat(e.target.value.length) || "•••";
  });
}

let confettiAnimationId = null;
function runConfetti() {
  const canvas = document.getElementById("successConfetti");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = canvas.parentElement.offsetWidth;
  canvas.height = canvas.parentElement.offsetHeight;
  
  const colors = ["#8b5cf6", "#06b6d4", "#ec4899", "#10b981", "#fbbf24"];
  const particles = [];
  
  for (let i = 0; i < 75; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2 - 20,
      r: Math.random() * 4 + 2,
      d: Math.random() * 360,
      s: Math.random() * 6 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 1,
      decay: Math.random() * 0.025 + 0.008
    });
  }
  
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;
    
    particles.forEach(p => {
      if (p.opacity > 0) {
        active = true;
        const rad = (p.d * Math.PI) / 180;
        p.x += Math.cos(rad) * p.s;
        p.y += Math.sin(rad) * p.s + 1.3; // gravity
        p.opacity -= p.decay;
        
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    
    if (active) {
      confettiAnimationId = requestAnimationFrame(draw);
    }
  }
  
  cancelAnimationFrame(confettiAnimationId);
  draw();
}

function submitCheckoutPurchase() {
  let subtotal = state.cart.reduce((total, item) => {
    const prod = products.find(p => p.id === item.productId);
    return total + (prod ? prod.price * item.quantity : 0);
  }, 0);
  
  const earnedPoints = Math.round(subtotal * 0.5);
  state.userProfile.points += earnedPoints;
  
  // Decrement stocks
  state.cart.forEach(item => {
    const prod = products.find(p => p.id === item.productId);
    if (prod) {
      prod.stock = Math.max(0, prod.stock - item.quantity);
    }
  });
  saveProductsState();
  
  // Order object
  const orderId = `LL-${Math.floor(1000 + Math.random() * 9000)}`;
  const dateStr = new Date().toISOString().split('T')[0];
  const wizardTotalEl = document.getElementById("wizardSummaryFinalTotal");
  const totalCost = wizardTotalEl ? parseFloat(wizardTotalEl.textContent.replace('$', '')) : subtotal;
  
  const newOrder = {
    id: orderId,
    date: dateStr,
    itemsCount: state.cart.length,
    total: totalCost,
    status: "Ordered"
  };
  
  state.orders.unshift(newOrder);
  saveOrdersState();
  saveProfileState();
  
  if (DOM.successOrderDetails) {
    DOM.successOrderDetails.textContent = `Thank you ${state.userProfile.name}, your order ${orderId} has been confirmed. You earned +${earnedPoints} Lumina points!`;
  }
  
  // Reset cart
  state.cart = [];
  state.appliedCoupon = null;
  if (DOM.couponInput) DOM.couponInput.value = "";
  if (DOM.couponFeedback) DOM.couponFeedback.textContent = "";
  
  saveCartState();
  updateCartBadges();
  renderCartDrawer();
  
  // Refresh page visual if we are on catalog or profile or seller page
  if (DOM.body.id === "catalog-page") {
    renderCatalog();
  } else if (DOM.body.id === "profile-page") {
    renderProfile();
  } else if (DOM.body.id === "seller-page") {
    renderInventory();
  }
  
  if (DOM.checkoutWizardForm) DOM.checkoutWizardForm.classList.add("d-none");
  if (DOM.checkoutSuccessScreen) DOM.checkoutSuccessScreen.classList.remove("d-none");
  
  setTimeout(runConfetti, 100);
}

// 16. PROFILE ACCOUNT DASHBOARD MODULE (PROFILE PAGE ONLY)
function initProfilePage() {
  renderProfile();
  
  if (DOM.profileForm) {
    DOM.profileForm.addEventListener("submit", handleProfileFormSubmit);
  }
}

function renderProfile() {
  if (DOM.profileCardName) DOM.profileCardName.textContent = state.userProfile.name;
  if (DOM.profileRewardPoints) DOM.profileRewardPoints.textContent = state.userProfile.points.toLocaleString();
  
  if (DOM.profName) DOM.profName.value = state.userProfile.name;
  if (DOM.profEmail) DOM.profEmail.value = state.userProfile.email;
  if (DOM.profAddress) DOM.profAddress.value = state.userProfile.address;
  if (DOM.profCity) DOM.profCity.value = state.userProfile.city;
  if (DOM.profZip) DOM.profZip.value = state.userProfile.zip;
  
  if (!DOM.profileOrderHistory) return;
  const historyBody = DOM.profileOrderHistory;
  historyBody.innerHTML = "";
  
  if (state.orders.length === 0) {
    historyBody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center py-4 text-muted small">No order history available.</td>
      </tr>
    `;
    return;
  }
  
  state.orders.forEach(ord => {
    let statusClass = "bg-success";
    if (ord.status === "Shipped") statusClass = "bg-warning text-dark";
    if (ord.status === "Ordered") statusClass = "bg-info text-dark";
    
    historyBody.innerHTML += `
      <tr class="border-bottom border-secondary" style="border-color: var(--card-border) !important;">
        <td class="fw-semibold text-primary" style="color: var(--color-primary) !important;">${ord.id}</td>
        <td>${ord.date}</td>
        <td>${ord.itemsCount} items</td>
        <td class="fw-bold">$${ord.total.toFixed(2)}</td>
        <td><span class="badge ${statusClass} rounded-pill font-display" style="font-size:0.75rem;">${ord.status}</span></td>
      </tr>
    `;
  });
}

function handleProfileFormSubmit(e) {
  e.preventDefault();
  
  state.userProfile.name = DOM.profName.value.trim();
  state.userProfile.email = DOM.profEmail.value.trim();
  state.userProfile.address = DOM.profAddress.value.trim();
  state.userProfile.city = DOM.profCity.value.trim();
  state.userProfile.zip = DOM.profZip.value.trim();
  
  saveProfileState();
  showToast("Profile settings saved successfully.", "success");
  renderProfile();
}

// 17. SELLER MANAGEMENT HUB MODULE (SELLER HUB ONLY)
function initSellerPage() {
  renderInventory();
  if (DOM.addProductForm) {
    DOM.addProductForm.addEventListener("submit", handleAddProductSubmit);
  }
}

function renderInventory() {
  if (!DOM.adminInventoryList) return;
  const list = DOM.adminInventoryList;
  list.innerHTML = "";
  
  if (DOM.adminTotalProducts) {
    DOM.adminTotalProducts.textContent = `${products.length} items`;
  }
  
  products.forEach(p => {
    const row = document.createElement("tr");
    row.className = "border-bottom border-secondary animate__animated animate__fadeInUp";
    row.style.borderColor = "var(--card-border)";
    
    row.innerHTML = `
      <td>
        <div class="d-flex align-items-center gap-2">
          <img src="${p.image}" class="rounded-3" style="width: 40px; height: 40px; object-fit: cover;">
          <div class="small fw-semibold text-truncate" style="max-width: 140px;" title="${p.title}">${p.title}</div>
        </div>
      </td>
      <td><span class="badge bg-secondary text-uppercase small" style="font-size:0.65rem;">${p.category}</span></td>
      <td>
        <div class="input-group input-group-sm" style="width: 90px;">
          <span class="input-group-text bg-transparent border-secondary text-muted small">$</span>
          <input type="number" class="form-control bg-transparent border-secondary text-main p-1 admin-price-input" value="${p.price.toFixed(0)}" data-id="${p.id}" style="color: var(--text-main) !important;">
        </div>
      </td>
      <td>
        <input type="number" class="form-control form-control-sm bg-transparent border-secondary text-main text-center admin-stock-input" value="${p.stock}" data-id="${p.id}" style="width: 65px; color: var(--text-main) !important;">
      </td>
      <td class="text-end">
        <div class="d-flex justify-content-end gap-1">
          <button class="btn btn-sm btn-outline-success border-0 update-inventory-row" data-id="${p.id}" title="Save updates"><i class="fa-solid fa-check"></i></button>
          <button class="btn btn-sm btn-outline-danger border-0 delete-inventory-row" data-id="${p.id}" title="Delete product"><i class="fa-regular fa-trash-can"></i></button>
        </div>
      </td>
    `;
    list.appendChild(row);
  });
  
  // Update inventory row
  document.querySelectorAll(".update-inventory-row").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const row = btn.closest("tr");
      const priceInput = row.querySelector(".admin-price-input");
      const stockInput = row.querySelector(".admin-stock-input");
      
      const newPrice = parseFloat(priceInput.value);
      const newStock = parseInt(stockInput.value);
      
      if (isNaN(newPrice) || newPrice <= 0 || isNaN(newStock) || newStock < 0) {
        showToast("Invalid price or stock value", "danger");
        return;
      }
      
      const prod = products.find(p => p.id === id);
      if (prod) {
        prod.price = newPrice;
        prod.stock = newStock;
        saveProductsState();
        showToast(`Updated ${prod.title} metrics successfully.`, "success");
        renderInventory();
      }
    });
  });

  // Delete inventory row
  document.querySelectorAll(".delete-inventory-row").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const prodIdx = products.findIndex(p => p.id === id);
      if (prodIdx > -1) {
        const title = products[prodIdx].title;
        products.splice(prodIdx, 1);
        saveProductsState();
        showToast(`Deleted product: ${title}`, "info");
        renderInventory();
      }
    });
  });
}

function handleAddProductSubmit(e) {
  e.preventDefault();
  
  const title = DOM.prodTitle.value.trim();
  const cat = DOM.prodCategory.value;
  const price = parseFloat(DOM.prodPrice.value);
  const oldPriceVal = parseFloat(DOM.prodOldPrice.value);
  const stock = parseInt(DOM.prodStock.value);
  const image = DOM.prodImage.value;
  const desc = DOM.prodDesc.value.trim();
  
  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    title,
    category: cat,
    price,
    oldPrice: isNaN(oldPriceVal) ? null : oldPriceVal,
    rating: 5.0,
    ratingCount: 0,
    image,
    description: desc,
    stock,
    colors: ["#000000", "#ffffff"],
    sizes: ["One Size"],
    reviews: []
  };
  
  products.unshift(newProduct);
  saveProductsState();
  showToast(`Successfully published ${title}!`, "success");
  
  DOM.addProductForm.reset();
  renderInventory();
}

// 18. GLOBAL DRAWERS UTILITIES
function openCartDrawer() {
  if (DOM.cartDrawer && DOM.cartBackdrop) {
    DOM.cartDrawer.classList.add("active");
    DOM.cartBackdrop.classList.add("active");
  }
  renderCartDrawer();
}

function closeCartDrawer() {
  if (DOM.cartDrawer && DOM.cartBackdrop) {
    DOM.cartDrawer.classList.remove("active");
    DOM.cartBackdrop.classList.remove("active");
  }
}

function openWishlistDrawer() {
  if (DOM.wishlistDrawer && DOM.wishlistBackdrop) {
    DOM.wishlistDrawer.classList.add("active");
    DOM.wishlistBackdrop.classList.add("active");
  }
  renderWishlistDrawer();
}

function closeWishlistDrawer() {
  if (DOM.wishlistDrawer && DOM.wishlistBackdrop) {
    DOM.wishlistDrawer.classList.remove("active");
    DOM.wishlistBackdrop.classList.remove("active");
  }
}

// 19. GLOBAL SETUP OF EVENT LISTENERS
function setupGlobalEventListeners() {
  if (DOM.themeToggle) DOM.themeToggle.addEventListener("click", toggleTheme);
  
  // Cart drawer triggers
  if (DOM.cartTriggerBtn) DOM.cartTriggerBtn.addEventListener("click", openCartDrawer);
  if (DOM.closeCartBtn) DOM.closeCartBtn.addEventListener("click", closeCartDrawer);
  if (DOM.cartBackdrop) DOM.cartBackdrop.addEventListener("click", closeCartDrawer);
  
  // Wishlist drawer triggers
  if (DOM.wishlistTriggerBtn) DOM.wishlistTriggerBtn.addEventListener("click", openWishlistDrawer);
  if (DOM.closeWishlistBtn) DOM.closeWishlistBtn.addEventListener("click", closeWishlistDrawer);
  if (DOM.wishlistBackdrop) DOM.wishlistBackdrop.addEventListener("click", closeWishlistDrawer);
  
  // Navigation Links
  if (DOM.navCatalogBtn) DOM.navCatalogBtn.addEventListener("click", (e) => { e.preventDefault(); navigateToPage("index.html"); });
  if (DOM.navProfileBtn) DOM.navProfileBtn.addEventListener("click", (e) => { e.preventDefault(); navigateToPage("profile.html"); });
  if (DOM.navSellerBtn) DOM.navSellerBtn.addEventListener("click", (e) => { e.preventDefault(); navigateToPage("seller.html"); });
  if (DOM.brandLogo) DOM.brandLogo.addEventListener("click", (e) => { e.preventDefault(); navigateToPage("index.html"); });
  
  // Coupon
  if (DOM.applyCouponBtn) DOM.applyCouponBtn.addEventListener("click", applyCouponCode);
  
  // Checkout Modal triggers
  if (DOM.checkoutBtn) {
    DOM.checkoutBtn.addEventListener("click", () => {
      closeCartDrawer();
      openCheckout();
    });
  }
  
  if (DOM.step1NextBtn) {
    DOM.step1NextBtn.addEventListener("click", () => {
      if (validateStep1()) {
        checkoutStep = 2;
        updateCheckoutStepUI();
      }
    });
  }
  
  if (DOM.step2BackBtn) DOM.step2BackBtn.addEventListener("click", () => { checkoutStep = 1; updateCheckoutStepUI(); });
  
  if (DOM.step2NextBtn) {
    DOM.step2NextBtn.addEventListener("click", () => {
      if (validateStep2()) {
        checkoutStep = 3;
        updateCheckoutStepUI();
      }
    });
  }
  
  if (DOM.step3BackBtn) DOM.step3BackBtn.addEventListener("click", () => { checkoutStep = 2; updateCheckoutStepUI(); });
  if (DOM.step3SubmitBtn) DOM.step3SubmitBtn.addEventListener("click", submitCheckoutPurchase);
  
  if (DOM.successHomeBtn) {
    DOM.successHomeBtn.addEventListener("click", () => {
      if (DOM.checkoutModal) DOM.checkoutModal.hide();
      navigateToPage("index.html");
    });
  }
  
  const chkMdl = document.getElementById("checkoutModal");
  if (chkMdl) {
    chkMdl.addEventListener("hidden.bs.modal", () => {
      if (DOM.checkoutWizardForm) DOM.checkoutWizardForm.reset();
      if (DOM.ccFrontNumber) DOM.ccFrontNumber.textContent = "•••• •••• •••• ••••";
      if (DOM.ccFrontName) DOM.ccFrontName.textContent = "YOUR NAME";
      if (DOM.ccFrontExpiry) DOM.ccFrontExpiry.textContent = "MM/YY";
      if (DOM.ccBackCvv) DOM.ccBackCvv.textContent = "•••";
      if (DOM.creditCardContainer) DOM.creditCardContainer.classList.remove("flip");
      
      if (DOM.checkoutStep1Dot) DOM.checkoutStep1Dot.innerHTML = "1";
      if (DOM.checkoutStep2Dot) DOM.checkoutStep2Dot.innerHTML = "2";
      if (DOM.checkoutStep3Dot) DOM.checkoutStep3Dot.innerHTML = "3";
    });
  }
  
  setupCreditCardSync();
}
