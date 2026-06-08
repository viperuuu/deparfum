(function () {
  // Service untuk membuat format pesan dan URL WhatsApp checkout.
  class WhatsAppService {
    // Susun teks order otomatis dari data checkout.
    static buildOrderMessage({ name, address, note = "", products = [], total = 0 }) {
      const rows = products.map((product) => `- ${product.name} x ${product.qty}`).join("\n");
      return `Nama: ${name}\nProduk:\n${rows}\nJumlah: ${products.reduce((sum, product) => sum + Number(product.qty || 0), 0)}\nAlamat: ${address}\nTotal: ${total}\nCatatan: ${note || "-"}`;
    }

    // Buat URL wa.me yang berisi pesan order.
    static orderUrl(data, phone = "") {
      return `https://wa.me/${phone}?text=${encodeURIComponent(this.buildOrderMessage(data))}`;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.WhatsAppService = WhatsAppService;
})();
