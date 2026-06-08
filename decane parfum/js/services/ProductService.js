(function () {
  // Service untuk mengambil, mencari, menyimpan, dan menghapus produk.
  class ProductService {
    constructor(storage = new Decane.ProductStorage()) {
      this.storage = storage;
    }

    // Ambil semua produk dalam bentuk model Product.
    all() {
      return this.storage.all().map((product) => new Decane.Product(product));
    }

    // Ambil satu produk berdasarkan ID.
    find(id) {
      const product = this.storage.find(id);
      return product ? new Decane.Product(product) : null;
    }

    // Cari produk berdasarkan query.
    search(query) {
      return this.storage.search(query).map((product) => new Decane.Product(product));
    }

    // Simpan produk baru atau hasil edit.
    save(data) {
      return this.storage.upsert(new Decane.Product(data));
    }

    // Hapus produk berdasarkan ID.
    delete(id) {
      this.storage.delete(id);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.ProductService = ProductService;
})();
