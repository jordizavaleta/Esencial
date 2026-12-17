/* ==========================================================================
   MINIMARKET ESENCIAL — Gestor de Carrito y Checkout por WhatsApp
   ========================================================================== */

(function () {
  const STORAGE_KEY = "esencial_minimarket_cart_v1";

  class CartManager {
    constructor() {
      this.items = this.loadFromStorage();
      this.paymentMethod = "Yape";
      this.listeners = [];
    }

    loadFromStorage() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        // Reconciliar con catálogo actual para asegurar precios e imágenes válidas
        return parsed
          .map((entry) => {
            const product = window.ESENCIAL_PRODUCTS.find((p) => p.id === entry.id);
            if (!product) return null;
            return {
              product,
              cantidad: Math.max(1, parseInt(entry.cantidad, 10) || 1)
            };
          })
          .filter(Boolean);
      } catch {
        return [];
      }
    }

    saveToStorage() {
      try {
        const compact = this.items.map((item) => ({
          id: item.product.id,
          cantidad: item.cantidad
        }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
      } catch {
        // Ignorar errores de almacenamiento en modo privado
      }
    }

    subscribe(fn) {
      this.listeners.push(fn);
    }

    notify() {
      this.saveToStorage();
      this.listeners.forEach((fn) => fn(this));
    }

    add(productId, cantidad = 1) {
      const product = window.ESENCIAL_PRODUCTS.find((p) => p.id === productId);
      if (!product) return null;

      const existing = this.items.find((i) => i.product.id === productId);
      if (existing) {
        existing.cantidad += cantidad;
      } else {
        this.items.push({ product, cantidad });
      }
      this.notify();
      return product;
    }

    updateQuantity(productId, delta) {
      const idx = this.items.findIndex((i) => i.product.id === productId);
      if (idx === -1) return;

      this.items[idx].cantidad += delta;
      if (this.items[idx].cantidad <= 0) {
        this.items.splice(idx, 1);
      }
      this.notify();
    }

    remove(productId) {
      this.items = this.items.filter((i) => i.product.id !== productId);
      this.notify();
    }

    clear() {
      this.items = [];
      this.notify();
    }

    setPaymentMethod(method) {
      this.paymentMethod = method;
      this.notify();
    }

    getTotalItems() {
      return this.items.reduce((acc, item) => acc + item.cantidad, 0);
    }

    getTotalAmount() {
      return this.items.reduce((acc, item) => acc + item.product.precio * item.cantidad, 0);
    }

    buildWhatsAppCheckoutUrl(direccion = "", clienteNombre = "") {
      const cfg = window.ESENCIAL_CONFIG;
      let msg = `👋 ¡Hola *${cfg.businessName}*! Deseo realizar el siguiente pedido con delivery en ${cfg.deliveryZone}:\n\n`;

      this.items.forEach((item, index) => {
        const sub = (item.product.precio * item.cantidad).toFixed(2);
        msg += `${index + 1}. *${item.product.nombre}*\n`;
        msg += `   Cantidad: ${item.cantidad} x S/ ${item.product.precio.toFixed(2)} = *S/ ${sub}*\n`;
      });

      const total = this.getTotalAmount();
      const freeDelivery = total >= cfg.freeDeliveryMin;

      msg += `\n💰 *Total Estimado:* S/ ${total.toFixed(2)}`;
      if (freeDelivery) {
        msg += ` (¡Aplica Delivery Gratis!)`;
      }
      msg += `\n`;
      if (clienteNombre.trim()) {
        msg += `👤 *Cliente:* ${clienteNombre.trim()}\n`;
      }
      msg += `📍 *Dirección de Entrega:* ${direccion.trim() || "A coordinar en Trujillo"}\n`;
      msg += `💳 *Método de Pago:* ${this.paymentMethod}\n\n`;
      msg += `¡Muchas gracias! Quedo atento(a) a la confirmación.`;

      return `https://wa.me/${cfg.phoneWhatsApp}?text=${encodeURIComponent(msg)}`;
    }
  }

  window.esencialCart = new CartManager();
})();
