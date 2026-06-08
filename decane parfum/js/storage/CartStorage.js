(function () {
  // Storage untuk cart sementara per user.
  class CartStorage {
    constructor(key = "cart") {
      this.key = key;
    }

    // Ambil seluruh isi cart.
    all() {
      return Decane.LocalStorageManager.get(this.key, []);
    }

    // Simpan ulang isi cart.
    save(cart) {
      return Decane.LocalStorageManager.set(this.key, cart);
    }

    // Ambil item cart milik user tertentu.
    byUser(userId) {
      return this.all().filter((item) => Number(item.userId) === Number(userId));
    }

    // Tambah produk ke cart. Jika sudah ada, quantity ditambah.
    add(userId, productId, qty = 1) {
      const cart = this.all();
      const existing = cart.find((item) => Number(item.userId) === Number(userId) && Number(item.productId) === Number(productId));
      if (existing) existing.qty += Number(qty);
      else cart.push({ userId: Number(userId), productId: Number(productId), qty: Number(qty) });
      this.save(cart);
    }

    // Ubah quantity item cart. Jika qty <= 0 item dihapus.
    updateQty(userId, productId, qty) {
      const cart = this.all()
        .map((item) => Number(item.userId) === Number(userId) && Number(item.productId) === Number(productId) ? { ...item, qty: Number(qty) } : item)
        .filter((item) => item.qty > 0);
      this.save(cart);
    }

    // Kosongkan cart milik user tertentu setelah checkout.
    clear(userId) {
      this.save(this.all().filter((item) => Number(item.userId) !== Number(userId)));
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.CartStorage = CartStorage;
})();
