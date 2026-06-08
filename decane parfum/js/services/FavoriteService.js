(function () {
  // Service untuk menggabungkan data favorit dengan detail produk.
  class FavoriteService {
    constructor(favoriteStorage = new Decane.FavoriteStorage(), productStorage = new Decane.ProductStorage()) {
      this.favoriteStorage = favoriteStorage;
      this.productStorage = productStorage;
    }

    // Ambil produk favorit lengkap milik user.
    products(userId) {
      const ids = this.favoriteStorage.byUser(userId).map((item) => Number(item.productId));
      return this.productStorage.all().filter((product) => ids.includes(Number(product.id)));
    }

    // Toggle favorit dan kembalikan true jika produk baru ditambahkan.
    toggle(userId, productId) {
      return this.favoriteStorage.toggle(userId, productId);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.FavoriteService = FavoriteService;
})();
