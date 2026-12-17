/* ==========================================================================
   COMPONENTE INDEPENDIENTE: <esencial-whatsapp></esencial-whatsapp>
   Botón flotante de WhatsApp (fijo en la esquina inferior derecha de la ventana)
   y botón Volver Arriba. Puedes quitar esta etiqueta de cualquier página sin
   afectar al resto del sitio.
   ========================================================================== */

class EsencialWhatsApp extends HTMLElement {
  connectedCallback() {
    const label = this.getAttribute("label") || "¡Pide por WhatsApp!";
    const phone = this.getAttribute("phone") || "51926292514";
    const text = encodeURIComponent(
      this.getAttribute("message") || "Hola Minimarket ESENCIAL, quiero hacer un pedido"
    );

    this.innerHTML = `
      <!-- Botón Volver Arriba -->
      <button type="button" class="back-to-top" id="backToTopBtn" title="Volver arriba" aria-label="Volver arriba">
        <i class="fa-solid fa-arrow-up"></i>
      </button>

      <!-- Botón Flotante WhatsApp -->
      <a href="https://wa.me/${phone}?text=${text}" target="_blank" rel="noopener" class="whatsapp-fab" aria-label="Pedir por WhatsApp">
        <i class="fa-brands fa-whatsapp"></i>
        <span>${label}</span>
      </a>
    `;
  }
}

customElements.define("esencial-whatsapp", EsencialWhatsApp);
