/* ==========================================================================
   MINIMARKET ESENCIAL — Motor Multi-Página + Animaciones Dinámicas (Vanilla JS)
   - Barra de progreso de scroll + Volver Arriba
   - Rotador dinámico de beneficios en el Hero + Paralaje sutil en orbes
   - Tilt 3D suave en Banner Hero y tarjetas de Ofertas
   - Pestañas rápidas interactivas en Destacados (Inicio)
   - Fly-to-Cart curvo + Feedback instantáneo "✓ Agregado" + Ripple effect
   - Scroll Reveal escalonado + Contadores animados + Confeti Delivery Gratis
   ========================================================================== */

(function () {
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    homeCategory: "todos",
    category: "todos",
    search: "",
    sort: "relevancia",
    quickViewProduct: null,
    quickViewQty: 1,
    toastTimer: null,
    wasFreeShippingUnlocked: false
  };

  const els = {};

  function cacheElements() {
    els.header = document.querySelector(".header-navbar");
    els.scrollProgressBar = document.getElementById("scrollProgressBar");
    els.backToTopBtn = document.getElementById("backToTopBtn");
    els.navLinks = document.getElementById("navLinks");
    els.mobileMenuBtn = document.getElementById("mobileMenuBtn");
    els.mobileMenuIcon = document.getElementById("mobileMenuIcon");
    els.cartBtn = document.getElementById("openCartBtn");
    els.cartBadge = document.getElementById("cartBadge");

    els.categoriesGrid = document.getElementById("categoriesGrid");
    els.homeFilterTabs = document.getElementById("homeFilterTabs");
    els.featuredGrid = document.getElementById("featuredProductsGrid");
    els.productsGrid = document.getElementById("productsGrid");
    els.searchInput = document.getElementById("catalogSearch");
    els.searchClearBtn = document.getElementById("searchClearBtn");
    els.categoryPills = document.getElementById("categoryPills");
    els.sortSelect = document.getElementById("catalogSort");
    els.catalogCount = document.getElementById("catalogCount");
    els.resetFiltersBtn = document.getElementById("resetFiltersBtn");

    els.cartOverlay = document.getElementById("cartOverlay");
    els.cartDrawer = document.getElementById("cartDrawer");
    els.cartBody = document.getElementById("cartBody");
    els.cartFooter = document.getElementById("cartFooter");
    els.cartTotalItems = document.getElementById("cartTotalItems");
    els.cartTotalPrice = document.getElementById("cartTotalPrice");
    els.cartAddress = document.getElementById("cartAddress");
    els.cartCustomerName = document.getElementById("cartCustomerName");
    els.cartCheckoutBtn = document.getElementById("cartCheckoutBtn");
    els.freeShippingBar = document.getElementById("freeShippingBar");
    els.freeShippingText = document.getElementById("freeShippingText");
    els.freeShippingFill = document.getElementById("freeShippingFill");
    els.paymentPills = document.getElementById("paymentPills");

    els.quickViewModal = document.getElementById("quickViewModal");
    els.quickViewBody = document.getElementById("quickViewBody");
    els.bannerLightbox = document.getElementById("bannerLightbox");
    els.productRequestModal = document.getElementById("productRequestModal");
    els.productRequestForm = document.getElementById("productRequestForm");

    els.contactForm = document.getElementById("contactForm");
    els.contactSuccess = document.getElementById("contactSuccess");
    els.contactSuccessText = document.getElementById("contactSuccessText");
    els.contactWaFollowup = document.getElementById("contactWaFollowup");

    els.toast = document.getElementById("toastNotification");
    els.toastText = document.getElementById("toastText");
  }

  /* ===================== TOAST ===================== */
  function showToast(message) {
    if (!els.toast) return;
    els.toastText.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      els.toast.classList.remove("show");
    }, 3200);
  }

  /* ===================== EFECTO RIPPLE EN BOTONES ===================== */
  function triggerRipple(btn, event) {
    if (prefersReducedMotion || !btn || !event) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const wave = document.createElement("span");
    wave.className = "ripple-wave";
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${event.clientX - rect.left - size / 2}px`;
    wave.style.top = `${event.clientY - rect.top - size / 2}px`;
    btn.appendChild(wave);
    setTimeout(() => wave.remove(), 580);
  }

  /* ===================== ROTADOR DINÁMICO + PARALAJE HERO ===================== */
  function initHeroDynamism() {
    // Rotador de beneficios del banner
    const rotatorText = document.getElementById("heroRotatorText");
    const rotatorIcon = document.getElementById("heroRotatorIcon");
    if (rotatorText && rotatorIcon) {
      const slides = [
        { icon: "fa-solid fa-basket-shopping", text: "Abarrotes y productos para tu hogar" },
        { icon: "fa-solid fa-award", text: "Productos de calidad al mejor precio" },
        { icon: "fa-regular fa-clock", text: "Atención rápida y personalizada" },
        { icon: "fa-solid fa-motorcycle", text: "Delivery rápido y seguro en Trujillo" }
      ];
      let idx = 0;
      setInterval(() => {
        idx = (idx + 1) % slides.length;
        rotatorText.classList.add("switching");
        setTimeout(() => {
          rotatorIcon.className = slides[idx].icon;
          rotatorText.textContent = slides[idx].text;
          rotatorText.classList.remove("switching");
        }, 280);
      }, 3100);
    }

    // Chip flotante interactivo (abre vista rápida de Leche Gloria)
    const floatChip = document.getElementById("heroFloatChip");
    if (floatChip) {
      floatChip.addEventListener("click", () => openQuickView(1));
    }

    if (prefersReducedMotion) return;

    // Paralaje sutil en orbes del hero
    const heroSection = document.querySelector(".hero-section");
    const orbs = document.querySelectorAll(".ambient-orb[data-parallax]");
    if (heroSection && orbs.length) {
      heroSection.addEventListener("mousemove", (e) => {
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        orbs.forEach((orb) => {
          const depth = parseFloat(orb.dataset.parallax) || 18;
          orb.style.transform = `translate3d(${(nx * depth).toFixed(1)}px, ${(ny * depth).toFixed(1)}px, 0)`;
        });
      });
    }

    // Tilt 3D suave en Banner Hero y Ofertas Especiales
    const tiltTargets = [
      document.getElementById("openBannerLightbox"),
      ...document.querySelectorAll(".deal-card")
    ].filter(Boolean);

    tiltTargets.forEach((card) => {
      const maxX = card.classList.contains("deal-card") ? 5 : 7;
      const maxY = card.classList.contains("deal-card") ? 6 : 9;
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * maxY;
        const rotateX = (0.5 - y) * maxX;
        card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        card.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ===================== FLY-TO-CART CURVO ===================== */
  function animateFlyToCart(sourceImgEl) {
    if (prefersReducedMotion || !sourceImgEl || !els.cartBtn) {
      bounceCartButton();
      return;
    }

    const imgRect = sourceImgEl.getBoundingClientRect();
    const cartRect = els.cartBtn.getBoundingClientRect();
    if (!imgRect.width || !cartRect.width) {
      bounceCartButton();
      return;
    }

    const clone = document.createElement("img");
    clone.src = sourceImgEl.src;
    clone.className = "flying-product-clone";

    const startSize = 68;
    const startX = imgRect.left + imgRect.width / 2 - startSize / 2;
    const startY = imgRect.top + imgRect.height / 2 - startSize / 2;
    const endX = cartRect.left + cartRect.width / 2 - startSize / 2;
    const endY = cartRect.top + cartRect.height / 2 - startSize / 2;

    const ctrlX = (startX + endX) / 2;
    const ctrlY = Math.min(startY, endY) - 115;

    clone.style.width = `${startSize}px`;
    clone.style.height = `${startSize}px`;
    clone.style.left = "0px";
    clone.style.top = "0px";
    clone.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(1)`;
    document.body.appendChild(clone);

    const duration = 620;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      const inv = 1 - ease;

      const x = inv * inv * startX + 2 * inv * ease * ctrlX + ease * ease * endX;
      const y = inv * inv * startY + 2 * inv * ease * ctrlY + ease * ease * endY;
      const scale = 1 - 0.68 * ease;
      const rotate = ease * 20;
      const opacity = t > 0.82 ? Math.max(0, 1 - (t - 0.82) / 0.18) : 1;

      clone.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`;
      clone.style.opacity = String(opacity);

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        clone.remove();
        bounceCartButton();
      }
    }

    requestAnimationFrame(step);
  }

  function bounceCartButton() {
    if (!els.cartBtn) return;
    els.cartBtn.classList.remove("cart-bounce");
    void els.cartBtn.offsetWidth;
    els.cartBtn.classList.add("cart-bounce");
    setTimeout(() => els.cartBtn.classList.remove("cart-bounce"), 580);
  }

  /* ===================== SCROLL REVEAL + CONTADORES ===================== */
  function initScrollReveal() {
    const nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
  }

  function initAnimatedCounters() {
    const counters = document.querySelectorAll("[data-count-to]");
    if (!counters.length) return;

    const runCounter = (el) => {
      const target = parseInt(el.dataset.countTo, 10);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      if (isNaN(target) || prefersReducedMotion) {
        el.textContent = `${prefix}${target.toLocaleString("es-PE")}${suffix}`;
        return;
      }

      const duration = 1200;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = `${prefix}${current.toLocaleString("es-PE")}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  /* ===================== CONFETI DISCRETO ENVÍO GRATIS ===================== */
  function spawnFreeShippingConfetti() {
    if (prefersReducedMotion || !els.freeShippingBar) return;
    const colors = ["#008FE6", "#FFC400", "#25D366", "#E31E24"];
    const rect = els.freeShippingBar.getBoundingClientRect();

    for (let i = 0; i < 18; i++) {
      const dot = document.createElement("span");
      dot.className = "confetti-dot";
      dot.style.background = colors[i % colors.length];
      dot.style.left = `${20 + Math.random() * (rect.width - 40)}px`;
      dot.style.top = "50%";
      const angle = Math.random() * Math.PI * 2;
      const dist = 28 + Math.random() * 46;
      dot.style.setProperty("--dx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
      dot.style.setProperty("--dy", `${(Math.sin(angle) * dist - 10).toFixed(1)}px`);
      els.freeShippingBar.appendChild(dot);
      setTimeout(() => dot.remove(), 1100);
    }
  }

  /* ===================== TARJETA DE PRODUCTO ===================== */
  function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5 ? 1 : 0;
    let html = "";
    for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
    if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
    html += `<span>(${rating.toFixed(1)})</span>`;
    return html;
  }

  function buildProductCardHtml(prod, idx = 0) {
    const discountPct = prod.precioAnterior
      ? Math.round(((prod.precioAnterior - prod.precio) / prod.precioAnterior) * 100)
      : 0;
    const delay = Math.min(idx * 55, 330);

    return `
      <article class="product-card" data-id="${prod.id}" data-reveal style="--reveal-delay:${delay}ms;">
        <div class="product-badges">
          ${prod.badge ? `<span class="product-badge ${prod.badgeTipo}">${prod.badge}</span>` : "<span></span>"}
          ${discountPct > 0 ? `<span class="discount-chip">-${discountPct}%</span>` : ""}
        </div>
        <div class="product-img-box" data-quickview="${prod.id}" title="Ver detalle de ${prod.nombre}">
          <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy" />
        </div>
        <div class="product-info">
          <div class="product-meta">
            <span class="product-category">${prod.categoriaNombre}</span>
            <span class="product-sku">${prod.codigo}</span>
          </div>
          <h4 class="product-title" data-quickview="${prod.id}">${prod.nombre}</h4>
          <div class="product-rating">${renderStars(prod.rating || 4.8)}</div>
          <div class="product-bottom">
            <div class="product-price">
              <span class="price-current">S/ ${prod.precio.toFixed(2)}</span>
              ${prod.precioAnterior ? `<span class="price-old">S/ ${prod.precioAnterior.toFixed(2)}</span>` : ""}
            </div>
            <div class="product-card-actions">
              <button type="button" class="btn-quick-view" data-quickview="${prod.id}" title="Ver detalle">
                <i class="fa-regular fa-eye"></i>
              </button>
              <button type="button" class="btn-add-cart" data-add="${prod.id}" title="Agregar al carrito">
                <i class="fa-solid fa-cart-plus"></i>
                <span>Agregar</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductGridEvents(container) {
    if (!container) return;

    container.querySelectorAll("[data-quickview]").forEach((el) => {
      el.addEventListener("click", () => {
        openQuickView(parseInt(el.dataset.quickview, 10));
      });
    });

    container.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        triggerRipple(btn, e);
        const card = btn.closest(".product-card");
        const img = card ? card.querySelector(".product-img-box img") : null;
        const prod = window.esencialCart.add(parseInt(btn.dataset.add, 10), 1);
        if (prod) {
          animateFlyToCart(img);
          showToast(`¡${prod.nombre} agregado al carrito!`);

          // Micro-feedback instantáneo en el botón ("✓ Listo")
          const originalHtml = btn.innerHTML;
          btn.classList.add("added-ok");
          btn.innerHTML = `<i class="fa-solid fa-check"></i><span>Listo</span>`;
          setTimeout(() => {
            btn.classList.remove("added-ok");
            btn.innerHTML = originalHtml;
          }, 950);
        }
      });
    });
  }

  /* ===================== PÁGINA INICIO: CATEGORÍAS + DESTACADOS INTERACTIVOS ===================== */
  function renderHomeCategories() {
    if (!els.categoriesGrid) return;
    els.categoriesGrid.innerHTML = window.ESENCIAL_CATEGORIES.map((cat, idx) => {
      const count = window.ESENCIAL_PRODUCTS.filter((p) => p.categoria === cat.id).length;
      return `
        <a href="catalogo.html?cat=${cat.id}" class="category-card" data-reveal style="--reveal-delay:${idx * 60}ms;">
          <div class="category-emoji">${cat.emoji}</div>
          <h3>${cat.nombre}</h3>
          <span>${cat.subtitulo}</span>
          <span class="category-count">${count} ${count === 1 ? "producto" : "productos"}</span>
        </a>
      `;
    }).join("");
  }

  function renderHomeFeatured(instantReveal = false) {
    if (!els.featuredGrid) return;
    let list = window.ESENCIAL_PRODUCTS.filter((p) => p.destacado);
    if (state.homeCategory !== "todos") {
      list = list.filter((p) => p.categoria === state.homeCategory);
    }
    const items = list.slice(0, 8);
    els.featuredGrid.innerHTML = items.map((p, idx) => buildProductCardHtml(p, idx)).join("");
    bindProductGridEvents(els.featuredGrid);

    if (instantReveal) {
      els.featuredGrid.querySelectorAll("[data-reveal]").forEach((el) => {
        requestAnimationFrame(() => el.classList.add("revealed"));
      });
    }
  }

  function initHomeFilterTabs() {
    if (!els.homeFilterTabs) return;
    els.homeFilterTabs.querySelectorAll(".home-tab-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        triggerRipple(btn, e);
        els.homeFilterTabs.querySelectorAll(".home-tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.homeCategory = btn.dataset.homeCat;
        renderHomeFeatured(true);
      });
    });
  }

  /* ===================== PÁGINA CATÁLOGO ===================== */
  function initCatalogPage() {
    if (!els.productsGrid) return;

    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("cat");
    if (catParam && window.ESENCIAL_CATEGORIES.some((c) => c.id === catParam)) {
      state.category = catParam;
    }

    updateCategoryPillsUI();
    renderCatalogProducts(true);

    els.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCatalogProducts(false);
    });

    els.searchClearBtn.addEventListener("click", () => {
      state.search = "";
      els.searchInput.value = "";
      renderCatalogProducts(false);
      els.searchInput.focus();
    });

    els.categoryPills.querySelectorAll(".cat-pill").forEach((pill) => {
      pill.addEventListener("click", (e) => {
        triggerRipple(pill, e);
        state.category = pill.dataset.category;
        updateCategoryPillsUI();
        renderCatalogProducts(false);
      });
    });

    els.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderCatalogProducts(false);
    });

    els.resetFiltersBtn.addEventListener("click", resetFilters);
  }

  function updateCategoryPillsUI() {
    if (!els.categoryPills) return;
    els.categoryPills.querySelectorAll(".cat-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.category === state.category);
    });
  }

  function getFilteredProducts() {
    let list = [...window.ESENCIAL_PRODUCTS];
    if (state.category && state.category !== "todos") {
      list = list.filter((p) => p.categoria === state.category);
    }
    if (state.search.trim()) {
      const term = state.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.nombre.toLowerCase().includes(term) ||
          p.codigo.toLowerCase().includes(term) ||
          p.categoriaNombre.toLowerCase().includes(term) ||
          p.descripcion.toLowerCase().includes(term)
      );
    }
    switch (state.sort) {
      case "precio-asc": list.sort((a, b) => a.precio - b.precio); break;
      case "precio-desc": list.sort((a, b) => b.precio - a.precio); break;
      case "nombre-asc": list.sort((a, b) => a.nombre.localeCompare(b.nombre, "es")); break;
      default: break;
    }
    return list;
  }

  function renderCatalogProducts(animateOnScroll) {
    const products = getFilteredProducts();
    els.catalogCount.textContent = products.length;

    const hasFilter = state.category !== "todos" || state.search.trim().length > 0;
    els.resetFiltersBtn.classList.toggle("visible", hasFilter);
    els.searchClearBtn.classList.toggle("visible", state.search.trim().length > 0);

    if (products.length === 0) {
      els.productsGrid.innerHTML = `
        <div class="empty-catalog-state">
          <i class="fa-solid fa-box-open"></i>
          <h3>No encontramos productos con ese criterio</h3>
          <p>Prueba buscando otra palabra clave o explora todas nuestras categorías disponibles.</p>
          <button type="button" class="btn btn-primary" id="emptyResetBtn">
            <i class="fa-solid fa-rotate-left"></i> Ver todos los productos
          </button>
        </div>
      `;
      document.getElementById("emptyResetBtn").addEventListener("click", resetFilters);
      return;
    }

    els.productsGrid.innerHTML = products.map((p, idx) => buildProductCardHtml(p, idx)).join("");
    bindProductGridEvents(els.productsGrid);

    if (!animateOnScroll) {
      els.productsGrid.querySelectorAll("[data-reveal]").forEach((el) => {
        requestAnimationFrame(() => el.classList.add("revealed"));
      });
    }
  }

  function resetFilters() {
    state.category = "todos";
    state.search = "";
    state.sort = "relevancia";
    if (els.searchInput) els.searchInput.value = "";
    if (els.sortSelect) els.sortSelect.value = "relevancia";
    updateCategoryPillsUI();
    renderCatalogProducts(false);
  }

  /* ===================== MODAL VISTA RÁPIDA ===================== */
  function openQuickView(productId) {
    const prod = window.ESENCIAL_PRODUCTS.find((p) => p.id === productId);
    if (!prod || !els.quickViewModal) return;

    state.quickViewProduct = prod;
    state.quickViewQty = 1;
    renderQuickViewBody();
    openModal(els.quickViewModal);
  }

  function renderQuickViewBody() {
    const prod = state.quickViewProduct;
    if (!prod) return;

    const subtotal = (prod.precio * state.quickViewQty).toFixed(2);
    const ahorro = prod.precioAnterior ? ((prod.precioAnterior - prod.precio) * state.quickViewQty).toFixed(2) : null;
    const directWaMsg = encodeURIComponent(
      `👋 ¡Hola Minimarket ESENCIAL! Quisiera pedir ${state.quickViewQty} unidad(es) de *${prod.nombre}* (S/ ${subtotal}) con delivery en Trujillo.`
    );
    const directWaUrl = `https://wa.me/${window.ESENCIAL_CONFIG.phoneWhatsApp}?text=${directWaMsg}`;

    els.quickViewBody.innerHTML = `
      <div class="quickview-grid">
        <div class="quickview-img">
          <img id="qvProductImg" src="${prod.imagen}" alt="${prod.nombre}" />
        </div>
        <div>
          <span class="product-category">${prod.categoriaNombre} · ${prod.codigo}</span>
          <h2 style="font-size: 22px; margin: 6px 0 8px;">${prod.nombre}</h2>
          <div class="product-rating">${renderStars(prod.rating || 4.8)}</div>
          <p style="font-size: 14px; color: var(--text-body); margin-bottom: 10px;">${prod.descripcion}</p>
          <div class="quickview-price-row">
            <span class="quickview-price">S/ ${prod.precio.toFixed(2)}</span>
            ${prod.precioAnterior ? `<span class="price-old" style="font-size: 15px;">S/ ${prod.precioAnterior.toFixed(2)}</span>` : ""}
            ${ahorro && parseFloat(ahorro) > 0 ? `<span class="discount-chip">Ahorras S/ ${ahorro}</span>` : ""}
          </div>
          <div class="quickview-qty-row">
            <div class="qty-stepper">
              <button type="button" id="qvMinus" aria-label="Disminuir cantidad">−</button>
              <span id="qvQtyDisplay">${state.quickViewQty}</span>
              <button type="button" id="qvPlus" aria-label="Aumentar cantidad">+</button>
            </div>
            <button type="button" class="btn btn-primary" style="flex: 1;" id="qvAddBtn">
              <i class="fa-solid fa-cart-plus"></i> Agregar · S/ ${subtotal}
            </button>
          </div>
          <a href="${directWaUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="width: 100%; padding: 11px;">
            <i class="fa-brands fa-whatsapp"></i> Pedir directo por WhatsApp
          </a>
        </div>
      </div>
    `;

    document.getElementById("qvMinus").addEventListener("click", () => {
      state.quickViewQty = Math.max(1, state.quickViewQty - 1);
      renderQuickViewBody();
    });

    document.getElementById("qvPlus").addEventListener("click", () => {
      state.quickViewQty += 1;
      renderQuickViewBody();
    });

    document.getElementById("qvAddBtn").addEventListener("click", () => {
      const qvImg = document.getElementById("qvProductImg");
      window.esencialCart.add(prod.id, state.quickViewQty);
      animateFlyToCart(qvImg);
      showToast(`¡${state.quickViewQty}x ${prod.nombre} agregado al carrito!`);
      closeModal(els.quickViewModal);
    });
  }

  /* ===================== CART DRAWER ===================== */
  function openCart() {
    if (!els.cartOverlay || !els.cartDrawer) return;
    els.cartOverlay.classList.add("active");
    els.cartDrawer.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    if (!els.cartOverlay || !els.cartDrawer) return;
    els.cartOverlay.classList.remove("active");
    els.cartDrawer.classList.remove("active");
    document.body.style.overflow = "";
  }

  function updateCartUI() {
    const cart = window.esencialCart;
    const totalItems = cart.getTotalItems();
    const totalAmount = cart.getTotalAmount();
    const minFree = window.ESENCIAL_CONFIG.freeDeliveryMin;

    if (els.cartBadge) {
      els.cartBadge.textContent = totalItems;
      els.cartBadge.classList.toggle("visible", totalItems > 0);
    }

    if (!els.cartBody || !els.cartFooter) return;

    const pct = Math.min(100, (totalAmount / minFree) * 100);
    if (els.freeShippingFill) els.freeShippingFill.style.width = `${pct}%`;

    const isUnlocked = totalAmount >= minFree;
    if (els.freeShippingBar) els.freeShippingBar.classList.toggle("unlocked", isUnlocked);

    if (isUnlocked && !state.wasFreeShippingUnlocked) {
      spawnFreeShippingConfetti();
    }
    state.wasFreeShippingUnlocked = isUnlocked;

    if (els.freeShippingText) {
      if (totalAmount === 0) {
        els.freeShippingText.innerHTML = `<i class="fa-solid fa-truck-fast" style="color: var(--blue-primary);"></i> ¡Envío <strong>GRATIS</strong> en Trujillo por compras desde S/ ${minFree.toFixed(2)}!`;
      } else if (!isUnlocked) {
        const falta = (minFree - totalAmount).toFixed(2);
        els.freeShippingText.innerHTML = `<i class="fa-solid fa-truck-fast" style="color: var(--blue-primary);"></i> ¡Te faltan <strong>S/ ${falta}</strong> para obtener <strong>Delivery Gratis</strong>!`;
      } else {
        els.freeShippingText.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--wa-green);"></i> ¡Genial! Tu pedido cuenta con <strong>DELIVERY GRATIS</strong> en Trujillo.`;
      }
    }

    if (cart.items.length === 0) {
      els.cartBody.innerHTML = `
        <div class="cart-empty">
          <i class="fa-solid fa-basket-shopping"></i>
          <h4>Tu carrito está vacío</h4>
          <p>Explora nuestros abarrotes, lácteos, bebidas y productos para tu hogar.</p>
          <a href="catalogo.html" class="btn btn-primary">
            <i class="fa-solid fa-store"></i> Ir al Catálogo
          </a>
        </div>
      `;
      els.cartFooter.style.display = "none";
      return;
    }

    els.cartFooter.style.display = "block";
    els.cartBody.innerHTML = cart.items
      .map((item) => {
        const sub = (item.product.precio * item.cantidad).toFixed(2);
        return `
          <div class="cart-item">
            <img src="${item.product.imagen}" alt="${item.product.nombre}" />
            <div class="cart-item-details">
              <div class="cart-item-title">${item.product.nombre}</div>
              <div class="cart-item-price">S/ ${sub} <span style="font-size:11.5px; color:var(--text-muted); font-weight:500;">(S/ ${item.product.precio.toFixed(2)} c/u)</span></div>
              <div class="cart-item-controls">
                <button type="button" class="qty-btn" data-qty-minus="${item.product.id}" aria-label="Menos">−</button>
                <span class="qty-display">${item.cantidad}</span>
                <button type="button" class="qty-btn" data-qty-plus="${item.product.id}" aria-label="Más">+</button>
                <button type="button" class="btn-remove-item" data-remove="${item.product.id}" title="Quitar producto">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    els.cartBody.querySelectorAll("[data-qty-minus]").forEach((btn) => {
      btn.addEventListener("click", () => cart.updateQuantity(parseInt(btn.dataset.qtyMinus, 10), -1));
    });
    els.cartBody.querySelectorAll("[data-qty-plus]").forEach((btn) => {
      btn.addEventListener("click", () => cart.updateQuantity(parseInt(btn.dataset.qtyPlus, 10), 1));
    });
    els.cartBody.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cart.remove(parseInt(btn.dataset.remove, 10));
        showToast("Producto retirado del carrito.");
      });
    });

    els.cartTotalItems.textContent = totalItems;
    els.cartTotalPrice.textContent = `S/ ${totalAmount.toFixed(2)}`;
    updateCheckoutHref();
  }

  function updateCheckoutHref() {
    if (!els.cartCheckoutBtn) return;
    const url = window.esencialCart.buildWhatsAppCheckoutUrl(
      els.cartAddress ? els.cartAddress.value : "",
      els.cartCustomerName ? els.cartCustomerName.value : ""
    );
    els.cartCheckoutBtn.setAttribute("href", url);
  }

  /* ===================== MODALES ===================== */
  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove("active");
    document.body.style.overflow = "";
  }

  /* ===================== CONTACTO: FORMULARIO DIRECTO A WHATSAPP ===================== */
  function initContactForm() {
    if (!els.contactForm) return;

    els.contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = document.getElementById("contactNombre");
      const telefono = document.getElementById("contactTelefono");
      const motivo = document.getElementById("contactMotivo");
      const mensaje = document.getElementById("contactMensaje");

      let valid = true;
      const setErr = (input, errId, condition) => {
        if (!input) return;
        const errEl = document.getElementById(errId);
        if (!condition) {
          input.classList.add("invalid");
          if (errEl) errEl.classList.add("visible");
          valid = false;
        } else {
          input.classList.remove("invalid");
          if (errEl) errEl.classList.remove("visible");
        }
      };

      setErr(nombre, "errNombre", nombre.value.trim().length >= 2);
      setErr(telefono, "errTelefono", telefono.value.replace(/\D/g, "").length >= 7);
      setErr(mensaje, "errMensaje", mensaje.value.trim().length >= 8);

      if (!valid) {
        showToast("Por favor completa los campos obligatorios.");
        return;
      }

      const motivoLabel = motivo.options[motivo.selectedIndex].text;
      const waText = encodeURIComponent(
        `👋 ¡Hola *${window.ESENCIAL_CONFIG.businessName}*!\n👤 *Nombre:* ${nombre.value.trim()}\n📞 *Teléfono:* ${telefono.value.trim()}\n📌 *Motivo:* ${motivoLabel}\n💬 *Mensaje:* ${mensaje.value.trim()}`
      );
      const waUrl = `https://wa.me/${window.ESENCIAL_CONFIG.phoneWhatsApp}?text=${waText}`;

      els.contactSuccessText.innerHTML = `Gracias, <strong>${escapeHtml(nombre.value.trim())}</strong>. Abrimos WhatsApp con tu consulta de <em>${escapeHtml(motivoLabel)}</em> lista para enviar al <strong>${window.ESENCIAL_CONFIG.phoneDisplay}</strong>.`;
      els.contactWaFollowup.href = waUrl;

      window.open(waUrl, "_blank", "noopener");
      els.contactForm.style.display = "none";
      els.contactSuccess.classList.add("visible");
      showToast("¡Abriendo WhatsApp con tu mensaje!");
    });

    const resetBtn = document.getElementById("resetContactFormBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        els.contactForm.reset();
        els.contactForm.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
        els.contactForm.querySelectorAll(".field-error").forEach((el) => el.classList.remove("visible"));
        els.contactSuccess.classList.remove("visible");
        els.contactForm.style.display = "block";
      });
    }
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* ===================== EVENTOS GLOBALES ===================== */
  function bindGlobalEvents() {
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (els.header) els.header.classList.toggle("scrolled", y > 12);
        if (els.backToTopBtn) els.backToTopBtn.classList.toggle("visible", y > 420);

        if (els.scrollProgressBar) {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
          els.scrollProgressBar.style.width = `${pct.toFixed(1)}%`;
        }
      },
      { passive: true }
    );

    if (els.backToTopBtn) {
      els.backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    if (els.mobileMenuBtn && els.navLinks) {
      els.mobileMenuBtn.addEventListener("click", () => {
        const open = els.navLinks.classList.toggle("mobile-open");
        els.mobileMenuIcon.className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
      });
    }

    // Ripple en botones principales
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("click", (e) => triggerRipple(btn, e));
    });

    if (els.cartBtn) els.cartBtn.addEventListener("click", openCart);
    const closeCartBtn = document.getElementById("closeCartBtn");
    if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
    if (els.cartOverlay) els.cartOverlay.addEventListener("click", closeCart);
    if (els.cartAddress) els.cartAddress.addEventListener("input", updateCheckoutHref);
    if (els.cartCustomerName) els.cartCustomerName.addEventListener("input", updateCheckoutHref);

    const clearCartBtn = document.getElementById("clearCartBtn");
    if (clearCartBtn) {
      clearCartBtn.addEventListener("click", () => {
        window.esencialCart.clear();
        showToast("Carrito vaciado.");
      });
    }

    if (els.paymentPills) {
      els.paymentPills.querySelectorAll(".payment-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          els.paymentPills.querySelectorAll(".payment-pill").forEach((p) => p.classList.remove("active"));
          pill.classList.add("active");
          window.esencialCart.setPaymentMethod(pill.dataset.method);
        });
      });
    }

    const lightboxTrigger = document.getElementById("openBannerLightbox");
    if (lightboxTrigger && els.bannerLightbox) {
      lightboxTrigger.addEventListener("click", () => openModal(els.bannerLightbox));
    }

    // Modal "¿No encuentras algo?"
    const openReqBtn = document.getElementById("openRequestModalBtn");
    if (openReqBtn && els.productRequestModal) {
      openReqBtn.addEventListener("click", () => {
        openModal(els.productRequestModal);
        const inp = document.getElementById("reqProductName");
        if (inp) setTimeout(() => inp.focus(), 120);
      });
    }

    if (els.productRequestForm) {
      els.productRequestForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const prodInput = document.getElementById("reqProductName");
        const qtyInput = document.getElementById("reqProductQty");
        const nameInput = document.getElementById("reqCustomerName");
        const errEl = document.getElementById("errReqProduct");

        const prodName = prodInput.value.trim();
        if (prodName.length < 2) {
          prodInput.classList.add("invalid");
          if (errEl) errEl.classList.add("visible");
          return;
        }
        prodInput.classList.remove("invalid");
        if (errEl) errEl.classList.remove("visible");

        let msg = `👋 ¡Hola *${window.ESENCIAL_CONFIG.businessName}*! Estoy buscando un producto que no vi en el catálogo:\n\n`;
        msg += `🔎 *Producto:* ${prodName}\n`;
        if (qtyInput.value.trim()) msg += `📦 *Cantidad:* ${qtyInput.value.trim()}\n`;
        if (nameInput.value.trim()) msg += `👤 *Nombre:* ${nameInput.value.trim()}\n`;
        msg += `\n¿Lo tienen disponible y cuál sería su precio? ¡Gracias!`;

        const url = `https://wa.me/${window.ESENCIAL_CONFIG.phoneWhatsApp}?text=${encodeURIComponent(msg)}`;
        window.open(url, "_blank", "noopener");
        els.productRequestForm.reset();
        closeModal(els.productRequestModal);
        showToast("¡Consulta lista en WhatsApp!");
      });
    }

    // Sincronizar contador total de productos en el botón de Inicio
    const totalCountEl = document.getElementById("totalProductsCount");
    if (totalCountEl && Array.isArray(window.ESENCIAL_PRODUCTS)) {
      totalCountEl.textContent = window.ESENCIAL_PRODUCTS.length;
    }

    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal(overlay);
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = btn.closest(".modal-overlay");
        closeModal(modal);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCart();
        document.querySelectorAll(".modal-overlay.active").forEach((m) => closeModal(m));
      }
    });
  }

  /* ===================== INICIALIZACIÓN ===================== */
  document.addEventListener("DOMContentLoaded", () => {
    cacheElements();
    state.wasFreeShippingUnlocked = window.esencialCart.getTotalAmount() >= window.ESENCIAL_CONFIG.freeDeliveryMin;

    renderHomeCategories();
    renderHomeFeatured(false);
    initHomeFilterTabs();
    initCatalogPage();
    initContactForm();
    initHeroDynamism();

    window.esencialCart.subscribe(updateCartUI);
    updateCartUI();
    bindGlobalEvents();

    initScrollReveal();
    initAnimatedCounters();
  });
})();
