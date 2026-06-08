(function () {
  // Helper untuk membuka halaman cart.
  class CartSidebar {
    // Arahkan user ke route cart.
    static open() {
      location.hash = "#/cart";
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.CartSidebar = CartSidebar;
})();
