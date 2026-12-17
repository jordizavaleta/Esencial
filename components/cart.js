/* ==========================================================================
   COMPONENTE INDEPENDIENTE: <esencial-cart></esencial-cart>
   Panel lateral del Carrito, Modal Vista Rápida, Lightbox del Banner,
   Barra de Progreso de Scroll y Notificaciones Toast.
   ========================================================================== */

class EsencialCart extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <!-- Barra de progreso de lectura superior -->
      <div class="scroll-progress-bar" id="scrollProgressBar" aria-hidden="true"></div>

      <!-- Carrito de Compras (Drawer) -->
      <div class="cart-overlay" id="cartOverlay"></div>
      <aside class="cart-drawer" id="cartDrawer" aria-label="Carrito de compras">
        <div class="cart-header">
          <h3><i class="fa-solid fa-basket-shopping"></i> Mi Carrito ESENCIAL</h3>
          <button type="button" class="cart-close-btn" id="closeCartBtn" aria-label="Cerrar carrito">&times;</button>
        </div>

        <div class="free-shipping-bar" id="freeShippingBar">
          <div id="freeShippingText">¡Envío GRATIS desde S/ 50.00!</div>
          <div class="shipping-progress-track">
            <div class="shipping-progress-fill" id="freeShippingFill"></div>
          </div>
        </div>

        <div class="cart-body" id="cartBody"></div>

        <div class="cart-footer" id="cartFooter" style="display: none;">
          <div class="cart-input-group">
            <label for="cartCustomerName">Tu Nombre (Opcional):</label>
            <input type="text" id="cartCustomerName" placeholder="Ej. Carlos Mendoza" />
          </div>

          <div class="cart-input-group">
            <label for="cartAddress">Dirección de Delivery en Trujillo:</label>
            <input type="text" id="cartAddress" placeholder="Ej. Av. Larco 450, Urb. La Merced" />
          </div>

          <div class="cart-input-group">
            <label>Método de Pago:</label>
            <div class="payment-pills" id="paymentPills">
              <button type="button" class="payment-pill active" data-method="Yape">Yape</button>
              <button type="button" class="payment-pill" data-method="Plin">Plin</button>
              <button type="button" class="payment-pill" data-method="Efectivo">Efectivo</button>
              <button type="button" class="payment-pill" data-method="Tarjeta">Tarjeta</button>
            </div>
          </div>

          <div class="cart-summary">
            <span class="cart-summary-label">Total (<span id="cartTotalItems">0</span> items):</span>
            <span class="cart-total-price" id="cartTotalPrice">S/ 0.00</span>
          </div>

          <div class="cart-footer-actions">
            <a href="#" target="_blank" rel="noopener" class="btn btn-whatsapp" id="cartCheckoutBtn" style="width: 100%;">
              <i class="fa-brands fa-whatsapp" style="font-size: 20px;"></i>
              Finalizar Pedido por WhatsApp
            </a>
            <button type="button" class="btn-clear-cart" id="clearCartBtn">
              <i class="fa-solid fa-trash-can"></i> Vaciar carrito
            </button>
          </div>
        </div>
      </aside>

      <!-- Modal Detalle Rápido de Producto -->
      <div class="modal-overlay" id="quickViewModal" role="dialog" aria-modal="true" aria-labelledby="qvModalTitle">
        <div class="modal-card">
          <div class="modal-header">
            <h3 id="qvModalTitle"><i class="fa-solid fa-tag"></i> Detalle del Producto</h3>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Cerrar">&times;</button>
          </div>
          <div class="modal-body" id="quickViewBody"></div>
        </div>
      </div>

      <!-- Lightbox Banner Oficial -->
      <div class="modal-overlay" id="bannerLightbox" role="dialog" aria-modal="true" aria-label="Banner oficial ESENCIAL">
        <div class="modal-card lightbox-card">
          <div class="modal-header">
            <h3><i class="fa-solid fa-image"></i> Banner Oficial — Minimarket ESENCIAL</h3>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Cerrar">&times;</button>
          </div>
          <div class="modal-body" style="padding: 16px;">
            <img src="images/banner-esencial.jpg" alt="Banner oficial de Minimarket ESENCIAL" />
          </div>
        </div>
      </div>

      <!-- Modal Solicitar Producto que no aparece en catálogo -->
      <div class="modal-overlay" id="productRequestModal" role="dialog" aria-modal="true" aria-labelledby="reqModalTitle">
        <div class="modal-card" style="max-width: 500px;">
          <div class="modal-header">
            <h3 id="reqModalTitle"><i class="fa-solid fa-magnifying-glass-plus"></i> ¿No encuentras un producto?</h3>
            <button type="button" class="modal-close-btn" data-close-modal aria-label="Cerrar">&times;</button>
          </div>
          <div class="modal-body">
            <p style="font-size: 14px; color: var(--text-body); margin-bottom: 16px;">
              Dinos qué producto o marca necesitas y te confirmamos stock y precio al instante por WhatsApp.
            </p>
            <form id="productRequestForm" novalidate>
              <div class="form-group">
                <label for="reqProductName">¿Qué producto estás buscando? *</label>
                <input type="text" id="reqProductName" class="form-control" placeholder="Ej. Fideos Don Vittorio, Mantequilla Gloria..." required />
                <span class="field-error" id="errReqProduct">Por favor escribe el nombre del producto.</span>
              </div>
              <div class="form-row-2">
                <div class="form-group">
                  <label for="reqProductQty">Cantidad (Opcional)</label>
                  <input type="text" id="reqProductQty" class="form-control" placeholder="Ej. 2 unidades" />
                </div>
                <div class="form-group">
                  <label for="reqCustomerName">Tu Nombre (Opcional)</label>
                  <input type="text" id="reqCustomerName" class="form-control" placeholder="Ej. Ana Torres" />
                </div>
              </div>
              <button type="submit" class="btn btn-whatsapp" style="width: 100%;">
                <i class="fa-brands fa-whatsapp" style="font-size: 19px;"></i> Consultar disponibilidad por WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>

      <!-- Notificación Toast -->
      <div class="toast-msg" id="toastNotification" role="status" aria-live="polite">
        <i class="fa-solid fa-circle-check"></i>
        <span id="toastText"></span>
      </div>
    `;
  }
}

customElements.define("esencial-cart", EsencialCart);
