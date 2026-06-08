(function () {
  // Bentuk data item cart: user, produk, dan jumlah.
  class Cart {
    constructor({ userId, productId, qty = 1 }) {
      this.userId = Number(userId);
      this.productId = Number(productId);
      this.qty = Number(qty);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.Cart = Cart;
})();
