(function () {
  // Service untuk menggabungkan data cart dengan data produk.
  class CartService {
    constructor(cartStorage = new Decane.CartStorage(), productStorage = new Decane.ProductStorage()) {
      this.cartStorage = cartStorage;
      this.productStorage = productStorage;
    }

    // Tambahkan produk ke cart user.
    add(userId, productId, qty = 1) {
      this.cartStorage.add(userId, productId, qty);
    }

    // Ambil item cart lengkap dengan detail produk.
    items(userId) {
      const products = this.productStorage.all();
      return this.cartStorage.byUser(userId).map((item) => ({
        ...item,
        product: products.find((product) => Number(product.id) === Number(item.productId))
      })).filter((item) => item.product);
    }

    // Hitung total harga cart user.
    total(userId) {
      return this.items(userId).reduce((sum, item) => sum + item.qty * item.product.price, 0);
    }

    // Kosongkan cart user.
    clear(userId) {
      this.cartStorage.clear(userId);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.CartService = CartService;
})();
