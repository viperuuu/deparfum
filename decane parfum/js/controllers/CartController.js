(function () {
  // Controller untuk aksi cart dari UI.
  class CartController {
    constructor(service = new Decane.CartService()) {
      this.service = service;
    }

    // Tambahkan produk ke cart user yang sedang aktif.
    add(productId, qty = 1) {
      const userId = Decane.SessionManager.current()?.user_id || 0;
      this.service.add(userId, productId, qty);
    }

    // Buka halaman cart.
    open() {
      location.hash = "#/cart";
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.CartController = CartController;
})();
