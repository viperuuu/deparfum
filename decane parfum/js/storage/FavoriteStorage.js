(function () {
  // Storage untuk menyimpan produk favorit di localStorage.
  class FavoriteStorage {
    constructor(key = "favorites") {
      this.key = key;
    }

    // Ambil seluruh data favorit.
    all() {
      return Decane.LocalStorageManager.get(this.key, []);
    }

    // Simpan ulang seluruh data favorit.
    save(favorites) {
      return Decane.LocalStorageManager.set(this.key, favorites);
    }

    // Ambil favorit milik user tertentu.
    byUser(userId) {
      return this.all().filter((item) => Number(item.userId) === Number(userId));
    }

    // Cek apakah produk sudah menjadi favorit user.
    has(userId, productId) {
      return this.byUser(userId).some((item) => Number(item.productId) === Number(productId));
    }

    // Toggle favorit: jika sudah ada dihapus, jika belum ada ditambah.
    toggle(userId, productId) {
      const exists = this.has(userId, productId);
      const favorites = exists
        ? this.all().filter((item) => !(Number(item.userId) === Number(userId) && Number(item.productId) === Number(productId)))
        : [...this.all(), new Decane.Favorite({ userId, productId })];
      this.save(favorites);
      return !exists;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.FavoriteStorage = FavoriteStorage;
})();
