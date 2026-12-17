/* ==========================================================================
   COMPONENTE INDEPENDIENTE: <esencial-footer></esencial-footer>
   Pie de página compartido para todas las páginas del sitio web.
   ========================================================================== */

class EsencialFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col footer-brand">
              <a href="index.html" class="brand-logo">
                <svg class="brand-icon-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect width="64" height="64" rx="16" fill="#FFF9E6" stroke="#FFC400" stroke-width="2.5"/>
                  <rect x="7" y="18" width="12" height="3.5" rx="1.75" fill="#FFC400"/>
                  <rect x="11" y="25" width="9" height="3.5" rx="1.75" fill="#FFC400"/>
                  <rect x="8" y="32" width="11" height="3.5" rx="1.75" fill="#FFC400"/>
                  <path d="M18 16H24L28.5 37H48.5L53 21H25.5" stroke="#008FE6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="31" cy="44" r="3.6" fill="#008FE6"/>
                  <circle cx="46" cy="44" r="3.6" fill="#008FE6"/>
                  <path d="M23 53C29 57.5 39 57.5 45 53" stroke="#E31E24" stroke-width="3" stroke-linecap="round"/>
                </svg>
                <div class="brand-text">
                  <span class="brand-wordmark">ESENCIAL</span>
                  <span class="brand-slogan">Lo que necesitas cuando lo necesitas</span>
                </div>
              </a>
              <p>
                Todo lo que necesitas, en un solo lugar. Abarrotes, lácteos, bebidas y productos para tu hogar con delivery rápido y seguro en Trujillo, La Libertad.
              </p>
              <div class="footer-socials">
                <a href="https://wa.me/51926292514" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
                <a href="https://www.facebook.com/EsencialMarket/about?locale=es_LA" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="https://www.tiktok.com/@esencial.market?lang=es" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok"><i class="fa-brands fa-tiktok"></i></a>
              </div>
            </div>

            <div class="footer-col">
              <h4>Navegación</h4>
              <ul class="footer-links">
                <li><a href="index.html">Inicio</a></li>
                <li><a href="catalogo.html">Catálogo de Productos</a></li>
                <li><a href="nosotros.html">Quiénes Somos</a></li>
                <li><a href="contacto.html">Contacto</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Categorías</h4>
              <ul class="footer-links">
                <li><a href="catalogo.html?cat=lacteos">Lácteos y Huevos</a></li>
                <li><a href="catalogo.html?cat=abarrotes">Abarrotes y Despensa</a></li>
                <li><a href="catalogo.html?cat=bebidas">Bebidas y Jugos</a></li>
                <li><a href="catalogo.html?cat=limpieza">Limpieza y Hogar</a></li>
                <li><a href="catalogo.html?cat=snacks">Snacks y Golosinas</a></li>
                <li><a href="catalogo.html?cat=panaderia">Panadería y Desayuno</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Atención y Delivery</h4>
              <ul class="footer-contact">
                <li><i class="fa-brands fa-whatsapp"></i> <a href="https://wa.me/51926292514" target="_blank" rel="noopener">926 292 514</a></li>
                <li><i class="fa-solid fa-motorcycle"></i> Delivery en Trujillo, La Libertad</li>
                <li><i class="fa-solid fa-clock"></i> Lun - Dom: 7:00 AM - 10:00 PM</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom" style="justify-content: center;">
            <div>© 2026 Minimarket ESENCIAL — Todos los derechos reservados</div>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define("esencial-footer", EsencialFooter);
