/* ==========================================================================
   COMPONENTE INDEPENDIENTE: <esencial-header active="inicio|catalogo|nosotros|contacto">
   Barra superior + Cabecera + Menú de navegación.
   ========================================================================== */

class EsencialHeader extends HTMLElement {
  connectedCallback() {
    const activePage = this.getAttribute("active") || this.detectPage();

    const navItems = [
      { id: "inicio", href: "index.html", label: "Inicio" },
      { id: "catalogo", href: "catalogo.html", label: "Catálogo" },
      { id: "nosotros", href: "nosotros.html", label: "Nosotros" },
      { id: "contacto", href: "contacto.html", label: "Contacto" }
    ];

    const navHtml = navItems
      .map(
        (item) =>
          `<li><a href="${item.href}" class="${activePage === item.id ? "active" : ""}">${item.label}</a></li>`
      )
      .join("");

    this.innerHTML = `
      <!-- Barra Superior -->
      <div class="top-bar">
        <div class="container top-bar-inner">
          <div class="top-bar-left">
            <span class="top-bar-item">
              <i class="fa-solid fa-truck-fast"></i>
              ¡Delivery GRATIS en compras mayores a S/ 50 en Trujillo!
            </span>
          </div>
          <div class="top-bar-right">
            <span class="top-bar-item"><i class="fa-regular fa-clock"></i> Lun - Dom: 7:00 am - 10:00 pm</span>
            <span class="top-bar-item">
              <i class="fa-brands fa-whatsapp"></i>
              <a href="https://wa.me/51926292514?text=Hola%20Minimarket%20ESENCIAL%2C%20quiero%20hacer%20un%20pedido" target="_blank" rel="noopener">926 292 514</a>
            </span>
          </div>
        </div>
      </div>

      <!-- Cabecera & Navegación -->
      <header class="header-navbar">
        <div class="navbar-container">
          <a href="index.html" class="brand-logo" aria-label="Minimarket ESENCIAL - Inicio">
            <svg class="brand-icon-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="64" height="64" rx="16" fill="#FFF9E6" stroke="#FFC400" stroke-width="2.5"/>
              <rect class="speed-line" x="7" y="18" width="12" height="3.5" rx="1.75" fill="#FFC400"/>
              <rect class="speed-line" x="11" y="25" width="9" height="3.5" rx="1.75" fill="#FFC400"/>
              <rect class="speed-line" x="8" y="32" width="11" height="3.5" rx="1.75" fill="#FFC400"/>
              <path d="M18 16H24L28.5 37H48.5L53 21H25.5" stroke="#008FE6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="29" y1="27" x2="50" y2="27" stroke="#008FE6" stroke-width="2.6" stroke-linecap="round"/>
              <line x1="30.5" y1="32" x2="48.5" y2="32" stroke="#008FE6" stroke-width="2.6" stroke-linecap="round"/>
              <circle cx="31" cy="44" r="3.6" fill="#008FE6"/>
              <circle cx="46" cy="44" r="3.6" fill="#008FE6"/>
              <path d="M23 53C29 57.5 39 57.5 45 53" stroke="#E31E24" stroke-width="3" stroke-linecap="round"/>
            </svg>
            <div class="brand-text">
              <span class="brand-wordmark">ESENCIAL</span>
              <span class="brand-slogan">Lo que necesitas cuando lo necesitas</span>
            </div>
          </a>

          <nav aria-label="Navegación principal">
            <ul class="nav-links" id="navLinks">
              ${navHtml}
            </ul>
          </nav>

          <div class="nav-actions">
            <button type="button" class="btn-cart" id="openCartBtn" title="Ver mi carrito" aria-label="Abrir carrito de compras">
              <i class="fa-solid fa-basket-shopping"></i>
              <span class="cart-badge" id="cartBadge">0</span>
            </button>

            <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Abrir menú">
              <i class="fa-solid fa-bars" id="mobileMenuIcon"></i>
            </button>
          </div>
        </div>
      </header>
    `;
  }

  detectPage() {
    const path = (window.location.pathname || "").toLowerCase();
    if (path.includes("catalogo")) return "catalogo";
    if (path.includes("nosotros")) return "nosotros";
    if (path.includes("contacto")) return "contacto";
    return "inicio";
  }
}

customElements.define("esencial-header", EsencialHeader);
