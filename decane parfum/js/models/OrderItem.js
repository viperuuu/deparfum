(function () {
  // Bentuk data produk yang masuk ke dalam order.
  class OrderItem {
    constructor({ productId, name, qty, price }) {
      this.productId = Number(productId);
      this.name = name;
      this.qty = Number(qty);
      this.price = Number(price);
    }

    // Hitung subtotal dari qty x harga.
    get subtotal() {
      return this.qty * this.price;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.OrderItem = OrderItem;
})();
