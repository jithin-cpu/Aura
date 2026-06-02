/* ==========================================================================
   Aura Artisan Collective - App Controller
   High Fidelity Event Handling, State Management & E-Commerce Logic
   ========================================================================== */

// --- 1. Database Definition ---
const ARTISANS = [
  {
    id: "evelyn",
    name: "Evelyn Vance",
    specialty: "Ceramics & Stoneware",
    location: "Santa Fe, New Mexico",
    quote: "“Clay remembers the touch of the hand. It carries that intimacy into the homes of those who appreciate the slower rhythms of life.”",
    bio: "Evelyn spends weeks sourcing local raw iron clays from desert basins. Throwing each vessel on her manual foot-powered wheel, she embraces natural textures, unglazed surfaces, and organic asymmetries.",
    bgImage: "./assets/images/evelyn.png" // Our gorgeous generated visual asset!
  },
  {
    id: "marcus",
    name: "Marcus Thorne",
    specialty: "Vegetable-Tanned Leather",
    location: "Chicago, Illinois",
    quote: "“A machine-stitched seam can be undone in seconds. A hand-stitched saddle seam is bound for generations.”",
    bio: "Trained under Florentine masters, Marcus utilizes heavy-grade Horween leather and thick, hand-waxed linen thread. His designs are structurally minimal and engineered to patina beautifully over decades of active use.",
    bgImage: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "clara",
    name: "Clara Lindqvist",
    specialty: "Bespoke Horology",
    location: "Oslo, Norway",
    quote: "“Time should not be measured in ticking increments of plastic, but in heavy, silent stone and perfectly balanced wheels.”",
    bio: "Clara blends precision watchmaking with industrial stone sculpture. She hand-cuts desk clock frames from Scandinavian sandstone and sources self-winding mechanical movements to elevate simple timekeeping into fine art.",
    bgImage: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "hiroshi",
    name: "Hiroshi Sato",
    specialty: "Indigo Textiles & Linens",
    location: "Kyoto, Japan",
    quote: "“The deepest indigo blue can only be coaxed through patience, fermentation, and the quiet rhythm of vintage shuttle looms.”",
    bio: "Hiroshi operates a multi-generational textile studio. Using ancient indigo fermentation vats (Hon-Aizome) and restored wooden shuttle looms, he weaves exceptionally soft organic cotton garments with rich, dimensional colors.",
    bgImage: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1200&auto=format&fit=crop"
  }
];

const PRODUCTS = [
  {
    id: 1,
    name: '"Horizon" Terra Cotta Pitcher',
    price: 85.00,
    category: "ceramics",
    artisanId: "evelyn",
    rating: 4.9,
    ratingCount: 38,
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?q=80&w=600&auto=format&fit=crop",
    description: "A gorgeous, raw-textured pitcher hand-thrown using iron-rich New Mexico clays. Features a highly textured canyon-ridge exterior with a smooth, food-safe glazed interior. Ideal for water, sake, or displaying organic flora."
  },
  {
    id: 2,
    name: '"Zenith" Speckled Matcha Bowl',
    price: 48.00,
    category: "ceramics",
    artisanId: "evelyn",
    rating: 4.8,
    ratingCount: 52,
    image: "https://images.unsplash.com/photo-1576016770956-debb63d90029?q=80&w=600&auto=format&fit=crop",
    description: "Double-glazed Japanese-style stoneware made for daily wellness rituals. The earthy surface is highlighted by dynamic mineral speckles formed naturally in high-temperature wood-firing kilns. Fits perfectly in the palms."
  },
  {
    id: 3,
    name: '"Vanguard" Shell Cordovan Wallet',
    price: 120.00,
    category: "leather",
    artisanId: "marcus",
    rating: 5.0,
    ratingCount: 45,
    image: "https://images.unsplash.com/photo-1627124357773-41319df4e9c2?q=80&w=600&auto=format&fit=crop",
    description: "An ultra-slim, hand-sewn wallet featuring Horween leather pockets. Hand-burnished glass edges and double-needle saddle stitching prevent fraying. Fits up to 8 cards and folded currency with virtually zero bulk."
  },
  {
    id: 4,
    name: '"Voyage" Full-Grain Valet Tray',
    price: 75.00,
    category: "leather",
    artisanId: "marcus",
    rating: 4.7,
    ratingCount: 29,
    image: "https://images.unsplash.com/photo-1531877025030-f7696a507727?q=80&w=600&auto=format&fit=crop",
    description: "A striking, sculptural tray for desktop essentials or jewelry. Formed from a single piece of heavy vegetable-tanned harness leather and held together by solid, machined brass corner snap buttons."
  },
  {
    id: 5,
    name: '"Chronos" Minimalist Automatic Watch',
    price: 340.00,
    category: "watches",
    artisanId: "clara",
    rating: 5.0,
    ratingCount: 16,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop",
    description: "A masterclass in restraint. Features a domed sapphire crystal, brushed surgical-grade gold alloy case, clean indices, and a 21-jewel self-winding automatic movement that charges dynamically with your movement."
  },
  {
    id: 6,
    name: '"Elysium" Sandstone Desk Clock',
    price: 165.00,
    category: "watches",
    artisanId: "clara",
    rating: 4.9,
    ratingCount: 24,
    image: "https://images.unsplash.com/photo-1508244753656-78b3617765c3?q=80&w=600&auto=format&fit=crop",
    description: "Sculpted out of a heavy, solid block of light sandstone sourced in Norway. Finished with hand-turned brass dials and powered by a silent German sweep quartz movement. Perfect on premium workspaces or mantlepieces."
  },
  {
    id: 7,
    name: '"Aki" Indigo Waffle Weave Robe',
    price: 195.00,
    category: "apparels",
    artisanId: "hiroshi",
    rating: 4.9,
    ratingCount: 42,
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=600&auto=format&fit=crop",
    description: "Woven on wooden shuttle looms using certified organic cotton. Deeply saturated with fermented Indigo leaves using natural bath immersion. Incredibly breathable waffle structure provides weightless warmth."
  },
  {
    id: 8,
    name: '"Komorebi" Merino Wool Scarf',
    price: 110.00,
    category: "apparels",
    artisanId: "hiroshi",
    rating: 4.8,
    ratingCount: 31,
    image: "https://images.unsplash.com/photo-1520635360276-79f3dbd809f6?q=80&w=600&auto=format&fit=crop",
    description: "Woven from extra-fine Australian merino wool. The unique woven structure evokes organic forest lighting (Komorebi). Extremely lightweight, soft, and finished with delicate hand-twisted fringes."
  }
];

// --- 2. Application State ---
let STATE = {
  cart: [],
  activeCategory: "all",
  activeArtisanId: "evelyn",
  searchQuery: "",
  sortOption: "default",
  checkoutStep: 1
};

// --- 3. DOM Cache ---
const DOM = {
  header: document.getElementById("site-header"),
  artisanSelectors: document.getElementById("artisan-selectors"),
  artisanDisplay: document.getElementById("artisan-display"),
  artisanBg: document.getElementById("artisan-bg"),
  artisanQuote: document.getElementById("artisan-quote"),
  artisanBio: document.getElementById("artisan-bio"),
  artisanLocation: document.getElementById("artisan-location"),
  artisanShopBtn: document.getElementById("artisan-shop-btn"),
  
  // Stats Counters
  statArtisans: document.getElementById("stat-artisans"),
  statOrders: document.getElementById("stat-orders"),
  statSatisfaction: document.getElementById("stat-satisfaction"),

  // Storefront Controls
  searchInput: document.getElementById("search-input"),
  sortSelect: document.getElementById("sort-select"),
  categoryFilters: document.getElementById("category-filters"),
  productGrid: document.getElementById("product-grid"),

  // Cart Drawer
  cartBtn: document.getElementById("cart-btn"),
  cartCountBadge: document.getElementById("cart-count"),
  cartOverlay: document.getElementById("cart-overlay"),
  cartDrawer: document.getElementById("cart-drawer"),
  cartClose: document.getElementById("cart-close"),
  cartQtyHead: document.getElementById("cart-qty-head"),
  cartItemsContainer: document.getElementById("cart-items-container"),
  cartSubtotal: document.getElementById("cart-subtotal"),
  cartTotal: document.getElementById("cart-total"),
  proceedCheckoutBtn: document.getElementById("proceed-checkout-btn"),

  // Product Modal
  productModalOverlay: document.getElementById("product-modal-overlay"),
  modalClose: document.getElementById("modal-close"),
  modalImg: document.getElementById("modal-img"),
  modalCategory: document.getElementById("modal-category"),
  modalTitle: document.getElementById("modal-title"),
  modalCreator: document.getElementById("modal-creator"),
  modalStars: document.getElementById("modal-stars"),
  modalRatingVal: document.getElementById("modal-rating-val"),
  modalPrice: document.getElementById("modal-price"),
  modalDescription: document.getElementById("modal-description"),
  modalAddToCart: document.getElementById("modal-add-to-cart"),

  // Checkout Wizard System
  checkoutModalOverlay: document.getElementById("checkout-modal-overlay"),
  checkoutClose: document.getElementById("checkout-close"),
  progressLine: document.getElementById("progress-line"),
  progressSteps: document.querySelectorAll(".progress-step"),
  step1Panel: document.getElementById("step-1-panel"),
  step2Panel: document.getElementById("step-2-panel"),
  step3Panel: document.getElementById("step-3-panel"),
  checkoutBackBtn: document.getElementById("checkout-back-btn"),
  checkoutNextBtn: document.getElementById("checkout-next-btn"),
  
  // Checkout Input Fields
  shipName: document.getElementById("ship-name"),
  shipEmail: document.getElementById("ship-email"),
  shipAddress: document.getElementById("ship-address"),
  shipCity: document.getElementById("ship-city"),
  shipZip: document.getElementById("ship-zip"),
  
  payName: document.getElementById("pay-name"),
  payNumber: document.getElementById("pay-number"),
  payExpiry: document.getElementById("pay-expiry"),
  payCvv: document.getElementById("pay-cvv"),

  // Card Simulator Display
  simCardNum: document.getElementById("sim-card-num"),
  simCardName: document.getElementById("sim-card-name"),
  simCardExpiry: document.getElementById("sim-card-expiry"),

  // Success Receipt
  receiptId: document.getElementById("receipt-id"),
  receiptEmail: document.getElementById("receipt-email"),
  receiptInvoiceItems: document.getElementById("receipt-invoice-items"),
  receiptTotal: document.getElementById("receipt-total")
};

// ==========================================================================
// Initialization & Startup Functions
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initStylesOnScroll();
  initLocalStorageCart();
  initArtisanCarousel();
  initCounters();
  renderStorefront();
  registerAllEvents();
});

// Navigation Bar Transparency & active indicator on scrolling
function initStylesOnScroll() {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      DOM.header.classList.add("scrolled");
    } else {
      DOM.header.classList.remove("scrolled");
    }
    
    // Auto-highlight nav based on scroll position
    const sections = ["hero", "artisans-section", "storefront"];
    const scrollPos = window.scrollY + 120;
    
    sections.forEach(secId => {
      const el = document.getElementById(secId);
      if (el) {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
          const targetNav = document.getElementById(`nav-${secId.replace("-section", "")}`);
          if (targetNav) targetNav.classList.add("active");
        }
      }
    });
  });
}

// Local Storage Shopping Cart Synchronizer
function initLocalStorageCart() {
  const localCart = localStorage.getItem("aura_cart");
  if (localCart) {
    try {
      STATE.cart = JSON.parse(localCart);
      updateCartUI();
    } catch (e) {
      STATE.cart = [];
    }
  }
}

function saveCartToLocalStorage() {
  localStorage.setItem("aura_cart", JSON.stringify(STATE.cart));
}

// Counters animation
function initCounters() {
  animateCounter(DOM.statArtisans, 4, 1500, "");
  animateCounter(DOM.statOrders, 842, 2000, "+");
  animateCounter(DOM.statSatisfaction, 99, 1500, "%");
}

function animateCounter(element, target, duration, suffix) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    element.innerText = Math.floor(progress * target) + suffix;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// ==========================================================================
// Artisan Showcase Carousel Mechanics
// ==========================================================================
function initArtisanCarousel() {
  DOM.artisanSelectors.innerHTML = "";
  
  ARTISANS.forEach((artisan, index) => {
    const card = document.createElement("div");
    card.className = `artisan-selector-card ${artisan.id === STATE.activeArtisanId ? "active" : ""}`;
    card.setAttribute("data-artisan-id", artisan.id);
    
    card.innerHTML = `
      <div class="selector-info">
        <h4>${artisan.name}</h4>
        <p>${artisan.specialty}</p>
      </div>
      <div class="selector-arrow">
        <i class="fa-solid fa-arrow-right-long"></i>
      </div>
    `;
    
    card.addEventListener("click", () => {
      selectArtisan(artisan.id);
    });
    
    DOM.artisanSelectors.appendChild(card);
  });
  
  // Render initial display
  selectArtisan(STATE.activeArtisanId);
}

function selectArtisan(artisanId) {
  STATE.activeArtisanId = artisanId;
  
  // Update Selectors styling
  document.querySelectorAll(".artisan-selector-card").forEach(card => {
    if (card.getAttribute("data-artisan-id") === artisanId) {
      card.classList.add("active");
    } else {
      card.classList.remove("active");
    }
  });
  
  const artisan = ARTISANS.find(art => art.id === artisanId);
  if (!artisan) return;
  
  // Cross-fade display panel contents
  DOM.artisanDisplay.style.opacity = "0.3";
  DOM.artisanDisplay.style.transform = "scale(0.99)";
  
  setTimeout(() => {
    DOM.artisanBg.src = artisan.bgImage;
    DOM.artisanBg.alt = artisan.name;
    DOM.artisanQuote.innerText = artisan.quote;
    DOM.artisanBio.innerText = artisan.bio;
    DOM.artisanLocation.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${artisan.location}`;
    
    DOM.artisanDisplay.style.opacity = "1";
    DOM.artisanDisplay.style.transform = "scale(1)";
  }, 350);
}

// ==========================================================================
// E-Commerce Storefront Renderer & Filtering
// ==========================================================================
function renderStorefront() {
  DOM.productGrid.innerHTML = "";
  
  // 1. Filter products by category, creator selection, and search query
  let filtered = PRODUCTS.filter(product => {
    // Category match
    const matchesCategory = STATE.activeCategory === "all" || product.category === STATE.activeCategory;
    
    // Search query match (search title, description, category, or artisan name)
    const artisan = ARTISANS.find(art => art.id === product.artisanId);
    const searchString = `${product.name} ${product.description} ${product.category} ${artisan ? artisan.name : ""}`.toLowerCase();
    const matchesSearch = searchString.includes(STATE.searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });
  
  // 2. Apply sorting
  if (STATE.sortOption === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (STATE.sortOption === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (STATE.sortOption === "rating-desc") {
    filtered.sort((a, b) => b.rating - a.rating);
  }
  
  // 3. Render Cards
  if (filtered.length === 0) {
    DOM.productGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);">
        <i class="fa-regular fa-folder-open" style="font-size: 3rem; margin-bottom: 1rem; display:block; color:var(--border-glow);"></i>
        <h3>No masterpieces found</h3>
        <p style="margin-top:0.5rem;">Try adjusting your keywords or clearing the search query filter.</p>
      </div>
    `;
    return;
  }
  
  filtered.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card fade-in-up";
    
    const artisan = ARTISANS.find(art => art.id === product.artisanId);
    
    card.innerHTML = `
      <div class="product-card-img-wrapper">
        <img src="${product.image}" alt="${product.name}" class="product-card-img">
        <span class="product-creator-badge">${artisan ? artisan.name : "Artisan"}</span>
        <div class="product-hover-overlay">
          <button class="btn-primary quick-view-btn" data-id="${product.id}">
            <i class="fa-solid fa-expand"></i> View Details
          </button>
        </div>
      </div>
      
      <div class="product-card-info">
        <div class="product-card-meta">
          <span class="product-card-category">${product.category}</span>
          <span class="product-card-rating">
            <i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)} (${product.ratingCount})
          </span>
        </div>
        <h4 class="product-card-title" data-id="${product.id}">${product.name}</h4>
        <div class="product-card-bottom">
          <span class="product-card-price">$${product.price.toFixed(2)}</span>
          <button class="product-quick-add" data-id="${product.id}">
            Add <i class="fa-solid fa-plus" style="font-size: 0.75rem;"></i>
          </button>
        </div>
      </div>
    `;
    
    // Add Click listeners inside product grid cards
    card.querySelector(".quick-view-btn").addEventListener("click", () => openProductModal(product.id));
    card.querySelector(".product-card-title").addEventListener("click", () => openProductModal(product.id));
    card.querySelector(".product-quick-add").addEventListener("click", () => addToCart(product.id));
    
    DOM.productGrid.appendChild(card);
  });
}

// ==========================================================================
// Product Detailed Overlay Modal
// ==========================================================================
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  
  const artisan = ARTISANS.find(art => art.id === product.artisanId);
  
  DOM.modalImg.src = product.image;
  DOM.modalImg.alt = product.name;
  DOM.modalCategory.innerText = product.category;
  DOM.modalTitle.innerText = product.name;
  DOM.modalCreator.innerText = artisan ? artisan.name : "Artisan Partner";
  DOM.modalRatingVal.innerText = `${product.rating.toFixed(1)} (${product.ratingCount} user reviews)`;
  DOM.modalPrice.innerText = `$${product.price.toFixed(2)}`;
  DOM.modalDescription.innerText = product.description;
  
  // Render stars
  let starsHtml = "";
  const roundedRating = Math.round(product.rating);
  for (let i = 1; i <= 5; i++) {
    if (i <= roundedRating) {
      starsHtml += `<i class="fa-solid fa-star"></i>`;
    } else {
      starsHtml += `<i class="fa-regular fa-star"></i>`;
    }
  }
  DOM.modalStars.innerHTML = starsHtml;
  
  // Link creator tag click directly into filtering the store by creator keyword!
  DOM.modalCreator.onclick = () => {
    closeProductModal();
    DOM.searchInput.value = artisan ? artisan.name : "";
    STATE.searchQuery = artisan ? artisan.name : "";
    document.querySelector("#storefront").scrollIntoView({ behavior: "smooth" });
    renderStorefront();
  };
  
  // Bind Add to Cart inside Modal
  DOM.modalAddToCart.onclick = () => {
    addToCart(product.id);
    closeProductModal();
  };
  
  DOM.productModalOverlay.classList.add("active");
  document.body.style.overflow = "hidden"; // disable background body scrolling
}

function closeProductModal() {
  DOM.productModalOverlay.classList.remove("active");
  document.body.style.overflow = ""; // enable scrolling
}

// ==========================================================================
// Shopping Cart Operations (Sidebar Drawer System)
// ==========================================================================
function toggleCartDrawer() {
  DOM.cartOverlay.classList.toggle("active");
  if (DOM.cartOverlay.classList.contains("active")) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  
  // Verify if it already exists in the cart array
  const existing = STATE.cart.find(item => item.product.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    STATE.cart.push({ product, quantity: 1 });
  }
  
  saveCartToLocalStorage();
  updateCartUI();
  
  // Animate cart count bump
  DOM.cartCountBadge.style.transform = "scale(1.3)";
  setTimeout(() => {
    DOM.cartCountBadge.style.transform = "";
  }, 200);
}

function updateCartQuantity(productId, delta) {
  const item = STATE.cart.find(item => item.product.id === productId);
  if (!item) return;
  
  item.quantity += delta;
  
  // Clear item completely if quantity is 0 or less
  if (item.quantity <= 0) {
    STATE.cart = STATE.cart.filter(i => i.product.id !== productId);
  }
  
  saveCartToLocalStorage();
  updateCartUI();
}

function removeFromCart(productId) {
  const itemElement = document.querySelector(`.cart-item[data-id="${productId}"]`);
  if (itemElement) {
    // Add CSS sliding out effect before removing from DOM state
    itemElement.style.transform = "translateX(50px)";
    itemElement.style.opacity = "0";
    
    setTimeout(() => {
      STATE.cart = STATE.cart.filter(item => item.product.id !== productId);
      saveCartToLocalStorage();
      updateCartUI();
    }, 200);
  } else {
    STATE.cart = STATE.cart.filter(item => item.product.id !== productId);
    saveCartToLocalStorage();
    updateCartUI();
  }
}

function updateCartUI() {
  // Update badges counts
  const totalQty = STATE.cart.reduce((sum, item) => sum + item.quantity, 0);
  DOM.cartCountBadge.innerText = totalQty;
  DOM.cartQtyHead.innerText = `(${totalQty})`;
  
  // Populate cart listing
  DOM.cartItemsContainer.innerHTML = "";
  
  if (STATE.cart.length === 0) {
    DOM.cartItemsContainer.innerHTML = `
      <div class="cart-empty-state">
        <i class="fa-solid fa-bag-shopping"></i>
        <h4 class="serif-font" style="font-size: 1.25rem;">Your collection drawer is empty</h4>
        <p style="font-size: 0.85rem;">Discover artisanal masterpieces in our storefront and add them to your cart.</p>
        <button class="btn-primary" id="cart-start-shopping" style="margin-top:0.5rem; padding: 0.65rem 1.5rem; font-size:0.8rem;">Explore Store</button>
      </div>
    `;
    
    const shopBtn = document.getElementById("cart-start-shopping");
    if (shopBtn) {
      shopBtn.onclick = () => {
        toggleCartDrawer();
        document.querySelector("#storefront").scrollIntoView({ behavior: "smooth" });
      };
    }
    
    DOM.cartSubtotal.innerText = "$0.00";
    DOM.cartTotal.innerText = "$0.00";
    DOM.proceedCheckoutBtn.disabled = true;
    DOM.proceedCheckoutBtn.style.opacity = "0.5";
    return;
  }
  
  DOM.proceedCheckoutBtn.disabled = false;
  DOM.proceedCheckoutBtn.style.opacity = "";
  
  let subtotal = 0;
  
  STATE.cart.forEach(item => {
    const itemTotal = item.product.price * item.quantity;
    subtotal += itemTotal;
    
    const artisan = ARTISANS.find(art => art.id === item.product.artisanId);
    const itemRow = document.createElement("div");
    itemRow.className = "cart-item";
    itemRow.setAttribute("data-id", item.product.id);
    
    itemRow.innerHTML = `
      <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h5 class="cart-item-title">${item.product.name}</h5>
        <span class="cart-item-creator">by ${artisan ? artisan.name : "Artisan Partner"}</span>
        <span class="cart-item-price">$${item.product.price.toFixed(2)}</span>
        
        <div class="cart-quantity-controls">
          <button class="cart-qty-btn minus-qty" data-id="${item.product.id}">
            <i class="fa-solid fa-minus"></i>
          </button>
          <span class="cart-qty-val">${item.quantity}</span>
          <button class="cart-qty-btn plus-qty" data-id="${item.product.id}">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
      
      <div class="cart-item-actions">
        <button class="cart-item-remove" data-id="${item.product.id}" aria-label="Remove item">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </div>
    `;
    
    // Bind listeners within cart drawer list
    itemRow.querySelector(".minus-qty").addEventListener("click", () => updateCartQuantity(item.product.id, -1));
    itemRow.querySelector(".plus-qty").addEventListener("click", () => updateCartQuantity(item.product.id, 1));
    itemRow.querySelector(".cart-item-remove").addEventListener("click", () => removeFromCart(item.product.id));
    
    DOM.cartItemsContainer.appendChild(itemRow);
  });
  
  DOM.cartSubtotal.innerText = `$${subtotal.toFixed(2)}`;
  DOM.cartTotal.innerText = `$${subtotal.toFixed(2)}`;
}

// ==========================================================================
// Checkout Step Wizard Controller
// ==========================================================================
function openCheckoutWizard() {
  if (STATE.cart.length === 0) return;
  toggleCartDrawer(); // Close the sidebar drawer
  
  STATE.checkoutStep = 1;
  updateCheckoutWizardUI();
  
  // Clear shipping and payment fields
  DOM.shipName.value = "";
  DOM.shipEmail.value = "";
  DOM.shipAddress.value = "";
  DOM.shipCity.value = "";
  DOM.shipZip.value = "";
  
  DOM.payName.value = "";
  DOM.payNumber.value = "";
  DOM.payExpiry.value = "";
  DOM.payCvv.value = "";
  
  // Reset card simulator values
  DOM.simCardNum.innerText = "•••• •••• •••• ••••";
  DOM.simCardName.innerText = "CARDHOLDER NAME";
  DOM.simCardExpiry.innerText = "MM/YY";
  
  DOM.checkoutModalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCheckoutWizard() {
  DOM.checkoutModalOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

function updateCheckoutWizardUI() {
  // 1. Update Step Active indicator circles and lines
  DOM.progressSteps.forEach((stepCircle, index) => {
    const stepNum = index + 1;
    stepCircle.classList.remove("active", "completed");
    
    if (stepNum === STATE.checkoutStep) {
      stepCircle.classList.add("active");
    } else if (stepNum < STATE.checkoutStep) {
      stepCircle.classList.add("completed");
    }
  });
  
  const percentageWidths = { 1: 0, 2: 50, 3: 100 };
  DOM.progressLine.style.width = `${percentageWidths[STATE.checkoutStep]}%`;
  
  // 2. Hide / Show target step panels
  DOM.step1Panel.classList.remove("active");
  DOM.step2Panel.classList.remove("active");
  DOM.step3Panel.classList.remove("active");
  
  if (STATE.checkoutStep === 1) {
    DOM.step1Panel.classList.add("active");
    DOM.checkoutBackBtn.style.visibility = "hidden";
    DOM.checkoutNextBtn.innerHTML = `Next Step <i class="fa-solid fa-arrow-right"></i>`;
  } else if (STATE.checkoutStep === 2) {
    DOM.step2Panel.classList.add("active");
    DOM.checkoutBackBtn.style.visibility = "visible";
    DOM.checkoutNextBtn.innerHTML = `Complete Order <i class="fa-solid fa-check"></i>`;
  } else if (STATE.checkoutStep === 3) {
    DOM.step3Panel.classList.add("active");
    DOM.checkoutBackBtn.style.visibility = "hidden";
    DOM.checkoutNextBtn.innerHTML = `Continue Browsing <i class="fa-solid fa-arrow-right-to-bracket"></i>`;
  }
}

function handleCheckoutNext() {
  if (STATE.checkoutStep === 1) {
    // Form Validation Step 1
    if (!DOM.shipName.checkValidity() || !DOM.shipEmail.checkValidity() || !DOM.shipAddress.checkValidity() || !DOM.shipCity.checkValidity() || !DOM.shipZip.checkValidity()) {
      alert("Please fill in all shipping fields correctly.");
      DOM.shipName.reportValidity() || DOM.shipEmail.reportValidity() || DOM.shipAddress.reportValidity() || DOM.shipCity.reportValidity() || DOM.shipZip.reportValidity();
      return;
    }
    STATE.checkoutStep = 2;
    updateCheckoutWizardUI();
    
  } else if (STATE.checkoutStep === 2) {
    // Form Validation Step 2
    if (!DOM.payName.checkValidity() || !DOM.payNumber.checkValidity() || !DOM.payExpiry.checkValidity() || !DOM.payCvv.checkValidity()) {
      alert("Please fill in all credit card details correctly.");
      DOM.payName.reportValidity() || DOM.payNumber.reportValidity() || DOM.payExpiry.reportValidity() || DOM.payCvv.reportValidity();
      return;
    }
    
    // Generate invoice receipt breakdown details
    generateInvoiceReceipt();
    
    // Process payment success transition
    STATE.checkoutStep = 3;
    updateCheckoutWizardUI();
    
    // Empty Shopping Cart upon successful simulation
    STATE.cart = [];
    saveCartToLocalStorage();
    updateCartUI();
    
  } else if (STATE.checkoutStep === 3) {
    // Checkout successfully finalized!
    closeCheckoutWizard();
  }
}

function handleCheckoutBack() {
  if (STATE.checkoutStep === 2) {
    STATE.checkoutStep = 1;
    updateCheckoutWizardUI();
  }
}

function generateInvoiceReceipt() {
  // Random Invoice ID generator
  const randNum = Math.floor(100000 + Math.random() * 900000);
  DOM.receiptId.innerText = `#AURA-${randNum}`;
  DOM.receiptEmail.innerText = DOM.shipEmail.value;
  
  DOM.receiptInvoiceItems.innerHTML = "";
  let subtotal = 0;
  
  STATE.cart.forEach(item => {
    const itemTotal = item.product.price * item.quantity;
    subtotal += itemTotal;
    
    const row = document.createElement("div");
    row.className = "receipt-item-row";
    row.innerHTML = `
      <span>${item.product.name} (x${item.quantity})</span>
      <span>$${itemTotal.toFixed(2)}</span>
    `;
    DOM.receiptInvoiceItems.appendChild(row);
  });
  
  DOM.receiptTotal.innerText = `$${subtotal.toFixed(2)}`;
}

// Simulated dynamic typing card listeners
function registerCardSimulatorEvents() {
  DOM.payName.addEventListener("input", (e) => {
    DOM.simCardName.innerText = e.target.value ? e.target.value.toUpperCase() : "CARDHOLDER NAME";
  });
  
  DOM.payNumber.addEventListener("input", (e) => {
    // Format credit card strings with spacing gaps: e.g. 4111 2222 3333 4444
    let val = e.target.value.replace(/\D/g, "");
    val = val.substring(0, 16);
    let formatted = val.match(/.{1,4}/g);
    if (formatted) {
      e.target.value = formatted.join(" ");
      DOM.simCardNum.innerText = formatted.join(" ");
    } else {
      e.target.value = "";
      DOM.simCardNum.innerText = "•••• •••• •••• ••••";
    }
  });
  
  DOM.payExpiry.addEventListener("input", (e) => {
    // Format slash insertion: e.g. 05/29
    let val = e.target.value.replace(/\D/g, "");
    val = val.substring(0, 4);
    if (val.length >= 2) {
      e.target.value = val.substring(0,2) + "/" + val.substring(2);
      DOM.simCardExpiry.innerText = e.target.value;
    } else {
      DOM.simCardExpiry.innerText = val || "MM/YY";
    }
  });
  
  DOM.payCvv.addEventListener("input", (e) => {
    // Limit CVV integer inputs
    e.target.value = e.target.value.replace(/\D/g, "").substring(0, 3);
  });
}

// ==========================================================================
// Event Binding Systems
// ==========================================================================
function registerAllEvents() {
  // Nav smooth jump anchors and active styling
  document.querySelectorAll("nav a, .brand-logo").forEach(anchor => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (href.startsWith("#") && href !== "#") {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
          if (anchor.tagName === "A") anchor.classList.add("active");
        }
      }
    });
  });

  // Artisan Section View Collection redirection linking
  DOM.artisanShopBtn.addEventListener("click", () => {
    const currentArtisan = ARTISANS.find(art => art.id === STATE.activeArtisanId);
    if (currentArtisan) {
      DOM.searchInput.value = currentArtisan.name;
      STATE.searchQuery = currentArtisan.name;
      
      document.querySelector("#storefront").scrollIntoView({ behavior: "smooth" });
      renderStorefront();
      
      // Auto-focus on filter pills reset
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
      document.querySelector('[data-category="all"]').classList.add("active");
      STATE.activeCategory = "all";
    }
  });

  // Store Category Filters Pills
  document.querySelectorAll(".filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      
      STATE.activeCategory = pill.getAttribute("data-category");
      renderStorefront();
    });
  });
  
  // Footer Category Filters Quick Links
  document.querySelectorAll(".category-quick-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const cat = link.getAttribute("data-category");
      
      // Update UI pills
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
      const matchingPill = document.querySelector(`.filter-pill[data-category="${cat}"]`);
      if (matchingPill) matchingPill.classList.add("active");
      
      STATE.activeCategory = cat;
      STATE.searchQuery = "";
      DOM.searchInput.value = "";
      
      document.querySelector("#storefront").scrollIntoView({ behavior: "smooth" });
      renderStorefront();
    });
  });

  // Live Typing Search
  DOM.searchInput.addEventListener("input", (e) => {
    STATE.searchQuery = e.target.value;
    renderStorefront();
  });

  // Store Sorting Selector
  DOM.sortSelect.addEventListener("change", (e) => {
    STATE.sortOption = e.target.value;
    renderStorefront();
  });

  // Shopping Cart drawer togglers
  DOM.cartBtn.addEventListener("click", toggleCartDrawer);
  DOM.cartClose.addEventListener("click", toggleCartDrawer);
  DOM.cartOverlay.addEventListener("click", (e) => {
    if (e.target === DOM.cartOverlay) toggleCartDrawer();
  });

  // Product detailed modal closers
  DOM.modalClose.addEventListener("click", closeProductModal);
  DOM.productModalOverlay.addEventListener("click", (e) => {
    if (e.target === DOM.productModalOverlay) closeProductModal();
  });

  // Wizard Checkout modals
  DOM.proceedCheckoutBtn.addEventListener("click", openCheckoutWizard);
  DOM.checkoutClose.addEventListener("click", closeCheckoutWizard);
  DOM.checkoutModalOverlay.addEventListener("click", (e) => {
    if (e.target === DOM.checkoutModalOverlay) closeCheckoutWizard();
  });
  
  DOM.checkoutNextBtn.addEventListener("click", handleCheckoutNext);
  DOM.checkoutBackBtn.addEventListener("click", handleCheckoutBack);
  
  // Bind dynamic card typing mechanics
  registerCardSimulatorEvents();
}
