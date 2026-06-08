(function () {
  // Storage khusus katalog produk parfum.
  class ProductStorage {
    constructor(key = "products") {
      this.key = key;
    }

    // Ambil semua produk.
    all() {
      return Decane.LocalStorageManager.get(this.key, []);
    }

    // Simpan ulang seluruh produk.
    save(products) {
      return Decane.LocalStorageManager.set(this.key, products);
    }

    // Cari satu produk berdasarkan ID.
    find(id) {
      return this.all().find((product) => Number(product.id) === Number(id));
    }

    // Filter produk berdasarkan nama, kategori, atau deskripsi.
    search(query) {
      const term = String(query || "").toLowerCase();
      return this.all().filter((product) => [product.name, product.category, product.description].join(" ").toLowerCase().includes(term));
    }

    // Tambah produk baru atau update produk lama jika ID sudah ada.
    upsert(data) {
      const products = this.all();
      const payload = { ...data, id: data.id ? Number(data.id) : Decane.LocalStorageManager.nextId(this.key) };
      const index = products.findIndex((product) => Number(product.id) === payload.id);
      if (index >= 0) products[index] = payload;
      else products.push(payload);
      this.save(products);
      return payload;
    }

    // Hapus produk dari katalog berdasarkan ID.
    delete(id) {
      this.save(this.all().filter((product) => Number(product.id) !== Number(id)));
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.ProductStorage = ProductStorage;
})();
